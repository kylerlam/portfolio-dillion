# Portfolio Dillion（Kyler 的个人作品集项目）

[繁體中文](README.md) | **简体中文** | [English](README.en.md)

基于 [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio)（Next.js 16 + Tailwind CSS v4）进行插件化二次开发的个人作品集网站。

- 正式网址：https://www.kylermaker.com
- 需求文档：[docs/PRD.md](docs/PRD.md)
- 上游仓库：https://github.com/magicuidesign/portfolio（MIT License）

## 分支约定

- `main`：上游原作者纯净版（绝不手动修改，用于 GitHub 一键 **Sync fork**）。
- `personal`：个人正式开发分支，包含外挂功能与个人资料；推送后由 GitHub Actions 自动构建静态成品并跨仓发布至 `kylerlam/kylerlam.github.io`。

## 二次开发插件功能

- **简／繁／英三语切换**（`src/features/i18n/`）：自动检测浏览器语系、`localStorage` 持久化，覆盖首页、底部 Dock 与 `/blog`。
- **全站背景壁纸定期轮换**（`src/features/wallpaper/`）：将图片放入 `public/wallpapers/` 即可自动扫描加载；通过 `src/features/wallpaper/wallpaper-config.ts` 配置轮换周期与模式，搭配固定半透明遮罩与毛玻璃容器确保跨设备清晰可读（更换步骤与图片建议尺寸见 [docs/features/wallpaper.md](docs/features/wallpaper.md)）。
- **独立个人资料文件**（`src/data/kyler-resume.tsx`）：集中管理个人简介、学历、项目与兴趣；若要复用本分支，只需替换该资料文件与 `public/` 图片。

## 本地开发与构建

```sh
npm install
npm run dev
npm run lint
npm run build
```

## 致谢

本项目衍生自 Dillion Verma 制作的 [magicuidesign/portfolio](https://github.com/magicuidesign/portfolio)，沿用原项目 [LICENSE](LICENSE)（MIT）。
