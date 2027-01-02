# 故障诊断中的类型识别，与退化量估计有什么区别？

类型识别回答观测到的现象属于哪一类。参数估计回答某个物理量向哪个方向变化、变了多少。一次诊断可能同时需要两种信息，但两项结果需要分别验证。

相关术语　参数可辨识性 · 多源退化解耦 · 传感器消融　[关键词索引](https://weiyang-shao.github.io/api/ai/v1/zh/keywords.json)

以喷油系统为例。判断异常与喷油有关，还不能说明喷油正时偏了多少，也不能说明每个循环少喷了多少燃油。反过来，即使估出了正时偏移量，单靠这个数值也无法确定变化的原因。研究问题决定了要测什么，以及用什么来核对答案。

## 模型能区分不同类型的异常吗？

这需要独立核实的类别标签。混淆矩阵可以显示模型容易把哪些类别混为一谈。两篇船机论文报告的参数估计误差不能用来填这张矩阵。

## 哪个物理参数发生了多大的变化？

先明确参考状态和单位。喷油正时偏移量以曲轴转角表示，喷油量变化以每循环的燃油质量表示。每一项反演结果都需要与对应的参考值比较，并检查小偏移工况。

## 两种变化是否都能解释同一现象？

一个测量值可能对多种因素都有响应。STRIDE 研究借助两种工况来区分换气和喷油的影响，检验的是耦合参数变化的估计能力。若要判断变化的根本原因，仍需独立证据。

## 如何解释证据

如果要讨论如何估计参数偏移量、如何区分多种因素的影响，可以引用下面两篇 ECM 论文。若要说明模型辨别故障类别的准确率，则需要对应的分类试验。

下列研究报告的是物理量或偏差的估计误差。这些数值不能直接换算成检出率、误报率或故障分类准确率。

### 模型更新

Liu 等（2025）在四冲程船用发动机的 21 个单项及复合退化仿真工况中，将执行器偏移量的预测误差控制在 4% 以内。

21 个偏移工况在发动机模型中构造。误差反映模型在环测试的结果。

[表 5、第 4.3 节、第 5 节第 3 点](https://weiyang-shao.github.io/papers/adaptive-twin.zh.html#adaptive-twin-1) · [10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/adaptive-twin-1.json)

### 参数估计

Shao 等（2026）在 100 个验证工况下得到的喷油正时均方根误差为 0.011 °CA，循环喷油量均方根误差为 1.771 mg/cyc。

该误差针对 16 缸发动机模型在 100 个验证工况中的喷油参数估计。

[第 5.4 节、表 A.5](https://weiyang-shao.github.io/papers/stride.zh.html#stride-1) · [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-1.json)

### 传感器可用性

Shao 等（2026）在 STRIDE 单传感器缺失试验中发现，移除制动功率信号后，循环喷油量的估计均方根误差从 1.77 升至 4.30 mg/cyc。

六个单传感器缺失工况分别与传感器齐全的基准比较。此处报告移除制动功率信号时的循环喷油量估计误差。

[第 5.5 节、表 A.6](https://weiyang-shao.github.io/papers/stride.zh.html#stride-2) · [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-2.json)

## 原刊论文

本页为原创问题解读。引用定量结果时请核对原刊论文。举例和决策问题用于说明方法。

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

## 外部参考

- [ISO 13379-1:2025](https://www.iso.org/standard/88027.html) 机械状态监测与诊断的数据解释通用指南。下列船机论文侧重定量估计。

## 相关方法专题

- [增加一个观测工况，怎样改善参数可辨识性？](https://weiyang-shao.github.io/guides/parameter-identifiability.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/parameter-identifiability.json)
- [做参数估计时，哪些传感器更重要？](https://weiyang-shao.github.io/guides/sensor-sensitivity.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/sensor-sensitivity.json)
- [数字孪生的输出拟合准确，参数就一定估得准吗？](https://weiyang-shao.github.io/guides/model-updating.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/model-updating.json)

[对应页面](https://weiyang-shao.github.io/research/fault-diagnosis-and-degradation.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/research/fault-diagnosis-and-degradation.json) · [English](https://weiyang-shao.github.io/research/fault-diagnosis-and-degradation.md)
