"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface ApiKeyRecord {
  _id: string;
  name: string;
  prefix: string;
  scopes: string[];
  lastUsedAt: string | null;
  revoked: boolean;
  createdAt: string;
}

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKeyRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);
  const [newKey, setNewKey] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function load() {
    try {
      const res = await fetch("/api/admin/api-keys");
      const data = await res.json();
      setKeys(data.keys || []);
    } catch {
      setError("Failed to load API keys");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    setError("");
    try {
      const res = await fetch("/api/admin/api-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Failed to create key");
        return;
      }
      setNewKey(data.key);
      setNewName("");
      await load();
    } finally {
      setCreating(false);
    }
  }

  async function handleRevoke(id: string) {
    if (!confirm("Revoke this API key? This action cannot be undone.")) return;
    await fetch(`/api/admin/api-keys/${id}`, { method: "DELETE" });
    await load();
  }

  async function copyKey() {
    if (newKey) await navigator.clipboard.writeText(newKey);
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", color: "#fff", padding: "2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <Link href="/admin/dashboard" style={{ color: "#4cd964", fontSize: "0.875rem", textDecoration: "none" }}>
          ← Back to dashboard
        </Link>
        <h1 style={{ fontSize: "1.75rem", margin: "1rem 0 0.5rem" }}>API Keys</h1>
        <p style={{ color: "#9ca3af", marginBottom: "2rem" }}>
          Generate keys for external tools (n8n, Zapier, Make) to POST blogs via{" "}
          <code style={{ color: "#4cd964" }}>/api/v1/blogs</code>.
        </p>

        {newKey && (
          <div
            style={{
              padding: "1.5rem",
              borderRadius: "12px",
              border: "1px solid #4cd964",
              background: "rgba(76, 217, 100, 0.08)",
              marginBottom: "2rem",
            }}
          >
            <h3 style={{ margin: "0 0 0.5rem", color: "#4cd964" }}>✓ Your new API key</h3>
            <p style={{ margin: "0 0 1rem", fontSize: "0.875rem", color: "#d1d5db" }}>
              Copy this now — it will not be shown again. Store it securely in your automation tool.
            </p>
            <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }}>
              <code
                style={{
                  flex: 1,
                  minWidth: 0,
                  padding: "0.75rem 1rem",
                  background: "#0a0a0a",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  fontSize: "0.8125rem",
                  color: "#fff",
                  wordBreak: "break-all",
                }}
              >
                {newKey}
              </code>
              <button
                onClick={copyKey}
                style={{
                  padding: "0.75rem 1.25rem",
                  background: "#4cd964",
                  color: "#0f0f0f",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Copy
              </button>
              <button
                onClick={() => setNewKey(null)}
                style={{
                  padding: "0.75rem 1rem",
                  background: "transparent",
                  color: "#9ca3af",
                  border: "1px solid #333",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        <form
          onSubmit={handleCreate}
          style={{
            display: "flex",
            gap: "0.75rem",
            marginBottom: "2rem",
            padding: "1.25rem",
            background: "#1a1a1a",
            border: "1px solid #222",
            borderRadius: "12px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Key name (e.g. 'n8n production')"
            required
            style={{
              flex: 1,
              minWidth: "220px",
              padding: "0.75rem 1rem",
              background: "#0f0f0f",
              border: "1px solid #333",
              borderRadius: "8px",
              color: "#fff",
              fontSize: "0.9375rem",
            }}
          />
          <button
            type="submit"
            disabled={creating || !newName}
            style={{
              padding: "0.75rem 1.5rem",
              background: "#4cd964",
              color: "#0f0f0f",
              border: "none",
              borderRadius: "8px",
              fontWeight: 600,
              cursor: creating || !newName ? "not-allowed" : "pointer",
              opacity: creating || !newName ? 0.5 : 1,
            }}
          >
            {creating ? "Creating..." : "Create API Key"}
          </button>
        </form>

        {error && (
          <div
            style={{
              padding: "0.75rem 1rem",
              background: "rgba(220, 38, 38, 0.1)",
              border: "1px solid #dc2626",
              borderRadius: "8px",
              color: "#fca5a5",
              marginBottom: "1.5rem",
            }}
          >
            {error}
          </div>
        )}

        <div style={{ background: "#1a1a1a", border: "1px solid #222", borderRadius: "12px", overflow: "hidden" }}>
          {loading ? (
            <div style={{ padding: "2rem", textAlign: "center", color: "#9ca3af" }}>Loading...</div>
          ) : keys.length === 0 ? (
            <div style={{ padding: "2rem", textAlign: "center", color: "#9ca3af" }}>
              No API keys yet. Create one above.
            </div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
              <thead>
                <tr style={{ background: "#0f0f0f", textAlign: "left" }}>
                  <th style={{ padding: "0.75rem 1rem", borderBottom: "1px solid #222" }}>Name</th>
                  <th style={{ padding: "0.75rem 1rem", borderBottom: "1px solid #222" }}>Prefix</th>
                  <th style={{ padding: "0.75rem 1rem", borderBottom: "1px solid #222" }}>Scopes</th>
                  <th style={{ padding: "0.75rem 1rem", borderBottom: "1px solid #222" }}>Last used</th>
                  <th style={{ padding: "0.75rem 1rem", borderBottom: "1px solid #222" }}>Status</th>
                  <th style={{ padding: "0.75rem 1rem", borderBottom: "1px solid #222" }}></th>
                </tr>
              </thead>
              <tbody>
                {keys.map((k) => (
                  <tr key={k._id} style={{ borderBottom: "1px solid #222" }}>
                    <td style={{ padding: "0.75rem 1rem" }}>{k.name}</td>
                    <td style={{ padding: "0.75rem 1rem", fontFamily: "monospace", color: "#9ca3af" }}>
                      {k.prefix}…
                    </td>
                    <td style={{ padding: "0.75rem 1rem", color: "#9ca3af" }}>{k.scopes.join(", ")}</td>
                    <td style={{ padding: "0.75rem 1rem", color: "#9ca3af" }}>
                      {k.lastUsedAt ? new Date(k.lastUsedAt).toLocaleString() : "Never"}
                    </td>
                    <td style={{ padding: "0.75rem 1rem" }}>
                      {k.revoked ? (
                        <span style={{ color: "#fca5a5" }}>Revoked</span>
                      ) : (
                        <span style={{ color: "#4cd964" }}>Active</span>
                      )}
                    </td>
                    <td style={{ padding: "0.75rem 1rem", textAlign: "right" }}>
                      {!k.revoked && (
                        <button
                          onClick={() => handleRevoke(k._id)}
                          style={{
                            padding: "0.375rem 0.875rem",
                            background: "transparent",
                            color: "#fca5a5",
                            border: "1px solid #dc2626",
                            borderRadius: "6px",
                            cursor: "pointer",
                            fontSize: "0.8125rem",
                          }}
                        >
                          Revoke
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div style={{ marginTop: "2rem", padding: "1.25rem", background: "#1a1a1a", border: "1px solid #222", borderRadius: "12px" }}>
          <h3 style={{ fontSize: "1rem", margin: "0 0 0.75rem" }}>How to use</h3>
          <pre
            style={{
              margin: 0,
              padding: "1rem",
              background: "#0a0a0a",
              border: "1px solid #333",
              borderRadius: "8px",
              fontSize: "0.8125rem",
              overflow: "auto",
              color: "#d1d5db",
            }}
          >
{`curl -X POST https://www.webcodezen.com/api/v1/blogs \\
  -H "Authorization: Bearer wcz_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "My Blog Post",
    "excerpt": "Short summary of the post...",
    "content": "<p>HTML body</p>",
    "category": "AI",
    "tags": ["agentic-ai", "architecture"],
    "published": true
  }'`}
          </pre>
        </div>
      </div>
    </div>
  );
}
