import crypto from "crypto";
import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongodb";
import ApiKey, { IApiKey } from "@/models/ApiKey";

const KEY_PREFIX = "tc_live_";

export function generateApiKey(): {
  plaintext: string;
  prefix: string;
  hash: string;
} {
  const random = crypto.randomBytes(32).toString("hex");
  const plaintext = `${KEY_PREFIX}${random}`;
  const prefix = plaintext.slice(0, KEY_PREFIX.length + 8);
  const hash = hashKey(plaintext);
  return { plaintext, prefix, hash };
}

export function hashKey(plaintext: string): string {
  return crypto.createHash("sha256").update(plaintext).digest("hex");
}

export function extractBearer(req: NextRequest): string | null {
  const header = req.headers.get("authorization") || req.headers.get("Authorization");
  if (!header) return null;
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}

export async function verifyApiKey(
  req: NextRequest,
  requiredScope?: string
): Promise<{ ok: true; key: IApiKey } | { ok: false; status: number; message: string }> {
  const token = extractBearer(req);
  if (!token) {
    return { ok: false, status: 401, message: "Missing Authorization header" };
  }

  if (!token.startsWith(KEY_PREFIX)) {
    return { ok: false, status: 401, message: "Invalid API key format" };
  }

  await connectDB();
  const hash = hashKey(token);
  const key = await ApiKey.findOne({ keyHash: hash });

  if (!key) {
    return { ok: false, status: 401, message: "Invalid API key" };
  }

  if (key.revoked) {
    return { ok: false, status: 401, message: "API key has been revoked" };
  }

  if (requiredScope && !key.scopes.includes(requiredScope)) {
    return { ok: false, status: 403, message: `Missing required scope: ${requiredScope}` };
  }

  // Update lastUsedAt (fire-and-forget, don't block the request)
  ApiKey.updateOne({ _id: key._id }, { $set: { lastUsedAt: new Date() } }).catch(
    (err) => console.error("Failed to update lastUsedAt:", err)
  );

  return { ok: true, key };
}
