# 维护说明

GitHub Profile README 与 GitHub Pages 个人主页共用此仓库：

- `README.md`：GitHub Profile 主页（`https://github.com/maxma615`），采用极简清爽布局，展示个人定位、徽章、技术栈、核心开源项目与活动曲线。
- `index.html`、`styles.css`、`main.js`、`data.js`：极简双栏式个人主页（`https://maxma615.github.io/maxma615/`），纯静态零构建，支持中/英文切换和浅/深色自适应。

## 日常更新

1. 更新个人信息、项目、技术栈或经历时，编辑 `data.js` 并同步更新 `README.md`。
2. 本地验证与预览：

```bash
npm test
python3 -m http.server 4173
```

3. 推送到 `main` 后，`.github/workflows/deploy-pages.yml` 会自动运行 `npm test` 并发布至 GitHub Pages。
