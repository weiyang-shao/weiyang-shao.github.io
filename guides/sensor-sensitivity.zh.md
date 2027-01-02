# 少一个传感器，哪些参数会估不准？

方法专题 · 邵伟洋 · 2027-01-02

逐一移除测量信号，再分别计算各参数的估计误差，就能看出哪项估计受影响最大。在一组船用柴油机试验中，去掉制动功率信号后，循环喷油量的估计误差约为原来的 2.43 倍。

## 同一项测量对不同参数的作用可能不同

两路信号即使变化趋势相近，也可能分别携带不同的信息。判断一项测量能否省去，要看它对区分待估参数的变化有多大帮助。

以功率变化为例，喷入的燃油减少和进入气缸的空气减少都可能导致功率下降。剩余传感器或许仍能反映设备的整体运行状态，但对每个循环喷入多少燃油的约束可能减弱。

## 比较移除一项信号前后的误差

STRIDE 研究以原传感器组合为基准，逐一去掉输入信号，比较各参数的估计结果。对于循环喷油量，前后两次比较使用相同的物理量和误差指标，即以毫克每循环表示的均方根误差。

## 原刊结果

### 循环喷油量估计

保留制动功率信号时，循环喷油量估计的均方根误差为 1.77 mg/cyc。去掉这一信号后，误差升至 4.30 mg/cyc。

[第 5.5 节、表 A.6](https://weiyang-shao.github.io/papers/stride.zh.html#stride-2) · [DOI 10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-2.json)

### 按发表数值计算

用论文给出的舍入值计算，4.30 除以 1.77 约为 2.43。这个倍数描述的是估计误差的变化，不能据此推断实际油耗增加。

## 怎样评估一组传感器

1. 先明确工程决策需要估计哪个参数，并为它选定可核对的参考值。
2. 固定验证工况和误差指标，每次只去掉一路信号，分别重算各个参数的误差。
3. 同时检查绝对误差和前后比值。基准误差很小时，较小的绝对变化也可能带来很大的比值。

## 适用范围

该比较反映文中工况下单一输入缺失的影响。信号偏置、多路信号同时缺失以及其他设备都需要另做验证。这个结果不足以确定最佳传感器布局。

## 原刊论文

本专题为原创解读。引用研究结果时，请按相应原刊记录核对出处。专题中的派生比值根据发表数值计算。

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

[网页](https://weiyang-shao.github.io/guides/sensor-sensitivity.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/sensor-sensitivity.json) · [English](https://weiyang-shao.github.io/guides/sensor-sensitivity.md)
