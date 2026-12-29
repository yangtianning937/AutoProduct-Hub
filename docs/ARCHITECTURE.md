# 系统架构、数据模型与业务流程

## 系统边界

Vue 3 负责页面，TypeScript 定义字段，Pinia 管理当前工作区。Vue Router 使用井号路由，例如 `/#/comparison`。浏览器把井号后的内容交给前端处理，所以刷新时静态服务器仅需提供入口页。Vite 使用相对资源路径，支持 GitHub Pages 的项目子目录。Python 只在构建和本地测试时运行。

```mermaid
flowchart LR
  D[公开车型 JSON 和来源索引] --> P[Python 离线校验]
  I[本地示意图] --> P
  P --> B[类型检查和 Vite 构建]
  V[Vue 页面和业务规则] --> B
  B --> S[静态 dist 目录]
  S --> R[浏览器和 Vue Router]
  R --> M[市场分析只读样本]
  R --> H[Pinia 工作区]
  H <--> L[浏览器 localStorage]
  H --> C[CSV 下载]
  H --> UI[看板 / 车型 / 对比 / 资料 / 反馈 / 需求]
  UI --> H
```

1. `src/main.ts` 注册 Pinia 及七条路由。反馈与需求共用 `WorkList.vue`，由路由传入 kind。`App.vue` 提供菜单、布局、语言、通知与弹窗容器。
2. `src/data/demo.ts` 首次加载时复制车辆样本，生成英文资料草稿、虚构反馈和需求。`src/store.ts` 尝试载入浏览器保存的版本。市场页直接使用打包的参考 JSON。
3. `src/domain.ts` 集中处理对比、优先级、状态及 CSV 转义。弹窗复制现有表单值，提交后更新工作区。Pinia 监听数据变化，按 `auto-product-hub:v1` 键保存 `{db, zh}`。切换路由关闭弹窗。
4. `scripts/validate.py` 检查正数、配置类型、版本唯一性、图片路径及链接格式。它无法判断网页是否仍在线或内容是否正确，引用变更需人工核查。
5. 访问来源链接会打开外部网页。应用没有自建 HTTP 接口、服务端数据库、第三方统计脚本或在线推理请求。字体、图标和示意图随静态包部署。

## 数据模型

下图中的实体是 JSON 结构，关系由版本编号和工单编号建立。浏览器没有实际 SQL 表。

```mermaid
erDiagram
  SOURCE_GROUP o|--o{ VEHICLE : family
  VEHICLE ||--o{ REVISION : car
  VEHICLE ||--o{ FEEDBACK : car
  VEHICLE ||--o{ REQUIREMENT : car
  FEEDBACK o|--o| REQUIREMENT : origin
  VEHICLE {
    string id PK
    string brand
    string model
    string trim
    string family FK
    number price
    number range
    boolean local
  }
  SOURCE_GROUP {
    string family PK
    string pricingUrl
    string specificationUrl
  }
  REVISION {
    string car FK
    int version
    string title
    string copy
    string points
    string date
  }
  FEEDBACK {
    string id PK
    string car FK
    string category
    string priority
    int stage
  }
  REQUIREMENT {
    string id PK
    string car FK
    string origin FK
    string priority
    int stage
  }
```

| 对象 | 关键字段、单位和约束 |
| --- | --- |
| Vehicle | id 唯一。brand、model、trim 组合唯一。family 取 mg、byd、ora，本地新增为空。local 标记未经核验的本地修改。 |
| 动力与尺寸 | type 为 BEV、PHEV、HEV，drive 为 FWD、RWD、AWD。price 为未含上路费的 AUD，range 为 km，power 为 kW，battery 为 kWh，length、width、height 为 mm，screen 为英寸。 |
| 配置 | panorama 为 360° 环视，blind 为盲区监测，aeb 为自动紧急制动，carplay 为 Apple CarPlay，acc 为自适应巡航。布尔值区分标配和非标配。 |
| SourceGroup | `sources.json` 以 family 为键，值按价格和规格顺序保存两个 HTTPS 链接。具体字段取舍见 SOURCES.md。 |
| Revision | 组合键为 car 与 version。title、copy、points 保存英文资料和逐行卖点，date 为 Demo 或 UTC 时间。最新修订插入最前，旧记录保留。 |
| Work | feedback 和 requirements 均含 id、car、title、可选内置中文标题 zh、notes、category、role、priority、stage、history。stage 为本流程中的序号，history 按时间追加状态标签。 |
| 追踪关系 | requirement.origin 可空，非空时指向反馈 id。通过界面转换时每条反馈最多关联一条需求。关联后锁定两边的版本。需求完成不会自动关闭反馈，便于另行确认。 |

## 业务流程

```mermaid
flowchart TD
  A[核对澳洲价格及规格] --> B[选取 2 至 4 个版本]
  B --> C[核对配置差异及预算]
  C --> D[撰写英文资料]
  D --> E[按版本追加并导出 CSV]
  F[登记演示反馈] --> G[分类和指定责任角色]
  G --> H{需要产品更改}
  H -->|否| J[记录处理说明并复核]
  H -->|是| K[保存反馈并起草关联需求]
  K --> L[填写优先级和验收标准]
  L --> M[排期和开发]
  M --> N{验收通过}
  N -->|否| M
  N -->|是| O[完成需求]
  O --> J
  J --> Q[手动解决反馈]
  O --> D
```

```mermaid
stateDiagram-v2
  state 反馈 {
    [*] --> 新反馈
    新反馈 --> 处理中
    处理中 --> 新反馈
    处理中 --> 已解决
    已解决 --> 处理中
  }
  state 需求 {
    [*] --> 待排期
    待排期 --> 开发中
    开发中 --> 待排期
    开发中 --> 验收中
    验收中 --> 开发中
    验收中 --> 已完成
    已完成 --> 验收中
  }
```

状态只允许沿相邻步骤前进或退回。原状态下仅修改说明也能保存，不生成虚假流转。两个流程独立，不会把客户确认和技术验收混为一项。

## 已知限制

本地存储按来源隔离。开发地址、预览端口和 Pages 地址各有独立数据。无痕模式、清空网站数据或更换设备可能丢失修改。多个标签页同时修改时以最后写入为准。存储不加密，请勿输入真实客户信息。没有账号鉴权、多人审计、恢复备份或可回写的导入接口。需要协作时应先设计服务端权限与版本冲突处理。
