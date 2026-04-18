import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import ApiKey from "@/models/ApiKey";
import { generateApiKey } from "@/lib/apiKey";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    await connectDB();
    const keys = await ApiKey.find()
      .select("name prefix scopes lastUsedAt revoked createdBy createdAt")
      .sort({ createdAt: -1 });
    return NextResponse.json({ keys });
  } catch (error) {
    console.error("API keys fetch error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    const body = await req.json();

    const name = (body?.name || "").toString().trim();
    if (!name || name.length < 2) {
      return NextResponse.json(
        { message: "Name is required (min 2 chars)" },
        { status: 400 }
      );
    }

    const scopes = Array.isArray(body?.scopes) && body.scopes.length
      ? body.scopes.filter((s: unknown) => typeof s === "string")
      : ["blogs:write"];

    await connectDB();

    const { plaintext, prefix, hash } = generateApiKey();

    const record = await ApiKey.create({
      name,
      prefix,
      keyHash: hash,
      scopes,
      createdBy: session?.email || "",
    });

    return NextResponse.json(
      {
        message: "API key created. Store it now — it will not be shown again.",
        key: plaintext,
        record: {
          id: record._id,
          name: record.name,
          prefix: record.prefix,
          scopes: record.scopes,
          createdAt: record.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("API key create error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
