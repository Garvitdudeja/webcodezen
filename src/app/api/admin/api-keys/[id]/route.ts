import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import ApiKey from "@/models/ApiKey";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectDB();
    const updated = await ApiKey.findByIdAndUpdate(
      id,
      { $set: { revoked: true } },
      { new: true }
    );
    if (!updated) {
      return NextResponse.json({ message: "API key not found" }, { status: 404 });
    }
    return NextResponse.json({ message: "API key revoked", id });
  } catch (error) {
    console.error("API key revoke error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
