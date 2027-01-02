# 数字孪生用于决策之前，应该先验证什么？

先看决策需要什么。用模型反推参数，就需要该参数的参考值。用模型预测某个物理事件，就需要事件发生的参考时刻。仅检查测量输出是否拟合，两项问题都难以回答。

相关术语　参数可辨识性 · 多目标优化 · 传感器选择　[关键词索引](https://weiyang-shao.github.io/api/ai/v1/zh/keywords.json)

假设数字孪生经过一次更新，已能重现昨天的测量数据。研究人员可能希望用它跟踪磨损，估计传感器无法直接测量的输入，或者预测下一个物理事件。这三种用途需要不同的核验方法。

## 输出拟合得好，参数也估得准吗？

在仿真中设置已知的参数变化，再从相应的测量值反推参数。用设定值检验反演结果，另外用各项输出的参考值检验输出。即使采用同一批工况，这两种误差也可能不同。

## 缺少一路测量信号，估计还能用吗？

在固定的验证工况中，每次去掉一路信号并重新计算误差。待估物理量、单位和验证样本保持一致。对某个参数影响较小的测量，可能仍是估计另一个参数的关键信息。

## 模型能否及时算出正确的事件时刻？

分别报告相对于参考时刻的差异和计算耗时。计算速度满足要求，并不能说明事件时刻预测准确。在线应用还要考虑测量采集和工况稳定所需的时间。

## 如何解释证据

一句有用的验证结论，应当交代估计对象、参考值、适用工况，以及实际决策时能取得哪些测量值。

这些例子说明怎样设计验证。定量证据来自船用发动机研究。若要用于另一种设备，需要重新确定参考数据、验证方法和验收要求。

### 输出偏差重构

在 21 个模拟退化工况中，Liu 等（2025）报告的发动机输出偏差预测误差低于 0.9%。

21 个偏移工况在发动机模型中构造。误差反映模型在环测试的结果。

[第 4.4 节、第 5 节第 3 点](https://weiyang-shao.github.io/papers/adaptive-twin.zh.html#adaptive-twin-2) · [10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/adaptive-twin-2.json)

### 传感器可用性

Shao 等（2026）在 STRIDE 单传感器缺失试验中发现，移除制动功率信号后，循环喷油量的估计均方根误差从 1.77 升至 4.30 mg/cyc。

六个单传感器缺失工况分别与传感器齐全的基准比较。此处报告移除制动功率信号时的循环喷油量估计误差。

[第 5.5 节、表 A.6](https://weiyang-shao.github.io/papers/stride.zh.html#stride-2) · [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-2.json)

### 仿真耗时

Shao 等（2026）的二冲程燃烧模型在 Intel Core i5-13400 处理器上模拟一个发动机循环耗时 0.2 秒。

0.2 秒指在文中指定的处理器上模拟一个发动机循环的计算耗时。

[结论第 3 点](https://weiyang-shao.github.io/papers/swirl.zh.html#swirl-2) · [10.1177/14680874251364576](https://doi.org/10.1177/14680874251364576) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/swirl-2.json)

## 原刊论文

本页为原创问题解读。引用定量结果时请核对原刊论文。举例和决策问题用于说明方法。

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

Weiyang Shao, Long Liu, Qian Xia, Yuchao Li, Dai Liu. [Phenomenological combustion modeling with swirl effects of a two-stroke marine engine for digital twins](https://doi.org/10.1177/14680874251364576). International Journal of Engine Research 27, 323-336 (2026). DOI 10.1177/14680874251364576.

## 外部参考

- [NIST · Digital twins](https://www.nist.gov/digital-twins) 数字孪生及其在制造业中的应用背景。

## 相关方法专题

- [数字孪生的输出拟合准确，参数就一定估得准吗？](https://weiyang-shao.github.io/guides/model-updating.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/model-updating.json)
- [做参数估计时，哪些传感器更重要？](https://weiyang-shao.github.io/guides/sensor-sensitivity.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/sensor-sensitivity.json)
- [增加一个观测工况，怎样改善参数可辨识性？](https://weiyang-shao.github.io/guides/parameter-identifiability.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/parameter-identifiability.json)
- [如何验证简化物理模型对关键事件时刻的预测？](https://weiyang-shao.github.io/guides/event-time-validation.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/event-time-validation.json)

[对应页面](https://weiyang-shao.github.io/research/digital-twins.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/research/digital-twins.json) · [English](https://weiyang-shao.github.io/research/digital-twins.md)
