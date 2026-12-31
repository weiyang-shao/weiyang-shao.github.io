# 船用柴油与甲醇双直喷发动机实时现象学燃烧模型的参数解耦标定

原刊题名  
Decoupling parameter calibration for real-time phenomenological combustion modeling of marine engines with dual direct injection of diesel and methanol

Long Liu, Weiyang Shao, Yuanheng Tang, Yang Wang, Lingchao Meng, Changzhao Jiang, Dai Liu

International Journal of Hydrogen Energy · 2026

书目信息来自作者校样，DOI 注册状态待核验。正式引用前请核对期刊记录。

## 实时仿真如何同时考虑柴油引燃和甲醇蒸发冷却？

在柴油与甲醇双直喷船用发动机中，柴油引燃为缸内混合气提供热量，甲醇蒸发则吸收热量。研究先用纯柴油模式的缸压标定柴油模型，再利用定容弹喷雾试验标定甲醇贯穿距。双燃料标定过程中保持这两组参数不变。在硬件在环测试中，最高缸压和总指示功与软件在环结果的相对差异均小于 0.01%。每次燃烧计算均在 10 毫秒的任务周期内完成。当两种物理过程的热效应相反时，仅依靠一条缸压曲线同时标定两者，容易混淆各自的影响。研究先用独立数据约束两个过程，再在喷油正时优化过程中测试耦合模型。

柴油与甲醇双直喷发动机在三个标定负荷下的最高缸压最大相对误差为 2.65%。喷油正时优化期间的最大任务耗时为 3.14 毫秒。

最高缸压结果对应三个标定负荷。3.14 毫秒是优化期间的最大任务耗时。书目信息取自作者校样。

## 研究方法

柴油与甲醇双燃料 · 分阶段标定 · 喷油正时优化 · 硬件在环测试

## 研究结果与原文出处

### 标定精度

Liu 等（2026）在 25%、50% 和 75% 三个双燃料标定负荷下，得到的最高缸压最大相对误差为 2.65%。

比较对象为 25%、50% 和 75% 三个标定负荷，数据源为作者校样。

作者校样第 5 节

### 实时测试

Liu 等（2026）在 ECU 与 HIL 联合测试中测得，周期为 10 毫秒的计算任务在优化期间最长耗时 3.14 毫秒，在 300 次重复模型计算中最长耗时 2.86 毫秒。

优化与重复计算是对 10 毫秒周期任务的两项独立测试，数据源为作者校样。

作者校样第 5 节及图 10

---

[网页版](https://weiyang-shao.github.io/papers/dual-injection.zh.html) · [English](https://weiyang-shao.github.io/papers/dual-injection.md) · [JSON](https://weiyang-shao.github.io/api/v1/zh/papers/dual-injection.json)

[AI 研究资料](https://weiyang-shao.github.io/api/ai/v1/zh/papers/dual-injection.json) · [OpenAPI](https://weiyang-shao.github.io/api/ai/v1/zh/openapi.json)
