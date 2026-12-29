# AutoProduct-Hub 汽车产品管理系统

[在线演示](https://yangtianning937.github.io/AutoProduct-Hub/) · [English](README.md) · [产品需求与验收](docs/PRD.md) · [架构、模型与流程](docs/ARCHITECTURE.md) · [产品数据来源](docs/SOURCES.md) · [测试](docs/TESTING.md) · [部署](docs/DEPLOYMENT.md)

**AutoProduct-Hub 是一套面向澳大利亚电动车市场的中英文产品管理工具。** 海外产品助理可以在这里核对不同版本的标配，整理英文卖点，并把模拟用户反馈转成有验收标准的产品需求。

[直接对比三款车](https://yangtianning937.github.io/AutoProduct-Hub/#/comparison?ids=AU01,AU02,AU03) · [查看市场分析](https://yangtianning937.github.io/AutoProduct-Hub/#/market) · [阅读英文产品简报](https://yangtianning937.github.io/AutoProduct-Hub/#/documents)

[![打开在线工作看板](docs/screenshots/dashboard.png)](https://yangtianning937.github.io/AutoProduct-Hub/#/)

## 为什么要把车型细分到版本？

以澳洲 MG4 为例，Excite 64 和 Essence 64 都标称配备 64 kWh 电池，但续航和标配不同。如果只按车系整理资料，就可能把高配版的功能写进入门版简报。这个项目把每份英文资料、反馈和需求都关联到具体版本。

| 产品工作 | 项目中的处理方式 |
| --- | --- |
| 核对资料冲突 | Ora 标准版的早期报道同时出现 310 和 320 公里。项目采用澳洲手册的 310 公里，并在[来源核对表](docs/SOURCES.md)中写明理由。 |
| 比较调价方案 | 在车型管理里修改价格后，可直接查看对比结果。市场分析始终保留原始的 8 个版本，便于复核。 |
| 追踪修改过程 | 英文简报保留历次修订，关联需求可查到原反馈编号和状态变化。 |

**数据范围** · 本项目为独立个人作品，采用澳洲公开规格和 2023 年历史标价，价格不含上路费用。反馈、需求和进度统计均为演示数据。项目与车企无官方关联，未使用企业内部资料。

## 两个产品工作案例

### 1. 预算 4 万澳元，城市用车简报应该突出什么？

在[历史样本](docs/SOURCES.md)中，有三个版本符合上路费前 4 万澳元的预算。WLTP 续航指统一测试工况下的标称里程。

| 澳洲版本 | 澳元标价 | WLTP 续航 | 360° 环视 | 盲区监测 |
| --- | ---: | ---: | --- | --- |
| BYD Dolphin Dynamic | 38,890 | 340 公里 | 标配 | 标配 |
| MG4 Excite 51 | 38,990 | 350 公里 | 非标配 | 非标配 |
| GWM Ora Standard Range | 39,990 | 310 公里 | 标配 | 标配 |

MG4 比 Dolphin 贵 100 澳元，标称续航多 10 公里。如果简报针对狭窄车位泊车，我会把 Dolphin 的标配环视写在首段，将续航差异放进参数表。这个写法是否符合车主偏好，还需要用户验证。

> **英文卖点示例**<br>
> Parking in a tight spot? The Dolphin Dynamic’s standard 360° camera gives you a view around the car as you manoeuvre.

打开[配置对比](https://yangtianning937.github.io/AutoProduct-Hub/#/comparison?ids=AU01,AU02,AU03)，勾选“只看差异”。再到[产品资料](https://yangtianning937.github.io/AutoProduct-Hub/#/documents)保存新版文案，导出包含历史版本的 CSV。

### 2. 如何把一句充电反馈变成可验收的需求？

打开[用户反馈](https://yangtianning937.github.io/AutoProduct-Hub/#/feedback)，搜索 **FB-102**。在这条模拟反馈中，车主插枪后无法判断车辆已经开始充电，还是在等预约时间。选择“保存并转为需求”，就能起草关联条目。

| 字段 | 新需求示例 |
| --- | --- |
| 用户需要 | 确认车辆处于充电中、已预约还是已停止状态。 |
| 改进方案 | 三种状态各用不同的图标和简短文字说明，支持中英文。 |
| 验收标准 | 在中英文界面依次模拟三种状态。即使将画面切换为灰度，也能准确辨认当前状态。 |

在[产品需求](https://yangtianning937.github.io/AutoProduct-Hub/#/requirements)里逐步推进该条目，回到[工作看板](https://yangtianning937.github.io/AutoProduct-Hub/#/)查看统计变化。系统演示的是需求跟踪过程，未连接真实车辆。

![三款入门电动车的版本对比](docs/screenshots/comparison.png)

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
