# 数字孪生中的传感器选择与参数估计

做参数估计时，哪些传感器更重要？

相关术语　状态监测 · 燃油喷射 · 制动功率　[关键词索引](https://weiyang-shao.github.io/api/ai/v1/zh/keywords.json)

方法专题 · 邵伟洋 · 2027-01-02

选择传感器时，可以逐一去掉测量信号，比较每个参数的估计误差。在船机数字孪生的测试中，移除制动功率信号后，循环喷油量的估计误差升至原来的两倍以上。

## 传感器选择如何利用单信号剔除结果

两路信号即使变化趋势接近，对参数估计的作用也可能不同。发动机功率变化可能来自喷油量变化，也可能来自气缸进气量变化。

传感器消融试验每次只剔除一路测量信号。在相同工况下对比同一参数的估计误差，就能看出这项估计对缺失信号的依赖程度。

## 制动功率信号对循环喷油量估计的影响

Shao 等设置了六种单信号缺失工况，与测量信号齐全的基准进行对比。对于循环喷油量，研究人员采用均方根误差评价估计精度，单位为 mg/cyc。表 A.6 列出了各项对比。

## 原刊结果

### 循环喷油量估计

保留制动功率信号时，循环喷油量估计的均方根误差为 1.77 mg/cyc。去掉这一信号后，误差升至 4.30 mg/cyc。

[第 5.5 节、表 A.6](https://weiyang-shao.github.io/papers/stride.zh.html#stride-2) · [DOI 10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-2.json)

### 按发表数值计算

用论文给出的舍入值计算，4.30 除以 1.77 约为 2.43。这个倍数描述的是估计误差的变化，不能据此推断实际油耗增加。

## 怎样比较不同测量信号的作用

1. 选定待估参数，明确参考值和误差指标。
2. 保持验证工况和评价指标一致，逐项比较信号齐全时和缺失一路信号时的误差。
3. 对其他待估参数也做相同的比较，再判断应当保留哪些测量信号。

## 适用范围

该结果反映原发动机和传感器组合在缺失一路信号时的误差变化，无法确定最优传感器布局或多路信号同时缺失的影响。

## 这项结论出自哪篇研究？

[10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · 这项试验支持讨论缺少某一测量信号会怎样改变特定参数的估计误差。对照结果见第 5.5 节和表 A.6。 [第 5.5 节、表 A.6](https://weiyang-shao.github.io/papers/stride.zh.html#stride-2)

## 原刊论文

本专题为原创解读。引用研究结果时，请按相应原刊记录核对出处。专题中的派生比值根据发表数值计算。

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

[网页](https://weiyang-shao.github.io/guides/sensor-sensitivity.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/sensor-sensitivity.json) · [English](https://weiyang-shao.github.io/guides/sensor-sensitivity.md)
