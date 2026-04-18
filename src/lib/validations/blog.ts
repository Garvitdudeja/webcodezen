import { z } from "zod";

export const blogCreateSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(200),
  slug: z.string().optional(),
  excerpt: z.string().min(10, "Excerpt must be at least 10 characters").max(500),
  content: z.string().min(20, "Content must be at least 20 characters"),
  image: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  tags: z.array(z.string()).optional(),
  author: z.string().optional(),
  published: z.boolean().optional(),
  metaTitle: z.string().max(70, "Meta title must be under 70 characters").optional(),
  metaDescription: z.string().max(160, "Meta description must be under 160 characters").optional(),
  ogImage: z.string().optional(),
});

export const blogUpdateSchema = blogCreateSchema.partial();

export type BlogCreateInput = z.infer<typeof blogCreateSchema>;
export type BlogUpdateInput = z.infer<typeof blogUpdateSchema>;
