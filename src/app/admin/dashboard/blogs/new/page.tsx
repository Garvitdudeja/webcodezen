"use client";

import Link from "next/link";
import BlogForm from "../BlogForm";

export default function NewBlogPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", color: "#fff", padding: "2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "1.5rem" }}>Create New Post</h1>
          <Link
            href="/admin/dashboard/blogs"
            style={{
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              border: "1px solid #333",
              color: "#fff",
              textDecoration: "none",
              fontSize: "0.875rem",
            }}
          >
            Back to Posts
          </Link>
        </div>
        <BlogForm />
      </div>
    </div>
  );
}
