# Portfolio Dillion 項目指引

## 定位與範圍

基於 `magicuidesign/portfolio`（Next.js 16 ＋ Tailwind CSS v4）的個人作品集網站二次開發倉庫；範圍內外以 `docs/PRD.md` 為準。

- 需求唯一來源：`docs/PRD.md`。每輪討論定了的事就地更新；未決定的標「【待定】」，不自行假設。
- 分支約定：`main` 永遠保持原作者純淨版（僅用於 GitHub 一鍵 Sync fork）；所有客製化功能與個人資料一律在 `personal` 分支開發。
- 跨倉發佈：`personal` 分支推送後由 GitHub Actions 建置靜態成品（`./out`）連同門面 `README.md` 自動發佈至 `kylerlam/kylerlam.github.io` 的 `main`。
- 插件化隔離：自訂功能集中於 `src/features/`（如 `src/features/i18n/`、`src/features/wallpaper/`），個人資料集中於 `src/data/kyler-resume.tsx`，對上游原檔只保留最少掛載點以降低同步衝突。
- 素材：`docs/references/` 放外部參考，`docs/attachments/` 放本項目原件（不進 Git）；網站實際引用的資源放 `public/`，不直接引用 `docs/`。

## 語言

- 回覆與文件優先使用繁體中文；保留來源原文語言。
- 代碼、註解用英文；提交採 Conventional Commits 中英雙語標題，如 `feat(wallpaper): add periodic background rotation（新增全站壁紙定期輪換）`。

## 技術棧與命令

| 用途 | 命令 |
|---|---|
| 安裝依賴 | `npm install`（CI 使用 `pnpm` 或 `npm`） |
| 開發伺服器 | `npm run dev` |
| 建置（靜態匯出 `./out`） | `npm run build` |
| 檢查 | `npm run lint` |

## 代碼風格

### 格式

- 格式交給工具：遵循 `.editorconfig` 與項目的 ESLint／格式化設定，不手動調整格式；提交前跑 `lint` 與 `build`。

### 寫法原則

- 簡單優先（KISS）：能用簡單寫法就不用複雜的；不為炫技引入抽象。
- 三次才抽取（DRY）：同一段邏輯出現第三次才抽成共用函式或元件，避免過早抽象。
- 不寫用不到的功能（YAGNI）：只做 PRD 已確定的需求，不預留「將來可能用到」的參數、設定或擴充點。
- 單一職責：一個函式、元件或檔案只做一件事；單一檔案超過約 300 行或同時負責多件事時拆分。
- 命名：用完整、可讀的英文名稱，不用縮寫；元件 PascalCase，其他檔案 kebab-case；布林值用 `is`／`has`／`can` 開頭。
- 註解：只解釋「為什麼」（取捨、繞過的瀏覽器問題、魔術數字的來由），不重述代碼做了什麼；代碼與註解用英文，面向使用者的文案依項目語言設定。

### 項目約定

- 內容與呈現分開：文案、作品資料、連結與壁紙清單放資料檔，不寫死在元件裡；元件可獨立替換。
- 依賴：先用標準庫與框架內建功能；新增依賴前先說明用途並徵得同意。
- 秘密：API key、Deploy Key 只放 GitHub Actions Secrets 或 `.env`（已被 Git 忽略），不進 Git。
- 驗證：只報告實際跑過的檢查；沒有測試或檢查命令時如實說明，不聲稱已通過。

## Git 與部署

- 只有使用者明確要求時才提交、推送或部署。
- `main` 僅供同步上游；`personal` 保持可發佈，推上遠端後自動部署至 `kylerlam/kylerlam.github.io`。
