"use client";

export default function BlogError({ reset }: { reset: () => void }) {
  return (
    <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1rem" }}>
      <h2 style={{ color: "#ef4444" }}>Something went wrong</h2>
      <p style={{ color: "#aaa" }}>Failed to load blog posts. Please try again.</p>
      <button
        onClick={reset}
        style={{
          padding: "0.75rem 1.5rem",
          borderRadius: "8px",
          border: "none",
          background: "#4f46e5",
          color: "#fff",
          cursor: "pointer",
          fontSize: "1rem",
        }}
      >
        Try Again
      </button>
    </div>
  );
}
