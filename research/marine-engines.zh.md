# 船用发动机功率下降，能说明什么？

功率下降表明发动机的输出发生了变化。要区分变化来源，还需要对不同成因反应不同的测量值。要解释油束在缸内如何运动，则需要描述缸内流动的模型。

相关术语　喷雾碰壁时刻 · 退化参数估计 · 准维喷雾建模　[关键词索引](https://weiyang-shao.github.io/api/ai/v1/zh/keywords.json)

设想同一负荷下有两条观察。轴系测量显示功率低于预期，气缸模型又预测喷雾会比预期更晚到达缸套。两条观察对应不同的物理尺度。若要建立二者之间的联系，就需要分别核对整机和缸内过程的证据。

## 三个参数的变化能解释观测到的输出吗？

Liu 等在四冲程发动机模型中，把喷油正时、循环喷油量和进气阀开启时刻作为待估参数，同时比较五项输出偏差。模拟中设定的已知变化量可用来独立核验反演结果。

## 换气和喷油的影响会相互掩盖吗？

STRIDE 研究利用两种喷油状态下的观测差异。第一阶段先估计换气参数，第二阶段再用这些估计值约束喷油正时与循环喷油量的反演。

## 喷雾什么时候接触缸套？

二冲程发动机研究跟踪旋转气流如何改变油束不同区域的运动方向，并用三维流动仿真结果对比碰壁时刻。单凭轴功率无法确定这一缸内事件发生的时刻。

## 如何解释证据

先明确要解释的物理量。研究功率偏差，需要可比的参考工况。研究喷雾碰壁时刻，需要统一接触定义和计时起点。

三篇论文采用的模型与试验不同。不能将各自的结果拼成同一条实测因果链，也无法仅凭一次功率下降确定应采取哪种维护措施。

### 模型更新

Liu 等（2025）在四冲程船用发动机的 21 个单项及复合退化仿真工况中，将执行器偏移量的预测误差控制在 4% 以内。

21 个偏移工况在发动机模型中构造。误差反映模型在环测试的结果。

[表 5、第 4.3 节、第 5 节第 3 点](https://weiyang-shao.github.io/papers/adaptive-twin.zh.html#adaptive-twin-1) · [10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/adaptive-twin-1.json)

### 参数估计

Shao 等（2026）在 100 个验证工况下得到的喷油正时均方根误差为 0.011 °CA，循环喷油量均方根误差为 1.771 mg/cyc。

该误差针对 16 缸发动机模型在 100 个验证工况中的喷油参数估计。

[第 5.4 节、表 A.5](https://weiyang-shao.github.io/papers/stride.zh.html#stride-1) · [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/stride-1.json)

### 喷雾碰壁

Shao 等（2026）报告，准维模型与三维 CFD 对喷雾碰壁时刻的预测在 75% 和 100% 负荷下的相对差异绝对值分别为 0.49% 和 0.14%。

碰壁时刻的对比以 75% 和 100% 负荷下的三维流动仿真为参考。

[表 4](https://weiyang-shao.github.io/papers/swirl.zh.html#swirl-1) · [10.1177/14680874251364576](https://doi.org/10.1177/14680874251364576) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/evidence/swirl-1.json)

## 原刊论文

本页为原创问题解读。引用定量结果时请核对原刊论文。举例和决策问题用于说明方法。

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

Weiyang Shao, Long Liu, Qian Xia, Yuchao Li, Dai Liu. [Phenomenological combustion modeling with swirl effects of a two-stroke marine engine for digital twins](https://doi.org/10.1177/14680874251364576). International Journal of Engine Research 27, 323-336 (2026). DOI 10.1177/14680874251364576.


## 相关方法专题

- [增加一个观测工况，怎样改善参数可辨识性？](https://weiyang-shao.github.io/guides/parameter-identifiability.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/parameter-identifiability.json)
- [如何验证简化物理模型对关键事件时刻的预测？](https://weiyang-shao.github.io/guides/event-time-validation.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/guides/event-time-validation.json)

[对应页面](https://weiyang-shao.github.io/research/marine-engines.zh.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/zh/research/marine-engines.json) · [English](https://weiyang-shao.github.io/research/marine-engines.md)
