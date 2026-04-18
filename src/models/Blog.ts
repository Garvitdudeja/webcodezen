import mongoose, { Schema, Document } from "mongoose";

export interface IBlog extends Document {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  tags: string[];
  author: string;
  published: boolean;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  readingTime: number;
  views: number;
  publishedDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String, default: "" },
    category: { type: String, required: true },
    tags: { type: [String], default: [] },
    author: { type: String, default: "WebCodeZen Team" },
    published: { type: Boolean, default: false },
    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    ogImage: { type: String, default: "" },
    readingTime: { type: Number, default: 1 },
    views: { type: Number, default: 0 },
    publishedDate: { type: Date, default: null },
  },
  { timestamps: true }
);

BlogSchema.pre("save", function () {
  // Calculate reading time from content
  if (this.isModified("content")) {
    const text = this.content.replace(/<[^>]*>/g, "").trim();
    const wordCount = text.split(/\s+/).filter(Boolean).length;
    this.readingTime = Math.max(1, Math.ceil(wordCount / 200));
  }

  // Set publishedDate on first publish
  if (this.isModified("published") && this.published && !this.publishedDate) {
    this.publishedDate = new Date();
  }
});

export default mongoose.models.Blog ||
  mongoose.model<IBlog>("Blog", BlogSchema);
