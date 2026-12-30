import type {
  WallpaperConfig,
  WallpaperFixedSelection,
  WallpaperRotationPeriod,
  WallpaperTheme,
} from "./wallpaper-config";

const MS_PER_DAY = 86_400_000;

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function resolveFixedWallpaper(
  wallpapers: readonly string[],
  fixedFilename: WallpaperFixedSelection,
  theme: WallpaperTheme
): string | null {
  if (!fixedFilename) return null;

  const candidates =
    typeof fixedFilename === "string"
      ? [fixedFilename]
      : theme === "dark"
        ? [fixedFilename.dark, fixedFilename.light]
        : [fixedFilename.light, fixedFilename.dark];

  for (const candidate of candidates) {
    if (!candidate) continue;
    const expectedPath = `/wallpapers/${candidate}`;
    if (wallpapers.includes(expectedPath)) {
      return expectedPath;
    }
  }
  return null;
}

/**
 * Computes an integer period index aligned to the configured UTC offset so
 * every visitor sees the same wallpaper switch at the same wall-clock boundary.
 */
export function getPeriodIndex(
  period: WallpaperRotationPeriod,
  timeZoneOffsetHours: number,
  now: Date = new Date()
): number {
  const shiftedMs = now.getTime() + timeZoneOffsetHours * 3_600_000;
  const shifted = new Date(shiftedMs);

  if (period === "monthly") {
    return shifted.getUTCFullYear() * 12 + shifted.getUTCMonth();
  }

  const dayNumber = Math.floor(shiftedMs / MS_PER_DAY);
  if (period === "weekly") {
    // 1970-01-01 was a Thursday; +3 aligns weekly boundaries to Monday 00:00.
    return Math.floor((dayNumber + 3) / 7);
  }

  return dayNumber;
}

/**
 * Selects the single active wallpaper path for the current period and theme.
 */
export function selectActiveWallpaper(
  wallpapers: readonly string[],
  config: WallpaperConfig,
  now: Date = new Date(),
  theme: WallpaperTheme = "light"
): string | null {
  if (!config.isEnabled || wallpapers.length === 0) {
    return null;
  }

  if (config.mode === "fixed") {
    const fixedPath = resolveFixedWallpaper(
      wallpapers,
      config.fixedFilename,
      theme
    );
    if (fixedPath) {
      return fixedPath;
    }
  }

  const periodIndex = getPeriodIndex(
    config.period,
    config.timeZoneOffsetHours,
    now
  );

  if (config.mode === "random" && wallpapers.length > 1) {
    // Shuffle in non-repeating cycles so each wallpaper appears once per cycle.
    const cycle = Math.floor(periodIndex / wallpapers.length);
    const offsetInCycle =
      ((periodIndex % wallpapers.length) + wallpapers.length) %
      wallpapers.length;
    const rng = createSeededRng(hashString(`${config.seed}:${cycle}`));
    const shuffled = [...wallpapers];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled[offsetInCycle];
  }

  const index =
    ((periodIndex % wallpapers.length) + wallpapers.length) % wallpapers.length;
  return wallpapers[index];
}
