# GitHub Pages 部署

[公开仓库](https://github.com/yangtianning937/AutoProduct-Hub) · [在线演示](https://yangtianning937.github.io/AutoProduct-Hub/)

源码在 main。GitHub Pages 从 gh-pages 的根目录发布，内容来自 dist。Vite 使用相对资源路径，Vue Router 使用井号路由。推送 main 不会自动更新正式站点。

## 更新网站

先在 main 完成并推送源码修改，确认当前工作区干净、origin 指向预期仓库，且本地 Git 作者邮箱可公开。在项目根目录执行以下检查。

```bash
npm ci
npx playwright install chromium
npm test
npm run build
npm run test:e2e
```

[浏览器测试](TESTING.md) 使用生产包模拟 Pages 子路径。也可以执行 `python3 scripts/preview.py`，打开 http://127.0.0.1:5191/AutoProduct-Hub/ 核对页面。手动预览占用端口时请先关闭再跑测试。

仅在检查通过且确认要更新正式站点后执行以下命令。

```bash
python3 scripts/publish.py
```

[发布脚本](../scripts/publish.py) 检查 main 与远端一致，在临时目录中复制 dist 并添加 .nojekyll，再沿用远端 gh-pages 的历史提交新版本。它不强制推送，也不会切换本地分支。请勿在 dist 中放入任何私人文件。

## Pages 设置与验证

1. 仓库 Settings → Pages → Build and deployment 选择 Deploy from a branch，选择 gh-pages 和 / (root)。
2. 等待 Pages 构建成功，打开正式网址并刷新 `#/comparison`。检查车型图、切换语言和下载 CSV。
3. 如果页面空白，核对 assets 和 images 路径。若要回滚，在 main 上恢复已验证的源码，重新构建、测试和发布。浏览器本地数据不会随部署迁移。

[自定义 Actions 工作流模板](pages-workflow.example.yml) 仅供以后切换部署方式时参考，当前未启用。参考 [GitHub Pages 发布来源说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。
