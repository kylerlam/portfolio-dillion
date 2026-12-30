export type WallpaperRotationMode = "sequential" | "random" | "fixed";
export type WallpaperRotationPeriod = "daily" | "weekly" | "monthly";
export type WallpaperOverlayTone = "auto" | "light" | "dark";
export type WallpaperTheme = "light" | "dark";

export type WallpaperFixedSelection =
  | string
  | {
      light?: string | null;
      dark?: string | null;
    }
  | null;

export interface WallpaperConfig {
  /** Whether the full-screen wallpaper plugin is active. */
  isEnabled: boolean;
  /**
   * Rotation strategy shared across all visitors:
   * - "sequential": cycles through `public/wallpapers/` in filename order
   * - "random": deterministic shuffle per period so all visitors see the same image
   * - "fixed": pins `fixedFilename` (single filename or `{ light, dark }` pair)
   */
  mode: WallpaperRotationMode;
  /** How often the active wallpaper rotates when mode is "sequential" or "random". */
  period: WallpaperRotationPeriod;
  /**
   * Filename(s) inside `public/wallpapers/` used when `mode === "fixed"`.
   * Accepts either a single string (used for both themes) or `{ light, dark }`.
   */
  fixedFilename: WallpaperFixedSelection;
  /** Seed used to produce a stable pseudo-random order across all visitors. */
  seed: string;
  /** UTC offset in hours used to determine period boundaries (8 = UTC+8). */
  timeZoneOffsetHours: number;
  /**
   * Fixed semi-transparent readability veil over the wallpaper:
   * - "auto": light veil in light mode, dark veil in dark mode
   * - "light": always light veil
   * - "dark": always dark veil
   */
  overlayTone: WallpaperOverlayTone;
}

export const WALLPAPER_CONFIG: WallpaperConfig = {
  isEnabled: true,
  mode: "fixed",
  period: "weekly",
  fixedFilename: {
    light: "Gemini_Generated_Image_5cdba9c1ab8ad45d.jpeg",
    dark: "jonatan-pie-h8nxGssjQXs-unsplash.jpg",
  },
  seed: "kyler-portfolio-wallpapers-v1",
  timeZoneOffsetHours: 8,
  overlayTone: "auto",
};
