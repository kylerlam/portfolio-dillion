# Portfolio Dillion（Kyler 的個人作品集專案）

基於 [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio)（Next.js 16 ＋ Tailwind CSS v4）進行插件化二次開發的個人作品集網站。

- 正式網址：https://kylerlam.github.io
- 需求文件：[docs/PRD.md](docs/PRD.md)
- 上游倉庫：https://github.com/magicuidesign/portfolio（MIT License）

## 分支約定

- `main`：上游原作者純淨版（絕不手動修改，用於 GitHub 一鍵 Sync fork）。
- `personal`：個人正式開發分支，包含外掛功能與個人資料；推送後由 GitHub Actions 自動建置靜態成品並跨倉發佈至 `kylerlam/kylerlam.github.io`。

## 二次開發外掛功能

- **簡／繁／英三語切換**（`src/features/i18n/`）：自動偵測語系、`localStorage` 持久化，涵蓋首頁、底部 Dock 與 `/blog`。
- **全站背景壁紙定期輪換**（`src/features/wallpaper/`）：把精選壁紙放進 `public/wallpapers/`，透過 `wallpaper-config.ts` 設定更換週期（`daily` / `weekly` / `monthly`）與模式（`sequential` / `random` / `fixed`），並以固定半透明遮罩＋毛玻璃主容器確保全設備清晰可讀。
- **獨立個人資料檔**（`src/data/kyler-resume.tsx`）：個人簡介、學歷、項目與興趣集中管理，若要複用本分支只需替換此資料檔與 `public/` 圖片。

## 本地開發與建置

```sh
npm install
npm run dev
npm run build
```

## 致謝

本專案衍生自 Dillion Verma 製作的 [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio)，沿用原專案 [LICENSE](LICENSE)（MIT）。
