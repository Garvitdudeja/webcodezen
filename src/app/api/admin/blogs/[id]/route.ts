import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { blogUpdateSchema } from "@/lib/validations/blog";
import { calculateReadingTime } from "@/lib/utils/blog";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;
    const blog = await Blog.findById(id);
    if (!blog) {
      return NextResponse.json({ message: "Blog not found" }, { status: 404 });
    }
    return NextResponse.json({ blog });
  } catch (error) {
    console.error("Blog fetch error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await req.json();

    const result = blogUpdateSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await connectDB();
    const { id } = await params;

    const existing = await Blog.findById(id);
    if (!existing) {
      return NextResponse.json({ message: "Blog not found" }, { status: 404 });
    }

    const updates: Record<string, any> = { ...result.data };

    // Recalculate reading time if content changed
    if (updates.content) {
      updates.readingTime = calculateReadingTime(updates.content);
    }

    // Set publishedDate on first publish
    if (updates.published && !existing.published && !existing.publishedDate) {
      updates.publishedDate = new Date();
    }

    const blog = await Blog.findByIdAndUpdate(id, updates, { new: true });
    return NextResponse.json({ blog });
  } catch (error) {
    console.error("Blog update error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;

    const blog = await Blog.findByIdAndDelete(id);
    if (!blog) {
      return NextResponse.json({ message: "Blog not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Blog deleted" });
  } catch (error) {
    console.error("Blog delete error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
