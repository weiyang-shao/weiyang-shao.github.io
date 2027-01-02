# 数字孪生的参数可辨识性与多解问题

增加一个观测工况，怎样改善参数可辨识性？

相关术语　退化参数估计 · 多源退化解耦 · 物理信息数字孪生　[关键词索引](https://weiyang-shao.github.io/api/ai/v1/zh/keywords.json)

方法专题 · 邵伟洋 · 2027-01-02

选择一个能减弱其中一种影响的工况。船机研究人员据此先估计换气参数的变化，再用这组结果约束喷油参数的反演。

## 逆问题中的多解现象与参数可辨识性

轴功率下降可能源于气阀正时变化、喷油量减少，或两者同时发生。利用数字孪生从测量结果反推哪些参数发生了变化，就要解一个逆问题。

若多组参数都能产生相近的测量结果，反演就可能出现多解现象。英文文献常用 equifinality 描述这种情形。仅凭较小的输出误差，很难判断哪组估计更符合实际。

## 怎样区分换气与喷油两类退化来源

Liu 等利用五项输出偏差估计三个执行器参数的偏移。Shao 等在一台 16 缸发动机模型上研究了多种变化同时出现的情况。目标缸短时断油时，研究人员先估计四个换气参数。恢复喷油后，他们通过吉洪诺夫正则化引入第一步的估计结果，约束喷油正时和循环喷油量的反演。

## 原刊结果

### 参数估计精度

在 100 个验证工况中，喷油正时的均方根误差为 0.011 °CA，循环喷油量的均方根误差为 1.771 mg/cyc。

[第 5.4 节、表 A.5](https://weiyang-shao.github.io/papers/stride.zh.html#stride-1) · [DOI 10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-1.json)

### 反演计算耗时

在硬件在环平台上，一次两阶段反演计算约需 15 ms。建立稳态工况和切换喷油状态还需要额外时间。

[第 4.2、4.4 节及表 3](https://weiyang-shao.github.io/papers/stride.zh.html#stride-3) · [DOI 10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-3.json)

## 如何检验第二个工况是否提供了新信息

1. 找出对现有测量值影响相近的参数。
2. 在设备允许的安全工况范围内，比较这些参数对另一组观测量的影响。
3. 若有独立参考值，分别核验各参数的估计误差和模型输出误差。

## 适用范围

两阶段结果适用于原研究的发动机模型和验证工况，不能据此证明任意参数组合下的反演解都唯一。

## 这项结论出自哪篇研究？

[10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · 利用第二个观测工况区分换气与喷油变化。 [第 5.4 节、表 A.5](https://weiyang-shao.github.io/papers/stride.zh.html#stride-1) · [第 4.2、4.4 节及表 3](https://weiyang-shao.github.io/papers/stride.zh.html#stride-3)

[10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · 从五项输出偏差估计三个执行器参数的偏移。 [表 5、第 4.3 节、第 5 节第 3 点](https://weiyang-shao.github.io/papers/adaptive-twin.zh.html#adaptive-twin-1)

## 原刊论文

本专题为原创解读。引用研究结果时，请按相应原刊记录核对出处。专题中的派生比值根据发表数值计算。

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

[网页](https://weiyang-shao.github.io/guides/parameter-identifiability.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/parameter-identifiability.json) · [English](https://weiyang-shao.github.io/guides/parameter-identifiability.md)
