import Link from "next/link";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import LogoutButton from "./LogoutButton";

export default async function AdminDashboard() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const sections = [
    { title: "Blog Posts", description: "Create, edit, and manage blog content", href: "/admin/dashboard/blogs" },
    { title: "API Keys", description: "Manage API keys for external blog publishing", href: "/admin/dashboard/api-keys" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", color: "#fff", padding: "2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "1.5rem" }}>Admin Dashboard</h1>
          <LogoutButton />
        </header>
        <p style={{ color: "#aaa", marginBottom: "2rem" }}>Welcome, {session.email}</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              style={{
                display: "block",
                padding: "1.5rem",
                borderRadius: "12px",
                border: "1px solid #222",
                background: "#1a1a1a",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              <h3 style={{ fontSize: "1.125rem", marginBottom: "0.5rem" }}>{s.title}</h3>
              <p style={{ color: "#9ca3af", fontSize: "0.875rem", margin: 0 }}>{s.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
