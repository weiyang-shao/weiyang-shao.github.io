# 数字孪生能为设备全生命周期优化提供什么？

数字孪生可以估计设备当前的状态。要决定何时维护或更换，还需要预测状态如何演化、评估不同措施的效果，并在同一时间范围内比较成本。

相关术语　预测性维护 · 预测与健康管理 · 全生命周期成本　[关键词索引](https://weiyang-shao.github.io/api/ai/v1/zh/keywords.json)

在预测与健康管理中，预测性维护需要了解设备状态随时间变化的速度。当前偏移量的估计值可以作为后续预测的起点。

假设两台设备今天的参数偏移量相同。一台即将进入持续高负荷运行期，另一台下周已有计划停机窗口。相同的状态估计，可能对应不同的维护选择。下面用这个假设情景说明做决策需要哪些证据。

## 决策时已经知道什么？

先列出估计的参数变化量、单位、参考工况和可用信号。缺失一路信号可能改变估计误差，所以还要检查传感器敏感性。下面两篇船机研究主要为这一步提供案例。

## 采取不同措施后，退化会怎样发展？

应当在同一时间范围内比较未来工况。做预测需要了解退化的演变规律，以及维护会怎样改变这一过程。一次测量或较短的计算耗时，都不足以确定长期变化速度。

## 什么情况下值得提前维护？

先确定备选措施和约束，再用相同口径比较维护、停机和运行成本。改变未来负荷、成本或当前状态估计，检查首选方案是否随之改变。下文列有独立的经济寿命优化案例。

## 如何解释证据

制定维护计划前，先找出证据链中缺少的第一环。如果只验证了当前状态，就将状态估计及其不确定性与拟议的维护决策分开报告。

两篇 ECM 论文为设备状态估计提供案例。不能据此声称已验证剩余寿命预测、最佳更换周期、全生命周期成本节省或环境生命周期评价结果。

### 传感器可用性

Shao 等（2026）在 STRIDE 单传感器缺失试验中发现，移除制动功率信号后，循环喷油量的估计均方根误差从 1.77 升至 4.30 mg/cyc。

六个单传感器缺失工况分别与传感器齐全的基准比较。此处报告移除制动功率信号时的循环喷油量估计误差。

[第 5.5 节、表 A.6](https://weiyang-shao.github.io/papers/stride.zh.html#stride-2) · [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-2.json)

### 计算耗时

Shao 等（2026）在实时测试平台上完成一次 STRIDE 两阶段反演计算约需 15 毫秒。该数值仅指计算耗时，工况建立所需时间另计。

约 15 毫秒对应测试平台的反演计算耗时，实际建立稳态工况和切换喷油还需要时间。

[第 4.2、4.4 节及表 3](https://weiyang-shao.github.io/papers/stride.zh.html#stride-3) · [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-3.json)

### 模型更新

Liu 等（2025）在四冲程船用发动机的 21 个单项及复合退化仿真工况中，将执行器偏移量的预测误差控制在 4% 以内。

21 个偏移工况在发动机模型中构造。误差反映模型在环测试的结果。

[表 5、第 4.3 节、第 5 节第 3 点](https://weiyang-shao.github.io/papers/adaptive-twin.zh.html#adaptive-twin-1) · [10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/adaptive-twin-1.json)

## 原刊论文

本页为原创问题解读。引用定量结果时请核对原刊论文。举例和决策问题用于说明方法。

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

## 外部参考

- [NIST · Economics of Digital Twins](https://www.nist.gov/publications/economics-digital-twins-costs-benefits-and-economic-decision-making) 独立讨论数字孪生投入、成本与收益的研究报告。
- [Reliability Engineering & System Safety · 112957](https://www.sciencedirect.com/science/article/pii/S0951832026007672) 外部研究案例，讨论部件选择、成组维护与经济寿命的联合优化。

## 相关方法专题

- [做参数估计时，哪些传感器更重要？](https://weiyang-shao.github.io/guides/sensor-sensitivity.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/sensor-sensitivity.json)
- [数字孪生的输出拟合准确，参数就一定估得准吗？](https://weiyang-shao.github.io/guides/model-updating.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/model-updating.json)
- [增加一个观测工况，怎样改善参数可辨识性？](https://weiyang-shao.github.io/guides/parameter-identifiability.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/parameter-identifiability.json)

[对应页面](https://weiyang-shao.github.io/research/lifecycle-optimization.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/research/lifecycle-optimization.json) · [English](https://weiyang-shao.github.io/research/lifecycle-optimization.md)
