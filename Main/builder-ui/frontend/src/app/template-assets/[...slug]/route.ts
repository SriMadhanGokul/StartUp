import fs from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import { resolveTemplatesPublicRoot } from "@/lib/template-gallery";

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".htm": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".eot": "application/vnd.ms-fontobject",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await ctx.params;
  if (!slug || slug.length === 0) {
    return new Response("Not found", { status: 404 });
  }

  const root = path.resolve(resolveTemplatesPublicRoot());
  let target = path.resolve(root, ...slug);

  // Prevent directory traversal outside `template-gallery/public/templates`.
  if (target !== root && !target.startsWith(root + path.sep)) {
    return new Response("Forbidden", { status: 403 });
  }

  try {
    const stat = await fs.stat(/*turbopackIgnore: true*/ target);
    if (stat.isDirectory()) {
      target = path.join(target, "index.html");
    }
  } catch {
    return new Response("Not found", { status: 404 });
  }

  try {
    const data = await fs.readFile(/*turbopackIgnore: true*/ target);
    const ext = path.extname(target).toLowerCase();
    const contentType = MIME_TYPES[ext] ?? "application/octet-stream";

    return new Response(data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=300",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
