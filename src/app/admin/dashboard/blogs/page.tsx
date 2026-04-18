"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { toast } from "sonner";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  category: string;
  published: boolean;
  views: number;
  readingTime: number;
  createdAt: string;
}

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function fetchBlogs() {
    const res = await fetch("/api/admin/blogs");
    const data = await res.json();
    setBlogs(data.blogs || []);
    setLoading(false);
  }

  useEffect(() => {
    fetchBlogs();
  }, []);

  const categories = useMemo(
    () => [...new Set(blogs.map((b) => b.category))],
    [blogs]
  );

  const filtered = useMemo(() => {
    return blogs.filter((b) => {
      if (search && !b.title.toLowerCase().includes(search.toLowerCase())) return false;
      if (statusFilter === "published" && !b.published) return false;
      if (statusFilter === "draft" && b.published) return false;
      if (categoryFilter !== "all" && b.category !== categoryFilter) return false;
      return true;
    });
  }, [blogs, search, statusFilter, categoryFilter]);

  async function handleDelete(id: string) {
    const res = await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
    if (res.ok) {
      setBlogs(blogs.filter((b) => b._id !== id));
      toast.success("Blog deleted");
    } else {
      toast.error("Failed to delete");
    }
    setDeleteId(null);
  }

  async function togglePublish(id: string, published: boolean) {
    const res = await fetch(`/api/admin/blogs/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !published }),
    });
    if (res.ok) {
      setBlogs(blogs.map((b) => (b._id === id ? { ...b, published: !published } : b)));
      toast.success(!published ? "Published" : "Unpublished");
    } else {
      toast.error("Failed to update");
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", color: "#fff", padding: "2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h1 style={{ fontSize: "1.5rem" }}>Blog Posts</h1>
          <div style={{ display: "flex", gap: "1rem" }}>
            <Link href="/admin/dashboard" style={btnStyle}>Dashboard</Link>
            <Link href="/admin/dashboard/blogs/new" style={{ ...btnStyle, background: "#4f46e5", borderColor: "#4f46e5" }}>+ New Post</Link>
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ ...filterInput, flex: "1 1 200px" }}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={filterInput}>
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} style={filterInput}>
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Content */}
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[...Array(5)].map((_, i) => (
              <div key={i} style={{ height: "48px", background: "#1a1a1a", borderRadius: "8px", animation: "pulse 1.5s infinite" }} />
            ))}
            <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }`}</style>
          </div>
        ) : filtered.length === 0 ? (
          <p style={{ color: "#aaa", textAlign: "center", padding: "3rem 0" }}>
            {blogs.length === 0 ? "No blog posts yet." : "No posts match your filters."}
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #333", textAlign: "left" }}>
                  <th style={thStyle}>Title</th>
                  <th style={thStyle}>Category</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Views</th>
                  <th style={thStyle}>Date</th>
                  <th style={thStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((blog) => (
                  <tr key={blog._id} style={{ borderBottom: "1px solid #222" }}>
                    <td style={tdStyle}>
                      <div style={{ maxWidth: "300px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {blog.title}
                      </div>
                    </td>
                    <td style={tdStyle}>{blog.category}</td>
                    <td style={tdStyle}>
                      <span style={{
                        padding: "0.25rem 0.75rem",
                        borderRadius: "9999px",
                        fontSize: "0.75rem",
                        background: blog.published ? "#065f46" : "#7c2d12",
                        color: blog.published ? "#6ee7b7" : "#fdba74",
                      }}>
                        {blog.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td style={tdStyle}>{blog.views || 0}</td>
                    <td style={tdStyle}>{new Date(blog.createdAt).toLocaleDateString()}</td>
                    <td style={tdStyle}>
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button onClick={() => togglePublish(blog._id, blog.published)} style={actionBtn}>
                          {blog.published ? "Unpublish" : "Publish"}
                        </button>
                        <Link href={`/admin/dashboard/blogs/${blog._id}`} style={{ ...actionBtn, color: "#60a5fa", borderColor: "#60a5fa", textDecoration: "none" }}>
                          Edit
                        </Link>
                        <button onClick={() => setDeleteId(blog._id)} style={{ ...actionBtn, color: "#ef4444", borderColor: "#ef4444" }}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h3 style={{ marginBottom: "1rem" }}>Delete Blog Post?</h3>
            <p style={{ color: "#aaa", marginBottom: "1.5rem", fontSize: "0.875rem" }}>This action cannot be undone.</p>
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
              <button onClick={() => setDeleteId(null)} style={{ ...actionBtn, padding: "0.5rem 1rem" }}>Cancel</button>
              <button onClick={() => handleDelete(deleteId)} style={{ ...actionBtn, padding: "0.5rem 1rem", background: "#ef4444", color: "#fff", borderColor: "#ef4444" }}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const thStyle: React.CSSProperties = { padding: "0.75rem", fontSize: "0.875rem", color: "#9ca3af", fontWeight: 500 };
const tdStyle: React.CSSProperties = { padding: "0.75rem", fontSize: "0.875rem" };
const btnStyle: React.CSSProperties = { padding: "0.5rem 1rem", borderRadius: "8px", border: "1px solid #333", background: "transparent", color: "#fff", textDecoration: "none", fontSize: "0.875rem" };
const actionBtn: React.CSSProperties = { padding: "0.25rem 0.5rem", borderRadius: "6px", border: "1px solid #555", background: "transparent", color: "#ccc", cursor: "pointer", fontSize: "0.75rem" };
const filterInput: React.CSSProperties = { padding: "0.5rem 0.75rem", borderRadius: "8px", border: "1px solid #333", background: "#111", color: "#fff", fontSize: "0.875rem", outline: "none" };
const modalOverlay: React.CSSProperties = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 };
const modalBox: React.CSSProperties = { background: "#1a1a1a", border: "1px solid #333", borderRadius: "12px", padding: "1.5rem", maxWidth: "400px", width: "90%" };
