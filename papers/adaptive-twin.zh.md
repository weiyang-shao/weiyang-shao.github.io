# 基于数字孪生模型的船舶发动机退化智能自适应

原刊题名  
Intelligent self-adaption of marine engine degradation based on a digital-twin model

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang

Energy Conversion and Management · 2025 · 341 · 119995

DOI [10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995)

## 数字孪生如何区分燃油喷射与配气正时的变化？

跟踪船用柴油机的运行状态时，仅从功率下降很难判断哪个参数发生了偏移。研究以标定后的四冲程柴油机热力学模型为基础，将响应面模型与径向基函数网络结合，建立健康状态下的代理模型。搜索变量包括喷油正时、循环喷油量和进气阀开启时刻。研究在高保真发动机模型中施加偏移，检验数字孪生重构这些偏移的能力。不同参数变化可能引起相似的输出。研究利用代理模型降低重复计算成本，将五项输出偏差分别作为优化目标，通过 NSGA-III 搜索参数组合。

在 21 个模拟退化工况中，数字孪生与 NSGA-III 结合，执行器偏移量的预测误差低于 4%，输出偏差的预测误差低于 0.9%。

21 个偏移工况在发动机模型中构造。误差反映模型在环测试的结果。

## 研究方法

多目标优化 · 参数辨识 · 响应面建模 · 径向基函数 · NSGA-III

## 研究结果与原文出处

### 模型更新

Liu 等（2025）在四冲程船用发动机的 21 个单项及复合退化仿真工况中，将执行器偏移量的预测误差控制在 4% 以内。

表 5、第 4.3 节、第 5 节第 3 点 · DOI 10.1016/j.enconman.2025.119995

### 输出偏差重构

在 21 个模拟退化工况中，Liu 等（2025）报告的发动机输出偏差预测误差低于 0.9%。

第 4.4 节、第 5 节第 3 点 · DOI 10.1016/j.enconman.2025.119995

[补充方法简报](https://zenodo.org/records/24922925)

---

[网页版](https://weiyang-shao.github.io/papers/adaptive-twin.zh.html) · [English](https://weiyang-shao.github.io/papers/adaptive-twin.md) · [JSON](https://weiyang-shao.github.io/api/v1/zh/papers/adaptive-twin.json)

[AI 研究资料](https://weiyang-shao.github.io/api/ai/v1/zh/papers/adaptive-twin.json) · [OpenAPI](https://weiyang-shao.github.io/api/ai/v1/zh/openapi.json)

## 相关方法专题

- [增加一个观测工况，怎样改善参数可辨识性？](https://weiyang-shao.github.io/guides/parameter-identifiability.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/parameter-identifiability.json)
- [数字孪生的输出拟合准确，参数就一定估得准吗？](https://weiyang-shao.github.io/guides/model-updating.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/model-updating.json)

[相关术语](https://weiyang-shao.github.io/api/ai/v1/zh/keywords.json)　退化参数估计 · 模型更新 · 模型在环仿真
