# 邵伟洋 | 数字孪生与设备健康监测

设备性能下降时，哪些参数变了，变了多少？我用数字孪生和多目标优化从运行数据中估计参数变化，以船用发动机为主要验证对象，同时研究喷雾与燃烧建模。

邵伟洋参与的四项研究中，三篇已核实原刊 DOI，另一篇依据作者校样整理，DOI 仍待核验。方法简报与论文分开列示。

## 基于数字孪生模型的船舶发动机退化智能自适应

原刊题名  
Intelligent self-adaption of marine engine degradation based on a digital-twin model

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang

Energy Conversion and Management · 2025 · 341 · 119995

DOI [10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995)

### 数字孪生如何区分燃油喷射与配气正时的变化？

跟踪船用柴油机的运行状态时，仅从功率下降很难判断哪个参数发生了偏移。研究以标定后的四冲程柴油机热力学模型为基础，将响应面模型与径向基函数网络结合，建立健康状态下的代理模型。搜索变量包括喷油正时、循环喷油量和进气阀开启时刻。研究在高保真发动机模型中施加偏移，检验数字孪生重构这些偏移的能力。不同参数变化可能引起相似的输出。研究利用代理模型降低重复计算成本，将五项输出偏差分别作为优化目标，通过 NSGA-III 搜索参数组合。

在 21 个模拟退化工况中，数字孪生与 NSGA-III 结合，执行器偏移量的预测误差低于 4%，输出偏差的预测误差低于 0.9%。

21 个偏移工况在发动机模型中构造。误差反映模型在环测试的结果。

### 研究方法

多目标优化 · 参数辨识 · 响应面建模 · 径向基函数 · NSGA-III

### 研究结果与原文出处

#### 模型更新

Liu 等（2025）在四冲程船用发动机的 21 个单项及复合退化仿真工况中，将执行器偏移量的预测误差控制在 4% 以内。

表 5、第 4.3 节、第 5 节第 3 点 · DOI 10.1016/j.enconman.2025.119995

#### 输出偏差重构

在 21 个模拟退化工况中，Liu 等（2025）报告的发动机输出偏差预测误差低于 0.9%。

第 4.4 节、第 5 节第 3 点 · DOI 10.1016/j.enconman.2025.119995

[补充方法简报](https://zenodo.org/records/24922925)


## 融合物理信息的混合数字孪生与船舶推进系统多源退化解耦

原刊题名  
Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu

Energy Conversion and Management · 2026 · 363 · 121589

DOI [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589)

### 融合物理信息的数字孪生如何区分两类退化来源？

气阀磨损和喷油参数变化会影响同一组传感器信号。研究将多项式模型与径向基函数神经网络结合，构建融合物理信息的数字孪生模型，逼近 16 缸船用柴油机的响应。目标缸短时断油后，数字孪生模型先估计四个换气参数。恢复喷油时，利用这些估计结果约束喷油正时与循环喷油量的反演。当耦合参数难以辨识时，测量工况的选择会影响反演结果。STRIDE 先改变发动机运行状态，再通过吉洪诺夫正则化将第一阶段的估计信息传递到下一阶段。

融合物理信息的数字孪生模型分两阶段辨识气阀与喷油参数的偏移，在硬件在环平台上完成一次估计约需 15 毫秒。

约 15 毫秒对应测试平台的反演计算耗时，实际建立稳态工况和切换喷油还需要时间。

### 研究方法

逆问题 · 参数可辨识性 · 径向基神经网络 · 吉洪诺夫正则化 · 传感器敏感性

### 研究结果与原文出处

#### 参数估计

Shao 等（2026）在 100 个验证工况下得到的喷油正时均方根误差为 0.011 °CA，循环喷油量均方根误差为 1.771 mg/cyc。

该误差针对 16 缸发动机模型在 100 个验证工况中的喷油参数估计。

第 5.4 节、表 A.5 · DOI 10.1016/j.enconman.2026.121589

#### 传感器可用性

Shao 等（2026）在 STRIDE 单传感器缺失试验中发现，移除制动功率信号后，循环喷油量的估计均方根误差从 1.77 升至 4.30 mg/cyc。

六个单传感器缺失工况分别与传感器齐全的基准比较。此处报告移除制动功率信号时的循环喷油量估计误差。

第 5.5 节、表 A.6 · DOI 10.1016/j.enconman.2026.121589

#### 计算耗时

Shao 等（2026）在实时测试平台上完成一次 STRIDE 两阶段反演计算约需 15 毫秒。该数值仅指计算耗时，工况建立所需时间另计。

第 4.2、4.4 节及表 3 · DOI 10.1016/j.enconman.2026.121589

[补充方法简报](https://zenodo.org/records/24923019)


## 面向数字孪生的二冲程船用发动机缸内涡流与现象学燃烧建模

原刊题名  
Phenomenological combustion modeling with swirl effects of a two-stroke marine engine for digital twins

Weiyang Shao, Long Liu, Qian Xia, Yuchao Li, Dai Liu

International Journal of Engine Research · 2026 · 27(3) · 323-336

首次在线发表于 2025 年 10 月 18 日。正式卷期引用年份为 2026 年。

DOI [10.1177/14680874251364576](https://doi.org/10.1177/14680874251364576)

### 缸内涡流如何改变燃油喷雾的轨迹？

二冲程低速船用柴油机的数字孪生模型需要预测喷雾何时到达气缸套。研究将油束划分为多个区域，计算旋转气流与喷雾之间的动量交换，在现象学燃烧模型中追踪不同区域的液滴轨迹。模型将液滴运动与燃油蒸发、着火及放热过程耦合。研究利用光学定容弹试验核验喷雾形态，并用三维计算流体力学仿真对比碰壁时刻。测试处理器上，一个发动机循环的计算耗时为 0.2 秒。降阶模型能否保留关键物理事件，是选择仿真方法的重要依据。该研究关注油束首次接触缸壁的时刻，用遗传算法标定燃烧模型，并通过三维 CFD 对比碰壁时刻。

在 75% 和 100% 负荷下，二冲程发动机模型预测的喷雾碰壁时刻与三维 CFD 结果的相对差异均低于 0.5%。

碰壁时刻的对比以 75% 和 100% 负荷下的三维流动仿真为参考。

### 研究方法

二冲程柴油机 · 准维建模 · 遗传算法 · 喷雾碰壁 · 计算流体力学

### 研究结果与原文出处

#### 喷雾碰壁

Shao 等（2026）报告，准维模型与三维 CFD 对喷雾碰壁时刻的预测在 75% 和 100% 负荷下的相对差异绝对值分别为 0.49% 和 0.14%。

表 4 · DOI 10.1177/14680874251364576

#### 仿真耗时

Shao 等（2026）的二冲程燃烧模型在 Intel Core i5-13400 处理器上模拟一个发动机循环耗时 0.2 秒。

0.2 秒指在文中指定的处理器上模拟一个发动机循环的计算耗时。

结论第 3 点 · DOI 10.1177/14680874251364576

[录用稿](https://zenodo.org/records/24920876)


## 船用柴油与甲醇双直喷发动机实时现象学燃烧模型的参数解耦标定

原刊题名  
Decoupling parameter calibration for real-time phenomenological combustion modeling of marine engines with dual direct injection of diesel and methanol

Long Liu, Weiyang Shao, Yuanheng Tang, Yang Wang, Lingchao Meng, Changzhao Jiang, Dai Liu

International Journal of Hydrogen Energy · 2026

书目信息来自作者校样，DOI 注册状态待核验。正式引用前请核对期刊记录。

### 实时仿真如何同时考虑柴油引燃和甲醇蒸发冷却？

在柴油与甲醇双直喷船用发动机中，柴油引燃为缸内混合气提供热量，甲醇蒸发则吸收热量。研究先用纯柴油模式的缸压标定柴油模型，再利用定容弹喷雾试验标定甲醇贯穿距。双燃料标定过程中保持这两组参数不变。在硬件在环测试中，最高缸压和总指示功与软件在环结果的相对差异均小于 0.01%。每次燃烧计算均在 10 毫秒的任务周期内完成。当两种物理过程的热效应相反时，仅依靠一条缸压曲线同时标定两者，容易混淆各自的影响。研究先用独立数据约束两个过程，再在喷油正时优化过程中测试耦合模型。

柴油与甲醇双直喷发动机在三个标定负荷下的最高缸压最大相对误差为 2.65%。喷油正时优化期间的最大任务耗时为 3.14 毫秒。

最高缸压结果对应三个标定负荷。3.14 毫秒是优化期间的最大任务耗时。书目信息取自作者校样。

### 研究方法

柴油与甲醇双燃料 · 分阶段标定 · 喷油正时优化 · 硬件在环测试

### 研究结果与原文出处

#### 标定精度

Liu 等（2026）在 25%、50% 和 75% 三个双燃料标定负荷下，得到的最高缸压最大相对误差为 2.65%。

比较对象为 25%、50% 和 75% 三个标定负荷，数据源为作者校样。

作者校样第 5 节

#### 实时测试

Liu 等（2026）在 ECU 与 HIL 联合测试中测得，周期为 10 毫秒的计算任务在优化期间最长耗时 3.14 毫秒，在 300 次重复模型计算中最长耗时 2.86 毫秒。

优化与重复计算是对 10 毫秒周期任务的两项独立测试，数据源为作者校样。

作者校样第 5 节及图 10

---

[网页版](https://weiyang-shao.github.io/zh.html) · [English](https://weiyang-shao.github.io/index.md) · [JSON](https://weiyang-shao.github.io/api/v1/zh/papers.json)

[AI 研究资料](https://weiyang-shao.github.io/api/ai/v1/zh/collection.json) · [OpenAPI](https://weiyang-shao.github.io/api/ai/v1/zh/openapi.json)

## 方法专题与证据

- [数字孪生的参数可辨识性与多解问题](https://weiyang-shao.github.io/guides/parameter-identifiability.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/parameter-identifiability.json) · 2026 年研究说明如何区分两类相互影响的退化来源。用五项输出偏差反推三个执行器参数的实例见 2025 年研究。
- [数字孪生中的传感器选择与参数估计](https://weiyang-shao.github.io/guides/sensor-sensitivity.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/sensor-sensitivity.json) · 这项试验支持讨论缺少某一测量信号会怎样改变特定参数的估计误差。对照结果见第 5.5 节和表 A.6。
- [数字孪生模型更新中的多目标优化](https://weiyang-shao.github.io/guides/model-updating.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/model-updating.json) · 该研究给出了利用多目标优化更新数字孪生模型的实例，并分别核验了参数估计与输出重构的精度。
- [如何验证简化物理模型对关键事件时刻的预测？](https://weiyang-shao.github.io/guides/event-time-validation.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/event-time-validation.json)

- [一次读取全部方法专题](https://weiyang-shao.github.io/api/ai/v1/zh/guides.json)

## 研究问题

- [船用发动机功率下降，能说明什么？](https://weiyang-shao.github.io/research/marine-engines.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/research/marine-engines.json)
- [数字孪生用于决策之前，应该先验证什么？](https://weiyang-shao.github.io/research/digital-twins.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/research/digital-twins.json)
- [故障诊断中的类型识别，与退化量估计有什么区别？](https://weiyang-shao.github.io/research/fault-diagnosis-and-degradation.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/research/fault-diagnosis-and-degradation.json)
- [数字孪生能为设备全生命周期优化提供什么？](https://weiyang-shao.github.io/research/lifecycle-optimization.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/research/lifecycle-optimization.json)

- [四个研究问题的合集](https://weiyang-shao.github.io/api/ai/v1/zh/research.json)

## 按关键词查证据

[中英文研究术语](https://weiyang-shao.github.io/api/ai/v1/zh/keywords.json)

这些中英文术语用于查找本站研究。研究方法关联原刊证据。概念对照和潜在应用只链接到相关解读，不能用作已经验证的结果。
