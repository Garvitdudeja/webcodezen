import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { blogCreateSchema } from "@/lib/validations/blog";
import { calculateReadingTime, generateSlug } from "@/lib/utils/blog";

export async function GET() {
  try {
    await connectDB();
    const blogs = await Blog.find().sort({ createdAt: -1 });
    return NextResponse.json({ blogs });
  } catch (error) {
    console.error("Admin blogs fetch error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const result = blogCreateSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await connectDB();

    const slug = body.slug || generateSlug(body.title);

    const existing = await Blog.findOne({ slug });
    if (existing) {
      return NextResponse.json(
        { message: "A blog with this slug already exists" },
        { status: 409 }
      );
    }

    const readingTime = calculateReadingTime(body.content);
    const publishedDate = body.published ? new Date() : null;

    const blog = await Blog.create({
      ...result.data,
      slug,
      readingTime,
      publishedDate,
    });

    return NextResponse.json({ blog }, { status: 201 });
  } catch (error) {
    console.error("Blog create error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
