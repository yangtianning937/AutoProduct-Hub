# 澳洲车型数据核对表

本项目选取澳洲公开报道中的 2023 年历史价格作为案例。各来源的发布日期不同，表格不表示同一天的可成交价格。所有标价为澳元，未含上路费（ORC），不含州别注册费、保险、经销商折让或补贴测算。WLTP 为标准化工况的标称续航，不代表道路实测。车身尺寸顺序均为长、宽、高。

| 版本 | AUD | WLTP km | 电机 kW | 电池 kWh | 车身 mm | 资料 |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| MG4 Excite 51 | 38,990 | 350 | 125 | 51 | 4287 × 1836 × 1504 | M1/M2 |
| MG4 Excite 64 | 44,990 | 450 | 150 | 64 | 4287 × 1836 × 1504 | M1/M2 |
| MG4 Essence 64 | 47,990 | 435 | 150 | 64 | 4287 × 1836 × 1516 | M1/M2 |
| MG4 Essence 77 | 55,990 | 530 | 180 | 77 | 4287 × 1836 × 1516 | M1/M2 |
| BYD Dolphin Dynamic | 38,890 | 340 | 70 | 44.9 | 4290 × 1770 × 1570 | B1/B2 |
| BYD Dolphin Premium | 44,890 | 427 | 150 | 60.48 | 4290 × 1770 × 1570 | B1/B2 |
| GWM Ora Standard Range | 39,990 | 310 | 126 | 48 | 4235 × 1825 × 1603 | G1/G2 |
| GWM Ora Extended Range | 45,990 | 420 | 126 | 63 | 4235 × 1825 × 1603 | G1/G2 |

## 字段取舍和原文

- [M1 · CarExpert，MG4 2023 年澳洲价格及配置](https://www.carexpert.com.au/car-news/2023-mg-4-price-and-specs-electric-hatch-priced-from-44990)。使用更新后的价格表、动力、WLTP、标配与 Essence 增配。原文 URL 中的 44990 是早期标题的一部分。Excite 未列为标配的环视、盲区监测归入 Essence。电池使用产品版本标称容量。
- [M2 · CarsGuide，2023 MG4 分版本尺寸](https://www.carsguide.com.au/mg/mg4/car-dimensions/2023)。选用车身宽度 1836，避开含后视镜的 2060。Excite 与 Essence 高度不同。另可参阅 [MG4 规格表的 Dimensions 分栏](https://resource.digitaldealer.com.au/pdf/387461024667e82c00a2fe043943883.pdf#page=8)。
- [B1 · Chasing Cars，澳洲 Dolphin 与 MG4 版本对照](https://www.chasingcars.com.au/news/new-car-prices/byd-dolphin-vs-mg4-spec-battle/)。采用 2023 年两个版本价格、驱动、WLTP 与功能差异。
- [B2 · CarExpert，Dolphin 参数及规格](https://www.carexpert.com.au/car-news/2024-byd-dolphin-price-and-specs)。用来交叉核对尺寸、动力、电池小数位及配置。该报道包含后续降价，未将其价格写入 2023 年样本。宽度为后视镜折叠口径，仅记录 CarPlay 支持情况。
- [G1 · CarExpert，澳洲 Ora 2023 年调价](https://www.carexpert.com.au/car-news/electric-car-war-heats-up-as-gwm-slashes-ora-prices)。取按版本列出的调整后上路费前价格，排除各州落地价。
- [G2 · GWM Ora 澳版产品手册，规格及安全配置](https://web-assets.cdn.dealersolutions.com.au/modular.multisite.dealer.solutions/wp-content/uploads/2023/02/20145623/GWM-ORA-Brochure-AU-Web-1.pdf#page=19)。采用手册的尺寸、功率、电池及 WLTP 310/420。早期 [CarExpert 试驾文章](https://www.carexpert.com.au/car-reviews/2023-gwm-ora-review) 对标准版分别提到 310 与 320，按手册取 310。仅使用普通标准版及长续航版，未将 Ultra、GT 的功能混入。

## 复核方法

1. 用品牌、车型、版本确认同一澳洲市场版本。记录报价周期、是否含上路费，以及续航测试标准。
2. 在 `src/data/vehicles.json` 逐项核对。`src/data/sources.json` 提供应用内原文入口。更新时保留版本 ID，未确认配置不可直接填为 false。仅对明确可判定的字段扩充公共样本。
3. 执行 `npm run check:data`，再按 [TESTING.md](TESTING.md) 复跑。已有浏览器工作区保留先前数据，需要在不再保留本地修改时重置后才能载入更新的种子。
4. 六个应用内来源链接已在本次开发中检查返回成功。后续网站可能改版，Python 的离线检查不替代回访和字段审阅。

## 可复算的面试案例

在 40,000 澳元上路费前预算内，入选三款。MG4 Excite 51 比 Dolphin Dynamic 贵 100 澳元、多 10 km 标称续航，后者标配 360° 环视和盲区监测。Ora Standard Range 比 Dolphin Dynamic 贵 1,100 澳元，标称续航少 30 km，电机功率高 56 kW。

如果任务是写城市停车场景简报，我会优先展示环视覆盖及适用版本，并把 10 km 工况差异放在参数栏。若面向长距离通勤者，我会先核实日常路线和充电条件。这是基于配置的内容策略假设，尚未做用户验证，不能推导销量或客户偏好。

## 素材范围

英文简报为项目内自行组织的产品文案。图片是 [AI 生成示意图](IMAGES.md)，同车系复用一张，外观、轮毂和内饰不可作为版本证据。演示反馈、优先级、责任角色和完成率全部为虚构实例。
