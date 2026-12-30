# Portfolio Dillion (Kyler's Personal Portfolio)

[繁體中文](README.md) | [简体中文](README.zh-CN.md) | **English**

A modular personal portfolio forked from [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio) (Next.js 16 + Tailwind CSS v4), extended with isolated feature plugins and cross-repository static deployment.

- Live Site: https://www.kylermaker.com
- Product Spec (PRD): [docs/PRD.md](docs/PRD.md)
- Upstream Repository: https://github.com/magicuidesign/portfolio (MIT License)

## Branch Convention

- `main`: Clean upstream mirror (never edited directly so GitHub **Sync fork** stays conflict-free).
- `personal`: Active personal branch containing custom plugins and personal data; pushing triggers GitHub Actions to build `./out` and publish static assets to `kylerlam/kylerlam.github.io`.

## Custom Feature Plugins

- **Trilingual Support (`zh-Hant` / `zh-Hans` / `en`)** (`src/features/i18n/`): Auto-detects browser locale, persists selection in `localStorage`, and localizes the home page, floating Dock, and `/blog`.
- **Periodic Full-Screen Wallpaper & Frosted Glass** (`src/features/wallpaper/`): Automatically scans `public/wallpapers/` at build time. Configure rotation period and mode in `src/features/wallpaper/wallpaper-config.ts`, paired with a fixed readability veil and frosted glass shell (see [docs/features/wallpaper.md](docs/features/wallpaper.md) for usage and recommended image dimensions).
- **Isolated Personal Data** (`src/data/kyler-resume.tsx`): Centralizes bio, education, projects, and interests in a single file so anyone reusing this branch only needs to replace this file and swap images under `public/`.

## Local Development & Build

```sh
npm install
npm run dev
npm run lint
npm run build
```

## Acknowledgements

Derived from [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio) by Dillion Verma under the [MIT License](LICENSE).
