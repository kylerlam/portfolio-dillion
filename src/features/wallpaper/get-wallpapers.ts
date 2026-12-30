import fs from "node:fs";
import path from "node:path";

const SUPPORTED_EXTENSIONS = new Set([
  ".webp",
  ".avif",
  ".jpg",
  ".jpeg",
  ".png",
  ".svg",
]);

/**
 * Automatically scans `public/wallpapers/` at build time so adding or removing
 * wallpapers never requires editing source code.
 */
export function getWallpaperPaths(): string[] {
  const wallpapersDir = path.join(process.cwd(), "public", "wallpapers");
  if (!fs.existsSync(wallpapersDir)) {
    return [];
  }

  return fs
    .readdirSync(wallpapersDir)
    .filter((entry) => {
      if (entry.startsWith(".")) return false;
      const extension = path.extname(entry).toLowerCase();
      return SUPPORTED_EXTENSIONS.has(extension);
    })
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((filename) => `/wallpapers/${filename}`);
}
