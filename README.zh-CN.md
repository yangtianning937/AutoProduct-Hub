# AutoProduct-Hub 汽车产品管理系统

[在线演示](https://yangtianning937.github.io/AutoProduct-Hub/) · [English](README.md) · [产品需求与验收](docs/PRD.md) · [架构、模型与流程](docs/ARCHITECTURE.md) · [产品数据来源](docs/SOURCES.md) · [测试](docs/TESTING.md) · [部署](docs/DEPLOYMENT.md)

这是为海外汽车产品助理岗位制作的个人作品。我用澳洲公开车型资料，演示从版本核对、竞品比较、英文资料维护到反馈整理和需求跟踪的工作流程。

项目与 GWM、MG、BYD 及其他车企均无官方关联。车型样本覆盖 3 个车系、8 个版本，使用澳洲 2023 年历史标价，币种为澳元，未含上路费用。反馈、需求、责任角色和完成率均为演示数据。没有使用企业内部资料，也没有把演示结果当作业务成果。

![真实运行截图，英文看板](docs/screenshots/dashboard.png)

## 面试时可以这样演示

1. 在市场分析中选择 40,000 澳元预算，以 Dolphin Dynamic 为基准。按续航排序后，MG4 Excite 51 比它贵 100 澳元，标称续航多 10 公里。
2. 打开车型对比，勾选只看差异。Dolphin Dynamic 的 360° 环视和盲区监测可以放进城市泊车场景的英文卖点。说明这是待验证的内容建议，不能直接代表消费者选择。
3. 打开产品资料，给同一版本增加英文简报，查看新旧版本并下载 CSV。
4. 新增一条模拟反馈，保存后重新打开，选择保存并转为需求。补充优先级与验收标准，逐步推进到已完成，再返回看板核对统计。

## 七个功能页面

| 页面 | 可以实际操作的内容 |
| --- | --- |
| [工作看板](docs/screenshots/dashboard.png) | 查看车型、反馈、完成率、需求分布和优先队列，按状态跳转并导出汇总 |
| [车型管理](docs/screenshots/vehicles.png) | 搜索、筛选、新增和编辑品牌、版本、动力、价格、续航、车身及配置，查看原文 |
| [配置对比](docs/screenshots/comparison.png) | 选择 2–4 个版本，对照参数、功能、安全、智能座舱和驾驶辅助，隐藏相同项 |
| [产品资料](docs/screenshots/documents.png) | 维护英文简介和卖点，保留修订记录，按当前筛选导出 CSV |
| [用户反馈](docs/screenshots/feedback.png) | 记录模拟场景、分类、责任角色、优先级及处理状态，关联需求 |
| [产品需求](docs/screenshots/requirements.png) | 按 P0、P1、P2 排序，跟踪阶段、历史与退回处理 |
| [市场分析](docs/screenshots/market.png) | 选择基准和预算，对比标价、标称续航及每公里标称续航对应的购车价格 |

[中文手机看板](docs/screenshots/dashboard-zh-mobile.png) · [中文手机对比](docs/screenshots/comparison-zh-mobile.png)

## 本地启动

需要 Node.js 22.12 以上、npm 和 Python 3.9 以上。使用 nvm 时，可在项目目录执行 `nvm install` 读取 .nvmrc 中的版本。

```bash
npm ci
npm run dev
```

打开终端打印的网址。右上角地球按钮切换中英文，英文产品稿和自行输入的内容保留原文。设置中的重置演示数据会清除本浏览器里的编辑。

## 测试与构建

```bash
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run preview
```

本机已通过 11 项 Vitest 单元测试、6 项 Chromium 浏览器测试。构建时 Python 校验数据，TypeScript 检查类型，Vite 输出静态网页。浏览器测试使用真实生产包模拟 Pages 子路径。复现步骤见[测试记录](docs/TESTING.md)。

## 文件结构与限制

- `src/main.ts` 注册 Vue 3、Pinia 和 Vue Router。`src/App.vue` 负责应用外框、语言和弹窗。
- `src/views` 存放页面，反馈与需求共用列表。`src/components` 存放车型、资料、工单等编辑表单。
- `src/data` 分开保存车型、来源和演示脚本。`src/domain.ts` 负责比较、排序、流转和导出。`src/store.ts` 管理浏览器本地存储。
- `scripts` 包含 Python 数据检查和测试用静态服务器。`tests` 包含自动化用例。`docs` 包含完整产品说明、架构图及运行截图。
- 无常驻后端或付费接口。修改仅保存在本浏览器，不能多人同步。历史市场分析始终使用原始样本。不要输入个人或真实客户资料。
- 车型图片是 [AI 示意图](docs/IMAGES.md)，不用于证明具体外观和配置。界面截图来自实际运行页面。字体和图标等许可见[第三方声明](public/THIRD_PARTY_NOTICES.txt)。

网站从 `gh-pages` 分支发布。更新步骤见[部署说明](docs/DEPLOYMENT.md)。
