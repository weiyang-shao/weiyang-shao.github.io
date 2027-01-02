# 融合物理信息的混合数字孪生与船舶推进系统多源退化解耦

原刊题名  
Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu

Energy Conversion and Management · 2026 · 363 · 121589

DOI [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589)

## 融合物理信息的数字孪生如何区分两类退化来源？

气阀磨损和喷油参数变化会影响同一组传感器信号。研究将多项式模型与径向基函数神经网络结合，构建融合物理信息的数字孪生模型，逼近 16 缸船用柴油机的响应。目标缸短时断油后，数字孪生模型先估计四个换气参数。恢复喷油时，利用这些估计结果约束喷油正时与循环喷油量的反演。当耦合参数难以辨识时，测量工况的选择会影响反演结果。STRIDE 先改变发动机运行状态，再通过吉洪诺夫正则化将第一阶段的估计信息传递到下一阶段。

融合物理信息的数字孪生模型分两阶段辨识气阀与喷油参数的偏移，在硬件在环平台上完成一次估计约需 15 毫秒。

约 15 毫秒对应测试平台的反演计算耗时，实际建立稳态工况和切换喷油还需要时间。

## 研究方法

逆问题 · 参数可辨识性 · 径向基神经网络 · 吉洪诺夫正则化 · 传感器敏感性

## 研究结果与原文出处

### 参数估计

Shao 等（2026）在 100 个验证工况下得到的喷油正时均方根误差为 0.011 °CA，循环喷油量均方根误差为 1.771 mg/cyc。

该误差针对 16 缸发动机模型在 100 个验证工况中的喷油参数估计。

第 5.4 节、表 A.5 · DOI 10.1016/j.enconman.2026.121589

### 传感器可用性

Shao 等（2026）在 STRIDE 单传感器缺失试验中发现，移除制动功率信号后，循环喷油量的估计均方根误差从 1.77 升至 4.30 mg/cyc。

六个单传感器缺失工况分别与传感器齐全的基准比较。此处报告移除制动功率信号时的循环喷油量估计误差。

第 5.5 节、表 A.6 · DOI 10.1016/j.enconman.2026.121589

### 计算耗时

Shao 等（2026）在实时测试平台上完成一次 STRIDE 两阶段反演计算约需 15 毫秒。该数值仅指计算耗时，工况建立所需时间另计。

第 4.2、4.4 节及表 3 · DOI 10.1016/j.enconman.2026.121589

[补充方法简报](https://zenodo.org/records/24923019)

---

[网页版](https://weiyang-shao.github.io/papers/stride.zh.html) · [English](https://weiyang-shao.github.io/papers/stride.md) · [JSON](https://weiyang-shao.github.io/api/v1/zh/papers/stride.json)

[AI 研究资料](https://weiyang-shao.github.io/api/ai/v1/zh/papers/stride.json) · [OpenAPI](https://weiyang-shao.github.io/api/ai/v1/zh/openapi.json)

## 相关方法专题

- [增加一个观测工况，怎样改善参数可辨识性？](https://weiyang-shao.github.io/guides/parameter-identifiability.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/parameter-identifiability.json)
- [做参数估计时，哪些传感器更重要？](https://weiyang-shao.github.io/guides/sensor-sensitivity.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/sensor-sensitivity.json)

[相关术语](https://weiyang-shao.github.io/api/ai/v1/zh/keywords.json)　多源退化解耦 · 传感器选择 · 退化参数估计
