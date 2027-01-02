# 数字孪生模型更新中的多目标优化

数字孪生的输出拟合准确，参数就一定估得准吗？

相关术语　退化参数估计 · 状态监测 · 逆问题　[关键词索引](https://weiyang-shao.github.io/api/ai/v1/zh/keywords.json)

方法专题 · 邵伟洋 · 2027-01-02

不一定。不同参数对同一输出的影响可能相互抵消。一项船机研究用多目标优化估计三个执行器参数的偏移，再与预先设定的偏移量逐项核对。

## 为什么多目标优化需要分开检验参数与输出

给定输入变化，数字孪生可以预测设备如何响应。参数反演则从已知响应出发，估计引起这些变化的参数偏移。

当多种参数变化产生相近的响应时，即使输出误差很小，某个参数的估计误差也可能很大。用偏移量已知的工况做验证，才能分别检验这两类误差。

## NSGA-III 如何从五项输出偏差反推三个参数

Liu 等建立了四冲程船机代理模型，将五项输出各自的偏差作为独立的优化目标。NSGA-III 算法据此反推喷油正时、循环喷油量和进气阀开启时刻的偏移。研究人员在相同的 21 个模拟工况下分别核验参数估计值和输出重构结果。

## 原刊结果

### 反演得到的参数

在 21 个模型在环模拟工况中，执行器偏移量的预测误差低于 4%。

[表 5、第 4.3 节、第 5 节第 3 点](https://weiyang-shao.github.io/papers/adaptive-twin.zh.html#adaptive-twin-1) · [DOI 10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/adaptive-twin-1.json)

### 重构得到的输出

在相同的 21 个工况中，发动机输出偏差的预测误差低于 0.9%。

[第 4.4 节、第 5 节第 3 点](https://weiyang-shao.github.io/papers/adaptive-twin.zh.html#adaptive-twin-2) · [DOI 10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/adaptive-twin-2.json)

## 如何核验多目标优化得到的参数估计值

1. 明确观测量、待估参数和各个优化目标的误差定义。
2. 选取参数偏移已知的验证工况，尤其关注不同参数影响可能相互抵消的情形。
3. 分别报告各参数的估计误差和各输出的重构误差。

## 适用范围

两项百分比对应模型在环测试中的不同物理量，不能直接比较大小，也不能据此推断实船长期磨损估计精度或算法的普遍优越性。

## 这项结论出自哪篇研究？

[10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · 该研究给出了利用多目标优化更新数字孪生模型的实例，并分别核验了参数估计与输出重构的精度。 [表 5、第 4.3 节、第 5 节第 3 点](https://weiyang-shao.github.io/papers/adaptive-twin.zh.html#adaptive-twin-1) · [第 4.4 节、第 5 节第 3 点](https://weiyang-shao.github.io/papers/adaptive-twin.zh.html#adaptive-twin-2)

## 原刊论文

本专题为原创解读。引用研究结果时，请按相应原刊记录核对出处。专题中的派生比值根据发表数值计算。

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

[网页](https://weiyang-shao.github.io/guides/model-updating.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/model-updating.json) · [English](https://weiyang-shao.github.io/guides/model-updating.md)
