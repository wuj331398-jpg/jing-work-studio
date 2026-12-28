# jing-work.studio — 个人数字花园（Quartz v5）

基于 **Quartz v5** 搭建的个人数字花园，排版与配色融合了 **Gwern.net** 的经典刊本秩序与 **jzhao.xyz** 的温暖纸墨质感。

## 目录说明

- `content/`：所有公开笔记（可直接用 Obsidian 打开此文件夹写作）
- `quartz.config.yaml`：站点标题、域名（`jing-work.studio`）、中文字体、配色与插件配置
- `quartz/styles/custom.scss`：Gwern.net × jzhao.xyz 定制排版样式
- `.github/workflows/deploy.yml`：推送 `main` 分支后自动构建并部署到 GitHub Pages

## 日常维护流程

```powershell
# 1. 本地实时预览（打开 http://localhost:8080，保存 Markdown 自动刷新）
npx quartz build --serve --watch

# 2. 写完笔记后推送至 GitHub，约 1 分钟自动更新 https://jing-work.studio
git add .
git commit -m "新增或更新笔记"
git push
```

## 首次切换 GitHub Pages 提醒

在 GitHub 仓库进入 **Settings → Pages**：
1. 将 **Build and deployment → Source** 设为 **GitHub Actions**
2. 确认 **Custom domain** 填写 `jing-work.studio` 并勾选 **Enforce HTTPS**
