"use client";

import { Toaster } from "sonner";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      theme="dark"
      toastOptions={{
        style: { background: "#1a1a1a", color: "#fff", border: "1px solid #333" },
      }}
    />
  );
}
