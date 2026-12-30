# Portfolio Dillion PRD

> 版本：v0.2　·　更新：2026-12-30　·　負責人：Kyler
> 倉庫：https://github.com/kylerlam/portfolio-dillion.git（上游：`magicuidesign/portfolio`）
> 發佈目標：https://kylerlam.github.io（透過 GitHub Actions 跨倉發佈至 `kylerlam/kylerlam.github.io` 的 `main`）

## 1. 背景

基於 Dillion Verma（Magic UI）開源的 `magicuidesign/portfolio`（Next.js 16 ＋ Tailwind CSS v4）進行插件化二次開發，保留透過 GitHub Fork 一鍵追蹤上游更新的能力，並透過跨倉靜態發佈將編譯成品部署至中立的 `kylerlam.github.io` 展示倉庫，方便未來自由切換不同作品集專案。

## 2. 目標

- 保留上游純淨 `main` 分支以便隨時一鍵 Sync fork，於 `personal` 分支集中維護個人資料與外掛功能。
- 以插件化架構整合簡／繁／英三語切換與全站定期輪換壁紙功能，使換圖與替換個人資料皆低摩擦。
- 推送 `personal` 後全自動建置靜態網頁並發佈至 `kylerlam.github.io`（同時保留主站自訂門面 `README.md`）。

## 3. 定位與調性

- **身份／品牌定位**：Kyler（LAM Kwan Ho / 林坤壕）的個人作品集與經歷名片站
- **品牌名**：Kyler Lam
- **語氣**：真誠、務實、簡潔清晰
- **視覺**：居中窄欄（`max-w-2xl`）＋ 底部懸浮 Dock ＋ 全站背景壁紙與半透明毛玻璃容器

## 4. 目標用戶

| 用戶 | 來訪場景 | 想得到什麼 |
|---|---|---|
| 招聘方／合作夥伴／同行 | 從履歷、GitHub 或 LinkedIn 點進個人網站 | 快速了解背景、學歷、真實項目與聯絡方式 |
| 回訪訪客 | 不定期再次造訪 | 看到定期更換的全站壁紙與最新專案更新 |

## 5. 範圍

### 5.1 包含

- **簡／繁／英三語切換插件**（`src/features/i18n/`）：自動偵測瀏覽器語系、以 `localStorage` 記住選擇，涵蓋首頁、底部 Dock 與網誌文章。
- **全站背景壁紙定期輪換插件**（`src/features/wallpaper/`）：
  - 站內專用壁紙資料夾 `public/wallpapers/` 存放精選 5–10 張靜態高質感圖
  - 由站長透過設定檔統一控制，**同一時期所有訪客看到同一張壁紙**
  - 支援設定更換週期（`daily`／`weekly`／`monthly`）、輪換模式（`sequential` 順序／`random` 固定種子偽隨機／`fixed` 手動鎖定單張）
  - 跨設備等比覆蓋（`100vw × 100dvh` ＋ `object-cover`）＋ 固定一層半透明遮罩 ＋ 毛玻璃主容器，確保任何壁紙下文字皆清晰可讀
- **獨立個人資料檔**（`src/data/kyler-resume.tsx`）：集中管理 Kyler 的三語簡介、學歷、3 個真實 GitHub 項目、真實興趣與聯絡方式，方便他人複製分支後直接替換。
- **跨倉自動發佈工作流**：`personal` 分支推送後自動建置 `./out` 並連同自訂門面 `README.md` 推至 `kylerlam/kylerlam.github.io` 的 `main`。

### 5.2 不包含

- 不提供訪客端手動切換或自訂壁紙入口（以站長統一呈現為準）
- 不直接修改 `main` 分支（`main` 僅供同步上游）

## 6. 技術方案

| 項目 | 決定 |
|---|---|
| 架構 | 純靜態網站（Next.js Static Export `output: "export"`），零後端維護成本 |
| 框架 | Next.js 16 ＋ React 19 ＋ TypeScript ＋ Tailwind CSS v4 ＋ Magic UI ＋ Content Collections |
| 託管 | GitHub Pages（`kylerlam/kylerlam.github.io` `main` 分支，由本倉 GitHub Actions 跨倉推送成品） |
| 頁面結構 | 居中窄欄（`max-w-2xl`）＋ 2 欄自適應作品卡片 ＋ 底部懸浮 Dock ＋ `/blog` 網誌頁 |
| 多語言 | 簡體中文（`zh-Hans`）、繁體中文（`zh-Hant`）、英文（`en`） |
| 統計 | 【待定】 |

## 7. 頁面結構與模組

### 7.1 模組順序

| 編號 | 模組 | 說明 | 優先級 |
|---|---|---|---|
| F0 | 全站壁紙背景層 | 讀取 `public/wallpapers/` 與輪換設定，全站統一呈現當期背景圖＋半透明遮罩（無訪客切換鈕） | P0 |
| F1 | Hero | 三語問候語、一句話簡介與圓形頭像 | P0 |
| F2 | About | 三語個人背景與經歷簡介 | P0 |
| F3 | Education | 學歷清單（附校徽與連結） | P0 |
| F4 | Selected Projects | 2 欄自適應卡片展示 3 個真實 GitHub 項目與個人貢獻 | P0 |
| F5 | Interests | 真實興趣清單（Docker、家庭網絡、鋁型材 DIY ＋ 本地 SVG 圖示） | P0 |
| F6 | Contact | LinkedIn 與 Email 聯絡方式 | P0 |
| F7 | 底部懸浮 Dock | 首頁、網誌、GitHub、LinkedIn、Email、三語切換、深淺色主題切換 | P0 |

## 8. 視覺與品牌

- 配色：沿用 Magic UI 淺色／深色雙主題令牌；搭配「固定半透明遮罩 ＋ 毛玻璃卡片容器」，確保換圖始終清晰可讀。
- 圖片位清單（詳細尺寸與格式規範見 [docs/features/wallpaper.md](features/wallpaper.md)）：
  - `IMG-01`：`public/wallpapers/` 全站背景壁紙庫（精選 5–10 張橫向高解析靜態圖，等比覆蓋適配所有設備）
  - `IMG-02`：`public/me.jpg` 個人頭像、`public/bu.png` / `Kaplan.jpg` / `IVE.png` 校徽、`public/icons/*.svg` 興趣圖示

## 9. 需求對話記錄

### 2026-12-30 · 架構與需求定案

- 定案以正統 Fork 建立 `kylerlam/portfolio-dillion`（保留 `main` 追蹤上游、`personal` 維護外掛功能與個人資料），透過 GitHub Actions ＋ Deploy Key 跨倉把 `./out` 靜態成品與自訂門面 `README.md` 推至中立的 `kylerlam/kylerlam.github.io` 上線。
- 定案全站背景壁紙採站內資料夾精選靜態圖、站長設定定期輪換（順序／隨機／鎖定）、固定半透明遮罩＋毛玻璃容器。
