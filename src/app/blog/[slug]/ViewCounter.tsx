"use client";

import { useEffect } from "react";

interface ViewCounterProps {
  slug: string;
  initialViews: number;
}

export default function ViewCounter({ slug, initialViews }: ViewCounterProps) {
  useEffect(() => {
    fetch(`/api/blogs/${slug}/views`, { method: "POST" }).catch(() => {});
  }, [slug]);

  return <span>{initialViews} views</span>;
}
