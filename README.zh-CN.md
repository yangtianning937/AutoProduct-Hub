# AutoProduct-Hub 汽车产品管理系统

**[在线演示](https://yangtianning937.github.io/AutoProduct-Hub/#/)** · **[一页英文竞品简报（PDF）](docs/AU-EV-Brief.pdf)** · [English](README.md)

我用澳大利亚市场的 8 个电动车版本做了这套中英文工具，用来核对配置、撰写英文产品简报，并把模拟用户反馈整理成有验收标准的需求。

**无需登录。** 可以直接[对比三款入门电动车](https://yangtianning937.github.io/AutoProduct-Hub/?case=city#/comparison?ids=AU02,AU01,AU03)，或[查看两个 MG4 版本的差异](https://yangtianning937.github.io/AutoProduct-Hub/?case=mg4#/comparison?ids=AU04,AU05)。修改只保存在当前浏览器。

[![打开在线工作看板](docs/screenshots/dashboard.png)](https://yangtianning937.github.io/AutoProduct-Hub/#/)

## 如果主打城市泊车，应该介绍哪款车？

[2023 年澳洲样本](docs/SOURCES.md)中有三个版本的标价低于 4 万澳元。价格未含上路费用，WLTP 续航是统一测试工况下的标称里程。

| 版本 | 澳元标价 | 标称续航 |
| --- | ---: | ---: |
| BYD Dolphin Dynamic | 38,890 | 340 公里 |
| MG4 Excite 51 | 38,990 | 350 公里 |
| GWM Ora Standard Range | 39,990 | 310 公里 |

**这份简报我会选 Dolphin Dynamic。** 它的标价最低，标配 360° 环视和盲区监测。Ora 也标配这两项功能，电机功率多 56 kW，价格高 1,100 澳元。MG4 的标称续航比 Dolphin 多 10 公里，但这两项功能都不是该版本的标配。

> Parking in a tight spot? The Dolphin Dynamic’s standard 360° camera gives you a view around the car as you manoeuvre.

这段英文卖点还需要用户验证。[英文简报](docs/AU-EV-Brief.pdf)里写了我会怎样测试它。也可以在[市场分析](https://yangtianning937.github.io/AutoProduct-Hub/#/market)里切换预算，或在[产品资料](https://yangtianning937.github.io/AutoProduct-Hub/#/documents)里保存新版文案并导出修订记录。

## 收到充电状态不清楚的反馈，怎么处理？

在[用户反馈](https://yangtianning937.github.io/AutoProduct-Hub/#/feedback)里搜索 **FB-102**。这位模拟车主插枪后，分不清车辆已经在充电，还是在等待预约时间。

1. **先查重。** 在[产品需求](https://yangtianning937.github.io/AutoProduct-Hub/#/requirements)里搜索 **RQ-101**，已有需求覆盖充电状态提示。演示库里的这两条记录尚未关联。
2. **明确验收标准。** 分别检查充电中、已预约和已停止三种状态。切换到灰度画面后，在中英文界面中仍应能通过图标和文字区分三种状态。
3. **查看已关联的例子。** 打开 **FB-109**，点击 **RQ-102**，查看责任角色、验收标准和状态历史。

这是独立个人作品，车型规格来自公开资料，反馈与流程数据均为模拟数据。项目与车企无官方关联，未连接真实车辆。

## 我怎样核对产品资料

- [MG4 Excite 64 与 Essence 64](https://yangtianning937.github.io/AutoProduct-Hub/?case=mg4#/comparison?ids=AU04,AU05) 的标称电池容量都是 64 kWh，标称续航却相差 15 公里。因此，每份简报都对应具体版本。
- 一篇 Ora 试驾报道同时出现了 310 和 320 公里两个数字。我采用澳洲产品手册的 310 公里，并在[来源核对表](docs/SOURCES.md)中记录取舍依据。

## 项目资料

[产品需求与验收](docs/PRD.md) · [架构与数据模型](docs/ARCHITECTURE.md) · [测试记录](docs/TESTING.md) · [部署说明](docs/DEPLOYMENT.md)

<details>
<summary>展开查看七个功能页面和手机截图</summary>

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

[![Comparison](docs/screenshots/comparison.png)](https://yangtianning937.github.io/AutoProduct-Hub/#/comparison)

</details>

<details>
<summary>本地启动、测试与技术实现</summary>

### 本地启动

需要 Node.js 22.12 以上、npm 和 Python 3.9 以上。使用 nvm 时，可在项目目录执行 `nvm install` 读取 .nvmrc 中的版本。

```bash
npm ci
npm run dev
```

打开终端打印的网址。右上角地球按钮切换中英文，英文产品稿和自行输入的内容保留原文。设置中的重置演示数据会清除本浏览器里的编辑。

### 测试与构建

```bash
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run preview
```

本机已通过 11 项 Vitest 单元测试、6 项 Chromium 浏览器测试。构建时 Python 校验数据，TypeScript 检查类型，Vite 输出静态网页。浏览器测试使用真实生产包模拟 Pages 子路径。复现步骤见[测试记录](docs/TESTING.md)。

### 文件结构与限制

- `src/main.ts` 注册 Vue 3、Pinia 和 Vue Router。`src/App.vue` 负责应用外框、语言和弹窗。
- `src/views` 存放页面，反馈与需求共用列表。`src/components` 存放车型、资料、工单等编辑表单。
- `src/data` 分开保存车型、来源和演示脚本。`src/domain.ts` 负责比较、排序、流转和导出。`src/store.ts` 管理浏览器本地存储。
- `scripts` 包含 Python 数据检查和测试用静态服务器。`tests` 包含自动化用例。`docs` 包含完整产品说明、架构图及运行截图。
- 无常驻后端或付费接口。修改仅保存在本浏览器，不能多人同步。历史市场分析始终使用原始样本。不要输入个人或真实客户资料。
- 车型图片是 [AI 示意图](docs/IMAGES.md)，不用于证明具体外观和配置。界面截图来自实际运行页面。字体和图标等许可见[第三方声明](public/THIRD_PARTY_NOTICES.txt)。

网站从 `gh-pages` 分支发布。更新步骤见[部署说明](docs/DEPLOYMENT.md)。

</details>
