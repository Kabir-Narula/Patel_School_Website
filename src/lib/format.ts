import fs from "node:fs";
import path from "node:path";

/** Format bytes for PDF download cards (build-time only). */
export function formatFileSize(relativePath: string): string | undefined {
  try {
    const full = path.join(process.cwd(), "public", relativePath.replace(/^\//, ""));
    const bytes = fs.statSync(full).size;
    if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
    return `${Math.round(bytes / 1024)} KB`;
  } catch {
    return undefined;
  }
}
