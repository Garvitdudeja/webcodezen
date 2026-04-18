"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { blogCreateSchema } from "@/lib/validations/blog";
import { generateSlug } from "@/lib/utils/blog";
import TipTapEditor from "./TipTapEditor";

interface BlogFormProps {
  initialData?: {
    _id?: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    image: string;
    category: string;
    tags: string[];
    author: string;
    published: boolean;
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: string;
  };
}

const defaultData = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  image: "",
  category: "",
  tags: [] as string[],
  author: "WebCodeZen Team",
  published: false,
  metaTitle: "",
  metaDescription: "",
  ogImage: "",
};

export default function BlogForm({ initialData }: BlogFormProps) {
  const router = useRouter();
  const isEdit = !!initialData?._id;
  const [form, setForm] = useState(initialData || defaultData);
  const [tagsInput, setTagsInput] = useState((initialData?.tags || []).join(", "));
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [saving, setSaving] = useState(false);
  const [showSeo, setShowSeo] = useState(false);
  const [uploading, setUploading] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: [] }));
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>, field: "image" | "ogImage") {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok && data.url) {
        setForm((prev) => ({ ...prev, [field]: data.url }));
        toast.success("Image uploaded");
      } else {
        toast.error(data.message || "Upload failed");
      }
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFieldErrors({});
    setSaving(true);

    const tags = tagsInput.split(",").map((t) => t.trim()).filter(Boolean);
    const slug = form.slug || generateSlug(form.title);
    const payload = { ...form, tags, slug };

    // Client-side validation
    const validation = blogCreateSchema.safeParse(payload);
    if (!validation.success) {
      setFieldErrors(validation.error.flatten().fieldErrors as Record<string, string[]>);
      setSaving(false);
      toast.error("Please fix the errors below");
      return;
    }

    try {
      const url = isEdit ? `/api/admin/blogs/${initialData!._id}` : "/api/admin/blogs";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
          toast.error("Validation failed");
        } else {
          toast.error(data.message || "Something went wrong");
        }
        return;
      }

      toast.success(isEdit ? "Post updated!" : "Post created!");
      router.push("/admin/dashboard/blogs");
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "900px" }}>
      <div style={fieldGroup}>
        <label style={labelStyle}>Title *</label>
        <input
          name="title"
          value={form.title}
          onChange={(e) => {
            handleChange(e);
            if (!isEdit) {
              setForm((prev) => ({ ...prev, title: e.target.value, slug: generateSlug(e.target.value) }));
            }
          }}
          required
          style={inputStyle}
        />
        {fieldErrors.title && <span style={errorStyle}>{fieldErrors.title[0]}</span>}
      </div>

      <div style={fieldGroup}>
        <label style={labelStyle}>Slug</label>
        <input name="slug" value={form.slug} onChange={handleChange} style={inputStyle} placeholder="auto-generated from title" />
      </div>

      <div style={fieldGroup}>
        <label style={labelStyle}>Featured Image</label>
        <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <button
            type="button"
            onClick={() => imageInputRef.current?.click()}
            disabled={uploading}
            style={{ ...inputStyle, cursor: "pointer", flex: "0 0 auto", padding: "0.5rem 1rem" }}
          >
            {uploading ? "Uploading..." : "Upload Image"}
          </button>
          <input name="image" value={form.image} onChange={handleChange} style={{ ...inputStyle, flex: 1 }} placeholder="or paste URL" />
          <input ref={imageInputRef} type="file" accept="image/*" onChange={(e) => handleImageUpload(e, "image")} style={{ display: "none" }} />
        </div>
        {form.image && (
          <img src={form.image} alt="Preview" style={{ marginTop: "0.5rem", maxHeight: "150px", borderRadius: "8px", border: "1px solid #333" }} />
        )}
      </div>

      <div style={fieldGroup}>
        <label style={labelStyle}>Excerpt *</label>
        <textarea name="excerpt" value={form.excerpt} onChange={handleChange} required rows={3} style={inputStyle} />
        {fieldErrors.excerpt && <span style={errorStyle}>{fieldErrors.excerpt[0]}</span>}
      </div>

      <div style={fieldGroup}>
        <label style={labelStyle}>Content *</label>
        <TipTapEditor
          content={form.content}
          onChange={(html) => {
            setForm((prev) => ({ ...prev, content: html }));
            setFieldErrors((prev) => ({ ...prev, content: [] }));
          }}
        />
        {fieldErrors.content && <span style={errorStyle}>{fieldErrors.content[0]}</span>}
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        <div style={{ ...fieldGroup, flex: 1 }}>
          <label style={labelStyle}>Category *</label>
          <input name="category" value={form.category} onChange={handleChange} required style={inputStyle} />
          {fieldErrors.category && <span style={errorStyle}>{fieldErrors.category[0]}</span>}
        </div>
        <div style={{ ...fieldGroup, flex: 1 }}>
          <label style={labelStyle}>Author</label>
          <input name="author" value={form.author} onChange={handleChange} style={inputStyle} />
        </div>
      </div>

      <div style={fieldGroup}>
        <label style={labelStyle}>Tags (comma separated)</label>
        <input value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} style={inputStyle} placeholder="AI, Automation, Zoho" />
      </div>

      {/* SEO Section */}
      <div style={{ marginBottom: "1rem" }}>
        <button
          type="button"
          onClick={() => setShowSeo(!showSeo)}
          style={{ background: "none", border: "none", color: "#818cf8", cursor: "pointer", fontSize: "0.875rem", padding: 0 }}
        >
          {showSeo ? "▼" : "▶"} SEO Settings
        </button>
      </div>

      {showSeo && (
        <div style={{ border: "1px solid #222", borderRadius: "8px", padding: "1rem", marginBottom: "1rem", background: "#0d0d0d" }}>
          <div style={fieldGroup}>
            <label style={labelStyle}>Meta Title <span style={{ color: "#555" }}>(max 70 chars)</span></label>
            <input name="metaTitle" value={form.metaTitle || ""} onChange={handleChange} style={inputStyle} placeholder="Defaults to post title" />
            {fieldErrors.metaTitle && <span style={errorStyle}>{fieldErrors.metaTitle[0]}</span>}
          </div>
          <div style={fieldGroup}>
            <label style={labelStyle}>Meta Description <span style={{ color: "#555" }}>(max 160 chars)</span></label>
            <textarea name="metaDescription" value={form.metaDescription || ""} onChange={handleChange} rows={2} style={inputStyle} placeholder="Defaults to excerpt" />
            {fieldErrors.metaDescription && <span style={errorStyle}>{fieldErrors.metaDescription[0]}</span>}
          </div>
          <div style={fieldGroup}>
            <label style={labelStyle}>OG Image</label>
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
              <input name="ogImage" value={form.ogImage || ""} onChange={handleChange} style={{ ...inputStyle, flex: 1 }} placeholder="Defaults to featured image" />
            </div>
          </div>
        </div>
      )}

      <div style={{ ...fieldGroup, flexDirection: "row", alignItems: "center", gap: "0.5rem" }}>
        <input
          type="checkbox"
          checked={form.published}
          onChange={(e) => setForm((prev) => ({ ...prev, published: e.target.checked }))}
          id="published"
        />
        <label htmlFor="published" style={{ color: "#ccc", fontSize: "0.875rem" }}>Publish immediately</label>
      </div>

      <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
        <button type="submit" disabled={saving} style={primaryBtn}>
          {saving ? "Saving..." : isEdit ? "Update Post" : "Create Post"}
        </button>
        <button type="button" onClick={() => router.push("/admin/dashboard/blogs")} style={secondaryBtn}>
          Cancel
        </button>
      </div>
    </form>
  );
}

const fieldGroup: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "0.375rem",
  marginBottom: "1rem",
};

const labelStyle: React.CSSProperties = {
  color: "#9ca3af",
  fontSize: "0.875rem",
};

const inputStyle: React.CSSProperties = {
  padding: "0.75rem",
  borderRadius: "8px",
  border: "1px solid #333",
  background: "#111",
  color: "#fff",
  fontSize: "0.9375rem",
  outline: "none",
  fontFamily: "inherit",
  resize: "vertical",
};

const errorStyle: React.CSSProperties = {
  color: "#ef4444",
  fontSize: "0.75rem",
};

const primaryBtn: React.CSSProperties = {
  padding: "0.75rem 1.5rem",
  borderRadius: "8px",
  border: "none",
  background: "#4f46e5",
  color: "#fff",
  fontSize: "1rem",
  cursor: "pointer",
  fontWeight: 600,
};

const secondaryBtn: React.CSSProperties = {
  padding: "0.75rem 1.5rem",
  borderRadius: "8px",
  border: "1px solid #333",
  background: "transparent",
  color: "#ccc",
  fontSize: "1rem",
  cursor: "pointer",
};
