# 全站背景壁紙與圖片規格說明

本文件記錄全站定期輪換壁紙的資料夾結構、更換方式、設定欄位，以及站內各類圖片的建議尺寸與格式。

## 1. 資料夾結構（支援黑白模式自動分流）

```text
public/wallpapers/
├── light/   淺色模式專用壁紙（淺色模式只輪換這裡）
└── dark/    深色模式專用壁紙（深色模式只輪換這裡）
```

- 建置時自動掃描 `light/`、`dark/`（以及根目錄通用圖），新增或刪除圖片無需修改任何檔名清單。
- 檔名前加 `01-`、`02-` 可控制順序輪換排序；若 `light/` 與 `dark/` 放入相同張數的配對圖，`sequential` 與 `random` 模式都會保持同週期一一對應。

## 2. 更換壁紙 3 步驟

1. 把淺色壁紙放進 `public/wallpapers/light/`，深色壁紙放進 `public/wallpapers/dark/`。
2. 如需調整輪換規則，編輯 `src/features/wallpaper/wallpaper-config.ts`：
   - `mode`：`"sequential"`（按檔名順序分流輪換）／`"random"`（固定種子隨機，同週期所有訪客看同一張）／`"fixed"`（手動鎖定單組或單張）
   - `period`：`"daily"`（每天）／`"weekly"`（每週一，預設）／`"monthly"`（每月）
   - `fixedFilename`：僅 `mode: "fixed"` 時使用；可填單一檔名（黑白共用），或填 `{ light: "淺色圖", dark: "深色圖" }`（直接寫檔名即可，系統會自動到對應資料夾尋找）
   - `overlayTone`：`"auto"`（跟隨深淺主題，預設）／`"light"`／`"dark"`
   - `timeZoneOffsetHours`：換日／換週基準時區（預設 `8`，即 `UTC+8`）
3. 在 `personal` 分支提交並 `git push origin personal`，GitHub Actions 約 1 分鐘內自動建置並更新 `https://kylerlam.github.io/`。

## 3. 圖片建議尺寸與格式

全站壁紙會由 CSS（`100vw × 100lvh` ＋ `object-fit: cover`）等比鋪滿各種螢幕尺寸，不會拉伸變形；為兼顧高解析螢幕清晰度、手機直屏構圖與載入速度，建議規格如下：

| 用途 | 存放路徑 | 建議尺寸（比例） | 建議格式與體積 | 備註 |
|---|---|---|---|---|
| **全站背景壁紙** | `public/wallpapers/light/` 或 `dark/` | 橫向 ≥ `1920 × 1080`（推薦 2K `2560 × 1440`，16:9） | `WebP`／`AVIF`（亦支援 JPG／PNG／SVG），單張 `300 KB – 1 MB` | 建議選主體居中或氛圍／風景／紋理圖，避免手機直屏裁切掉兩側重點 |
| **個人頭像** | `public/me.jpg` | `512 × 512`（1:1 正方形） | `WebP`／`JPG`，≤ `200 KB` | 圓形裁切顯示，人臉居中偏上 |
| **學校／機構 Logo** | `public/bu.png` 等 | `256 × 256`（1:1 正方形） | `PNG`（透明底）／`SVG`／`JPG`，≤ `100 KB` | 留適量內邊距，圓框內更耐看 |
| **興趣圖示** | `public/icons/*.svg` | 正方形 `viewBox`（如 `24×24` 或 `64×64`） | 向量 `SVG` | 任意解析度皆清晰 |
| **作品封面圖（選填）** | `public/` | `1200 × 675`（16:9） | `WebP`／`PNG`，≤ `300 KB` | 項目卡留空時會自動隱藏圖片位 |
