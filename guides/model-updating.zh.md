# 模型输出拟合得好，反推的参数就一定准吗？

方法专题 · 邵伟洋 · 2027-01-02

不一定。两个参数的影响可能相互补偿，使输出看起来很准。核验模型更新结果时，既要比较预测输出与观测值，也要用已知的参数变化量检查反演结果。

## 一次模型更新包含两个问题

正向计算关注给定参数后系统会产生什么响应。反向估计关注哪些参数变化能够解释观测结果。这两个问题各有自己的参考值。

例如，只观察功率时，循环喷油量的偏差可能部分抵消喷油正时的偏差。即使功率拟合得更好，仍然很难判断这两个参数各自估得有多准。

## 用已知的执行器变化检验反演结果

Liu 等在四冲程船用发动机模型中设置了单项和复合执行器偏移。研究用响应面和径向基函数网络构建代理模型，把五项输出偏差分别作为优化目标，通过 NSGA-III 估计喷油正时、循环喷油量和进气阀开启时刻的偏移量。

## 原刊结果

### 反演得到的参数

在 21 个模型在环模拟工况中，执行器偏移量的预测误差低于 4%。

[表 5、第 4.3 节、第 5 节第 3 点](https://weiyang-shao.github.io/papers/adaptive-twin.zh.html#adaptive-twin-1) · [DOI 10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/adaptive-twin-1.json)

### 重构得到的输出

在相同的 21 个工况中，发动机输出偏差的预测误差低于 0.9%。

[第 4.4 节、第 5 节第 3 点](https://weiyang-shao.github.io/papers/adaptive-twin.zh.html#adaptive-twin-2) · [DOI 10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/adaptive-twin-2.json)

## 如何核验一次参数反演

1. 先列出用于更新模型的测量值，再列出需要反演的参数。
2. 构造参数变化量已知的验证工况，其中包含两种影响可能在某个输出上相互抵消的组合。
3. 分别报告各个参数的反演误差和各个输出的重构误差，检查两类误差同时满足要求的范围。

## 适用范围

这两个百分数衡量不同对象，直接相除没有明确的物理意义。模拟工况下的结果不能作为通用精度门槛，也没有证明实际运行条件下反演解一定唯一。

## 原刊论文

本专题为原创解读。引用研究结果时，请按相应原刊记录核对出处。专题中的派生比值根据发表数值计算。

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

[网页](https://weiyang-shao.github.io/guides/model-updating.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/model-updating.json) · [English](https://weiyang-shao.github.io/guides/model-updating.md)
