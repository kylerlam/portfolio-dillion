/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useSyncExternalStore } from "react";
import { WALLPAPER_CONFIG } from "./wallpaper-config";
import { selectActiveWallpaper } from "./wallpaper-engine";

function subscribeNoop() {
  return () => {};
}

export function WallpaperBackground({
  wallpapers,
}: {
  wallpapers: readonly string[];
}) {
  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const activeSrc = !WALLPAPER_CONFIG.isEnabled || wallpapers.length === 0
    ? null
    : isHydrated
      ? selectActiveWallpaper(wallpapers, WALLPAPER_CONFIG)
      : wallpapers[0];

  if (!activeSrc || failedSrc === activeSrc) {
    return null;
  }

  const overlayClass =
    WALLPAPER_CONFIG.overlayTone === "dark"
      ? "wallpaper-overlay wallpaper-overlay--dark"
      : WALLPAPER_CONFIG.overlayTone === "light"
        ? "wallpaper-overlay wallpaper-overlay--light"
        : "wallpaper-overlay wallpaper-overlay--auto";

  return (
    <div className="wallpaper-stage" aria-hidden="true">
      <img
        src={activeSrc}
        alt=""
        className="wallpaper-image"
        loading="eager"
        decoding="async"
        onError={() => setFailedSrc(activeSrc)}
      />
      <div className={overlayClass} />
    </div>
  );
}
