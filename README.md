# Portfolio Dillion（Kyler 的個人作品集專案）

**繁體中文** | [简体中文](README.zh-CN.md) | [English](README.en.md)

基於 [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio)（Next.js 16 ＋ Tailwind CSS v4）進行插件化二次開發的個人作品集網站。

- 正式網址：https://www.kylermaker.com
- 需求文件：[docs/PRD.md](docs/PRD.md)
- 上游倉庫：https://github.com/magicuidesign/portfolio（MIT License）

## 分支約定

- `main`：上游原作者純淨版（絕不手動修改，用於 GitHub 一鍵 **Sync fork**）。
- `personal`：個人正式開發分支，包含外掛功能與個人資料；推送後由 GitHub Actions 自動建置靜態成品並跨倉發佈至 `kylerlam/kylerlam.github.io`。

## 二次開發外掛功能

- **簡／繁／英三語切換**（`src/features/i18n/`）：自動偵測瀏覽器語系、`localStorage` 持久化，涵蓋首頁、底部 Dock 與 `/blog`。
- **全站背景壁紙定期輪換**（`src/features/wallpaper/`）：把圖片放進 `public/wallpapers/` 即可自動掃描載入；透過 `src/features/wallpaper/wallpaper-config.ts` 設定輪換週期與模式，搭配固定半透明遮罩與毛玻璃容器確保跨設備清晰可讀（更換步驟與圖片建議尺寸見 [docs/features/wallpaper.md](docs/features/wallpaper.md)）。
- **獨立個人資料檔**（`src/data/kyler-resume.tsx`）：集中管理個人簡介、學歷、項目與興趣；若要複用本分支，只需替換此資料檔與 `public/` 圖片。

## 本地開發與建置

```sh
npm install
npm run dev
npm run lint
npm run build
```

## 致謝

本專案衍生自 Dillion Verma 製作的 [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio)，沿用原專案 [LICENSE](LICENSE)（MIT）。
