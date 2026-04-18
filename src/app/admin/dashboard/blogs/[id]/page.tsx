"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import BlogForm from "../BlogForm";

export default function EditBlogPage() {
  const { id } = useParams();
  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/admin/blogs/${id}`);
        if (!res.ok) {
          setError(true);
          return;
        }
        const data = await res.json();
        setBlog(data.blog);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#0f0f0f", color: "#aaa", padding: "2rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ height: "32px", width: "200px", background: "#1a1a1a", borderRadius: "8px", marginBottom: "2rem", animation: "pulse 1.5s infinite" }} />
          {[...Array(5)].map((_, i) => (
            <div key={i} style={{ height: "48px", background: "#1a1a1a", borderRadius: "8px", marginBottom: "0.75rem", animation: "pulse 1.5s infinite" }} />
          ))}
          <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }`}</style>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div style={{ minHeight: "100vh", background: "#0f0f0f", color: "#ef4444", padding: "2rem" }}>
        <p>Blog not found.</p>
        <Link href="/admin/dashboard/blogs" style={{ color: "#818cf8" }}>Back to Posts</Link>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", color: "#fff", padding: "2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "1.5rem" }}>Edit Post</h1>
          <Link href="/admin/dashboard/blogs" style={{ padding: "0.5rem 1rem", borderRadius: "8px", border: "1px solid #333", color: "#fff", textDecoration: "none", fontSize: "0.875rem" }}>
            Back to Posts
          </Link>
        </div>
        <BlogForm initialData={blog} />
      </div>
    </div>
  );
}
