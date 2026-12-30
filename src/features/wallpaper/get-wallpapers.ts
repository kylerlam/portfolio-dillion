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

function scanFolder(dirPath: string, urlPrefix: string): string[] {
  if (!fs.existsSync(dirPath)) {
    return [];
  }

  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => {
      if (!entry.isFile() || entry.name.startsWith(".")) return false;
      const extension = path.extname(entry.name).toLowerCase();
      return SUPPORTED_EXTENSIONS.has(extension);
    })
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((filename) => `${urlPrefix}/${filename}`);
}

/**
 * Automatically scans `public/wallpapers/` plus optional `light/` and `dark/`
 * subfolders at build time so adding or removing wallpapers never requires
 * editing source code.
 */
export function getWallpaperPaths(): string[] {
  const baseDir = path.join(process.cwd(), "public", "wallpapers");
  return [
    ...scanFolder(path.join(baseDir, "light"), "/wallpapers/light"),
    ...scanFolder(path.join(baseDir, "dark"), "/wallpapers/dark"),
    ...scanFolder(baseDir, "/wallpapers"),
  ];
}
