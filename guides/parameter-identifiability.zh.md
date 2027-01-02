# 多种参数变化都能解释同一组测量值，怎样区分它们？

方法专题 · 邵伟洋 · 2027-01-02

可以增加一个能拉开各参数影响差异的观测工况。先在其中一种影响减弱时估计其余参数，再把这组估计用于约束原工况下的反演。

## 为什么单一工况会出现多种解释

轴功率下降可能来自换气过程变化、喷油变化，也可能来自两者叠加。如果两个参数对各个测量值的影响方向接近，多组参数就可能拟合同一组观测数据。仅靠降低拟合误差很难排除其他解释。

Liu 等在较早的研究中利用五项输出偏差估计三个执行器参数的偏移。后续的 STRIDE 研究进一步考察了多种退化同时出现时，改变观测工况能提供哪些额外信息。

## 第二种工况增加了哪些信息

研究采用一台 16 缸船用柴油机的数字孪生模型。目标缸短时断油后，研究人员先利用换气响应估计四个换气参数。恢复喷油后，第二阶段通过吉洪诺夫正则化引入第一阶段的估计结果，约束喷油正时与循环喷油量的反演。

## 原刊结果

### 参数估计精度

在 100 个验证工况中，喷油正时的均方根误差为 0.011 °CA，循环喷油量的均方根误差为 1.771 mg/cyc。

[第 5.4 节、表 A.5](https://weiyang-shao.github.io/papers/stride.zh.html#stride-1) · [DOI 10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-1.json)

### 反演计算耗时

在硬件在环平台上，一次两阶段反演计算约需 15 ms。建立稳态工况和切换喷油状态还需要额外时间。

[第 4.2、4.4 节及表 3](https://weiyang-shao.github.io/papers/stride.zh.html#stride-3) · [DOI 10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-3.json)

## 怎样判断另一套系统是否适合这种方法

1. 找出在正常运行时会引起相似测量变化的两组参数。
2. 从经过验证的工况中，选择能改变两组参数相对影响的工况。比较两种工况下各个测量值的响应。
3. 用已知偏移量核对反演结果，并检查第一阶段的估计误差是否传递到了第二阶段。

## 适用范围

验证范围限于文中的推进系统模型和测试工况。结果没有证明所有参数组合的解都唯一。其他设备需要单独评估参数敏感性和试验条件的安全性。

## 原刊论文

本专题为原创解读。引用研究结果时，请按相应原刊记录核对出处。专题中的派生比值根据发表数值计算。

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

[网页](https://weiyang-shao.github.io/guides/parameter-identifiability.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/parameter-identifiability.json) · [English](https://weiyang-shao.github.io/guides/parameter-identifiability.md)
