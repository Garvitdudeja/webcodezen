"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <button
      onClick={handleLogout}
      style={{
        padding: "0.5rem 1rem",
        borderRadius: "8px",
        border: "1px solid #333",
        background: "transparent",
        color: "#ef4444",
        cursor: "pointer",
        fontSize: "0.875rem",
      }}
    >
      Logout
    </button>
  );
}
