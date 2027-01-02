# 供 AI 读取的研究资料

四篇研究导读中，三篇已核实原刊 DOI，另一篇依据作者校样整理。原刊与补充简报分开列示，待核验记录不提供正式引文。

可用一次 GET 请求取得一种语言的完整资料，也可按论文或主题编号取数。网站提供静态文件，自由文本检索由浏览器或本地工具完成。

- [资料索引](https://weiyang-shao.github.io/api/ai/v1/zh/index.json)
- [完整资料](https://weiyang-shao.github.io/api/ai/v1/zh/collection.json)
- [仅含已核实 DOI 的论文](https://weiyang-shao.github.io/api/ai/v1/zh/verified.json)
- [按 DOI 查编号](https://weiyang-shao.github.io/api/ai/v1/zh/by-doi.json)
- [学者资料](https://weiyang-shao.github.io/api/ai/v1/zh/profile.json)
- [研究主题](https://weiyang-shao.github.io/api/ai/v1/zh/topics.json)
- [研究简报](https://weiyang-shao.github.io/api/ai/v1/zh/briefs.json)
- [结果与出处](https://weiyang-shao.github.io/api/ai/v1/zh/evidence.json)
- [原刊引文](https://weiyang-shao.github.io/api/ai/v1/zh/citations.json)
- [文献来源](https://weiyang-shao.github.io/api/ai/v1/zh/sources.json)
- [学术平台](https://weiyang-shao.github.io/api/ai/v1/zh/channels.json)
- [接口规范](https://weiyang-shao.github.io/api/ai/v1/zh/openapi.json)

## 论文与引文

### 基于数字孪生模型的船舶发动机退化智能自适应

Intelligent self-adaption of marine engine degradation based on a digital-twin model

[论文数据](https://weiyang-shao.github.io/api/ai/v1/zh/papers/adaptive-twin.json) · [来源](https://weiyang-shao.github.io/api/ai/v1/zh/sources/adaptive-twin.json) · [原刊引文](https://weiyang-shao.github.io/api/ai/v1/zh/citations/adaptive-twin.json)

- [模型更新](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/adaptive-twin-1.json) · 表 5、第 4.3 节、第 5 节第 3 点
- [输出偏差重构](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/adaptive-twin-2.json) · 第 4.4 节、第 5 节第 3 点

### 融合物理信息的混合数字孪生与船舶推进系统多源退化解耦

Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems

[论文数据](https://weiyang-shao.github.io/api/ai/v1/zh/papers/stride.json) · [来源](https://weiyang-shao.github.io/api/ai/v1/zh/sources/stride.json) · [原刊引文](https://weiyang-shao.github.io/api/ai/v1/zh/citations/stride.json)

- [参数估计](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-1.json) · 第 5.4 节、表 A.5
- [传感器可用性](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-2.json) · 第 5.5 节、表 A.6
- [计算耗时](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-3.json) · 第 4.2、4.4 节及表 3

### 面向数字孪生的二冲程船用发动机缸内涡流与现象学燃烧建模

Phenomenological combustion modeling with swirl effects of a two-stroke marine engine for digital twins

[论文数据](https://weiyang-shao.github.io/api/ai/v1/zh/papers/swirl.json) · [来源](https://weiyang-shao.github.io/api/ai/v1/zh/sources/swirl.json) · [原刊引文](https://weiyang-shao.github.io/api/ai/v1/zh/citations/swirl.json)

- [喷雾碰壁](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/swirl-1.json) · 表 4
- [仿真耗时](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/swirl-2.json) · 结论第 3 点

### 船用柴油与甲醇双直喷发动机实时现象学燃烧模型的参数解耦标定

Decoupling parameter calibration for real-time phenomenological combustion modeling of marine engines with dual direct injection of diesel and methanol

[论文数据](https://weiyang-shao.github.io/api/ai/v1/zh/papers/dual-injection.json) · [来源](https://weiyang-shao.github.io/api/ai/v1/zh/sources/dual-injection.json)

书目信息来自作者校样，DOI 注册状态待核验。正式引用前请核对期刊记录。

- [标定精度](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/dual-injection-1.json) · 作者校样第 5 节
- [实时测试](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/dual-injection-2.json) · 作者校样第 5 节及图 10

## 如何使用研究结果

finding 为原创概述，scope 说明对照方法、工况和适用范围。source_location 标明原文章节、表格或图号。source_url 指向导读中的相应位置，publisher_url 指向原刊。

DOI 为空表示注册尚未核实。柴油与甲醇研究保留校样核验标记。IJER 首次在线发表于 2025 年，正式引文采用 2026 年 3 月卷期。

[English](https://weiyang-shao.github.io/api/ai/v1/en/guide.md) · [中文](https://weiyang-shao.github.io/api/ai/v1/zh/guide.md)

## 方法专题与证据

- [数字孪生的参数可辨识性与多解问题](https://weiyang-shao.github.io/guides/parameter-identifiability.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/parameter-identifiability.json) · 2026 年研究说明如何区分两类相互影响的退化来源。用五项输出偏差反推三个执行器参数的实例见 2025 年研究。
- [数字孪生中的传感器选择与参数估计](https://weiyang-shao.github.io/guides/sensor-sensitivity.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/sensor-sensitivity.json) · 这项试验支持讨论缺少某一测量信号会怎样改变特定参数的估计误差。对照结果见第 5.5 节和表 A.6。
- [数字孪生模型更新中的多目标优化](https://weiyang-shao.github.io/guides/model-updating.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/model-updating.json) · 该研究给出了利用多目标优化更新数字孪生模型的实例，并分别核验了参数估计与输出重构的精度。
- [如何验证简化物理模型对关键事件时刻的预测？](https://weiyang-shao.github.io/guides/event-time-validation.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/event-time-validation.json)

- [一次读取全部方法专题](https://weiyang-shao.github.io/api/ai/v1/zh/guides.json)

按方法查找时，在目录中匹配 search_terms，打开 api_url，通过 support 核对每项结论的 DOI 和原文位置，并阅读 limitations。浏览器工具 get_method_guide 接受中英文 query。静态 GET 文件不处理检索参数。

## 研究问题

- [船用发动机功率下降，能说明什么？](https://weiyang-shao.github.io/research/marine-engines.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/research/marine-engines.json)
- [数字孪生用于决策之前，应该先验证什么？](https://weiyang-shao.github.io/research/digital-twins.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/research/digital-twins.json)
- [故障诊断中的类型识别，与退化量估计有什么区别？](https://weiyang-shao.github.io/research/fault-diagnosis-and-degradation.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/research/fault-diagnosis-and-degradation.json)
- [数字孪生能为设备全生命周期优化提供什么？](https://weiyang-shao.github.io/research/lifecycle-optimization.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/research/lifecycle-optimization.json)

- [四个研究问题的合集](https://weiyang-shao.github.io/api/ai/v1/zh/research.json)

## 按关键词查证据

[中英文研究术语](https://weiyang-shao.github.io/api/ai/v1/zh/keywords.json)

这些中英文术语用于查找本站研究。研究方法关联原刊证据。概念对照和潜在应用只链接到相关解读，不能用作已经验证的结果。

浏览器工具 get_research_keywords 的 query 可以填写中文或英文术语。读取静态接口时，先获取 keywords.json，再在本地匹配 term、translation 或 aliases。
