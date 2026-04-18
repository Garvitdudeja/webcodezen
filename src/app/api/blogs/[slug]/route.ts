import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();
    const { slug } = await params;

    const blog = await Blog.findOne({ slug, published: true }).lean();
    if (!blog) {
      return NextResponse.json({ message: "Blog not found" }, { status: 404 });
    }

    const relatedPosts = await Blog.find({
      published: true,
      category: (blog as any).category,
      _id: { $ne: (blog as any)._id },
    })
      .sort({ createdAt: -1 })
      .limit(3)
      .select("title slug image createdAt category")
      .lean();

    return NextResponse.json({ blog, relatedPosts });
  } catch (error) {
    console.error("Blog fetch error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
