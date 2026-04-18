import { NextRequest, NextResponse } from "next/server";
import DOMPurify from "isomorphic-dompurify";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { blogCreateSchema } from "@/lib/validations/blog";
import { calculateReadingTime, generateSlug } from "@/lib/utils/blog";
import { verifyApiKey } from "@/lib/apiKey";
import { rateLimit } from "@/lib/rateLimit";

const RATE_LIMIT = 30; // requests
const RATE_WINDOW_MS = 60_000; // per minute

async function uniqueSlug(base: string): Promise<string> {
  let slug = base;
  let i = 2;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const existing = await Blog.findOne({ slug }).select("_id").lean();
    if (!existing) return slug;
    slug = `${base}-${i++}`;
  }
}

export async function POST(req: NextRequest) {
  // 1. Authenticate via Bearer API key + check scope
  const auth = await verifyApiKey(req, "blogs:write");
  if (!auth.ok) {
    return NextResponse.json({ message: auth.message }, { status: auth.status });
  }

  // 2. Rate limit per key
  const limit = rateLimit(`apikey:${auth.key._id}`, RATE_LIMIT, RATE_WINDOW_MS);
  const headers = {
    "X-RateLimit-Limit": String(limit.limit),
    "X-RateLimit-Remaining": String(limit.remaining),
    "X-RateLimit-Reset": String(Math.ceil(limit.resetAt / 1000)),
  };
  if (!limit.success) {
    return NextResponse.json(
      { message: "Rate limit exceeded. Try again shortly." },
      { status: 429, headers }
    );
  }

  // 3. Parse + validate body
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid JSON body" },
      { status: 400, headers }
    );
  }

  const result = blogCreateSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: result.error.flatten().fieldErrors },
      { status: 400, headers }
    );
  }

  const data = result.data;

  try {
    await connectDB();

    // 4. Sanitize HTML content (strip XSS)
    const cleanContent = DOMPurify.sanitize(data.content, {
      FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form"],
      FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover"],
    });

    // 5. Slug generation with collision handling
    const baseSlug = data.slug?.trim() || generateSlug(data.title);
    const slug = await uniqueSlug(baseSlug);

    // 6. Reading time
    const readingTime = calculateReadingTime(cleanContent);

    // 7. Create blog (honor published flag as user chose)
    const publishedDate = data.published ? new Date() : null;

    const blog = await Blog.create({
      ...data,
      content: cleanContent,
      slug,
      readingTime,
      publishedDate,
      author: data.author || "WebCodeZen Team",
    });

    return NextResponse.json(
      {
        message: "Blog created",
        id: blog._id,
        slug: blog.slug,
        published: blog.published,
        url: `https://www.webcodezen.com/blog/${blog.slug}`,
      },
      { status: 201, headers }
    );
  } catch (error) {
    console.error("v1 blog create error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500, headers }
    );
  }
}

// Explicitly reject other methods
export async function GET() {
  return NextResponse.json({ message: "Method not allowed" }, { status: 405 });
}
