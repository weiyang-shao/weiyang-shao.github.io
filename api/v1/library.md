# Weiyang Shao | Marine engine research

## Intelligent self-adaption of marine engine degradation based on a digital-twin model

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang

Energy Conversion and Management · 2025 · 341 · 119995

DOI [10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995)

### How can a digital twin distinguish fuel injection changes from valve timing changes?

For condition monitoring, a loss of engine power alone tells us little about which setting has changed. We built a digital twin of a four-stroke marine diesel engine from a calibrated thermodynamic model. A response surface model and a radial basis function network form a fast surrogate for the healthy engine. The search varies injection timing, fuel delivery per cycle and intake valve opening time. Researchers imposed the offsets in a high-fidelity engine model and tested how well the twin could reconstruct them. When several parameter changes produce similar outputs, a surrogate model can make repeated evaluations affordable. This study uses five output deviations as separate objectives in an NSGA-III search.

In 21 simulated degradation cases, a digital twin with NSGA-III estimated actuator offsets with errors below 4%. Errors in the predicted output deviations were below 0.9%.

The 21 actuator offsets were introduced into an engine model. The reported errors describe model-in-the-loop tests.

### Methods

Multi-objective optimization · Parameter identification · Response surface modeling · Radial basis functions · NSGA-III

### Findings and source locations

#### Model updating

Liu et al. (2025) estimated actuator offsets with errors below 4% across 21 simulated cases of single and combined degradation in a four-stroke marine engine.

Table 5, Section 4.3 and Section 5 (3) · DOI 10.1016/j.enconman.2025.119995

#### Output reconstruction

In the same 21 simulated cases, Liu et al. (2025) reported prediction errors below 0.9% for the deviations in engine outputs.

Section 4.4 and Section 5 (3) · DOI 10.1016/j.enconman.2025.119995

[Supplementary method note](https://zenodo.org/records/24922925)


## Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu

Energy Conversion and Management · 2026 · 363 · 121589

DOI [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589)

### How can a physics-informed digital twin separate two sources of degradation?

Valve wear and fuel injection changes can affect the same sensor signals. A physics-informed digital twin combines a polynomial model with a radial basis function neural network to approximate the response of a 16-cylinder marine diesel engine. A brief interruption of injection in one cylinder allows the twin to estimate four gas-exchange parameters first. When injection resumes, these estimates constrain injection timing and fuel mass estimation. For inverse problems with weakly identifiable parameters, the choice of measurement conditions matters. STRIDE changes the physical operating state before inversion, then uses Tikhonov regularization to carry information from one stage into the next.

A physics-informed digital twin separates valve and fuel injection changes. The two-stage estimate took about 15 ms on a hardware-in-the-loop platform.

The 15 ms value measures computation on the test platform. Establishing a steady operating point and switching injection take additional time.

### Methods

Inverse problems · Parameter identifiability · RBF neural networks · Tikhonov regularization · Sensor sensitivity

### Findings and source locations

#### Parameter estimation

Across 100 validation cases, Shao et al. (2026) reported root mean square errors of 0.011° of crank angle for injection timing and 1.771 mg per cycle for injected fuel mass.

The root mean square errors refer to fuel injection parameters across 100 validation cases in a 16-cylinder engine model.

Section 5.4 and Table A.5 · DOI 10.1016/j.enconman.2026.121589

#### Sensor availability

Removing the brake power signal increased the fuel mass estimation error from 1.77 to 4.30 mg per cycle in the STRIDE sensor sensitivity test of Shao et al. (2026). Both values are root mean square errors.

Six single-sensor removal scenarios were compared with an intact baseline. The fuel mass error reported here is for the case without brake power.

Section 5.5 and Table A.6 · DOI 10.1016/j.enconman.2026.121589

#### Computation time

Shao et al. (2026) measured about 15 ms for one two-stage STRIDE calculation on the real-time test platform. This timing covers computation, excluding the time needed to establish the operating conditions.

Sections 4.2 and 4.4, Table 3 · DOI 10.1016/j.enconman.2026.121589

[Supplementary method note](https://zenodo.org/records/24923019)


## Phenomenological combustion modeling with swirl effects of a two-stroke marine engine for digital twins

Weiyang Shao, Long Liu, Qian Xia, Yuchao Li, Dai Liu

International Journal of Engine Research · 2026 · 27(3) · 323-336

DOI [10.1177/14680874251364576](https://doi.org/10.1177/14680874251364576)

### How does cylinder swirl change the path of a fuel spray?

A digital twin of a large two-stroke marine diesel engine needs to track when fuel sprays reach the cylinder liner. We developed a phenomenological combustion model that follows the momentum transferred to the sprays by swirling air. Each spray is divided into zones to capture the different paths of the droplets. The model links droplet motion to fuel evaporation, ignition and heat release. We checked spray shape against optical chamber measurements and compared impingement timing with computational fluid dynamics simulations. One engine cycle took 0.2 seconds to simulate on the test processor. A reduced model is useful when it preserves the event that matters for the application. Here the event is first contact between the spray and the cylinder wall. A genetic algorithm calibrates the combustion model, and CFD provides an independent comparison for wall impact.

At 75% and 100% load, a two-stroke engine model predicted spray-wall impingement timing within 0.5% of the CFD reference.

The wall-impingement comparison uses a three-dimensional flow simulation as the reference at 75% and 100% load.

### Methods

Two-stroke diesel engines · Quasi-dimensional modeling · Genetic algorithms · Spray impingement · Computational fluid dynamics

### Findings and source locations

#### Spray impingement

Shao et al. (2026) reported absolute relative differences of 0.49% at 75% load and 0.14% at full load between quasi-dimensional and CFD estimates of spray-wall impingement timing.

Table 4 · DOI 10.1177/14680874251364576

#### Simulation cost

Shao et al. (2026) reported a computation time of 0.2 seconds per simulated engine cycle for their two-stroke combustion model on an Intel Core i5-13400 processor.

The 0.2 seconds corresponds to one simulated engine cycle on the reported processor.

Conclusions, point 3 · DOI 10.1177/14680874251364576

[Accepted manuscript](https://zenodo.org/records/24920876)


## Decoupling parameter calibration for real-time phenomenological combustion modeling of marine engines with dual direct injection of diesel and methanol

Long Liu, Weiyang Shao, Yuanheng Tang, Yang Wang, Lingchao Meng, Changzhao Jiang, Dai Liu

International Journal of Hydrogen Energy · 2026

DOI 10.1016/j.ijhydene.2026.159181 (author proof, registration pending verification)

### How can a real-time simulation account for both diesel ignition and methanol cooling?

Diesel pilot combustion heats the cylinder charge while methanol evaporation cools it. For a marine engine with dual direct injection, we used cylinder pressure in diesel mode to calibrate the pilot fuel model. Optical measurements in a constant-volume chamber constrained methanol spray penetration. We held both parameter sets fixed during dual-fuel calibration. In hardware-in-the-loop tests, peak pressure and gross indicated work differed by less than 0.01% from software-in-the-loop results. Every combustion calculation finished within the 10 ms task period. When two physical processes have opposing thermal effects, fitting both to one pressure trace can obscure their contributions. The study first constrains each process with separate data. It then tests the coupled model during injection timing optimization.

At three diesel–methanol calibration loads, the maximum relative error in peak cylinder pressure was 2.65%. The longest task during injection timing optimization took 3.14 ms.

The peak pressure result covers three calibration loads. The 3.14 ms maximum was recorded during optimization. Bibliographic details come from the author proof.

### Methods

Diesel–methanol dual fuel · Staged calibration · Injection timing optimization · Hardware-in-the-loop testing

### Findings and source locations

#### Calibration accuracy

Liu et al. (2026) reported a maximum relative error of 2.65% in peak cylinder pressure at the three dual-fuel calibration loads of 25%, 50% and 75%.

The comparison used the 25%, 50% and 75% loads for calibration. Source is the author proof.

Author proof, Section 5 · DOI 10.1016/j.ijhydene.2026.159181

#### Real-time testing

In the ECU–HIL tests of Liu et al. (2026), the 10 ms task had a maximum execution time of 3.14 ms during optimization and 2.86 ms across 300 repeated model calculations.

The optimization and repeated calculations are separate tests of the 10 ms task. Source is the author proof.

Author proof, Section 5 and Figure 10 · DOI 10.1016/j.ijhydene.2026.159181


## Virtual Sensing of Combustion States in a Marine Engine via Multi-Source Fusion Method

Li Huang, Maochen Men, Dai Liu, Liwei Li, Weiyang Shao, Wenzheng Zhang, Liang Zheng, Gang Shen, Yangqian Meng

Applied Sciences · 2026 · 16(24) · 12489

DOI [10.3390/app162412489](https://doi.org/10.3390/app162412489)

### How can sensor fusion improve cylinder pressure reconstruction?

A thermodynamic model uses a Wiebe function to predict the pressure trace. Particle swarm optimization calibrates its combustion parameters, and a neural network estimates them for each operating point. A second estimate comes from simulated instantaneous torque. The study compares the fused estimate with both individual methods at 15 simulated operating conditions. All conditions use the same engine type at 750 rpm. The fusion step operates on two estimates of the same pressure state. An adaptive Kalman filter revises their relative weights at each crank angle. The comparison uses simulated torque at rated speed, with no added sensor noise.

Across 15 simulated conditions, sensor fusion reduced mean squared pressure error by 76% relative to the combustion model and 61% relative to torque-based reconstruction.

All 15 validation conditions used simulated torque at 750 rpm for the same engine type without added sensor noise.

### Methods

Virtual sensing · Particle swarm optimization · Neural networks · Adaptive Kalman filtering · Cylinder pressure reconstruction

### Findings and source locations

#### State estimation

Huang et al. (2026) combined a combustion model and simulated torque signals. Across 15 validation conditions, mean squared cylinder pressure error fell by 76% relative to the model alone and 61% relative to torque reconstruction alone.

Tables 6, 7 and 9, Section 5 · DOI 10.3390/app162412489

#### Cycle time

At 750 rpm, Huang et al. (2026) reported a mean simulation runtime of 131 ms for the combined estimation method, compared with an engine cycle duration of 160 ms.

Table 9 and Section 5 · DOI 10.3390/app162412489


# 邵伟洋 | 船舶发动机研究

## Intelligent self-adaption of marine engine degradation based on a digital-twin model

基于数字孪生模型的船舶发动机退化智能自适应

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


## Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems

融合物理信息的混合数字孪生与船舶推进系统多源退化解耦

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


## Phenomenological combustion modeling with swirl effects of a two-stroke marine engine for digital twins

面向数字孪生的二冲程船用发动机缸内涡流与现象学燃烧建模

Weiyang Shao, Long Liu, Qian Xia, Yuchao Li, Dai Liu

International Journal of Engine Research · 2026 · 27(3) · 323-336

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


## Decoupling parameter calibration for real-time phenomenological combustion modeling of marine engines with dual direct injection of diesel and methanol

船用柴油与甲醇双直喷发动机实时现象学燃烧模型的参数解耦标定

Long Liu, Weiyang Shao, Yuanheng Tang, Yang Wang, Lingchao Meng, Changzhao Jiang, Dai Liu

International Journal of Hydrogen Energy · 2026

DOI 10.1016/j.ijhydene.2026.159181（作者校样，注册状态待核实）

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

作者校样第 5 节 · DOI 10.1016/j.ijhydene.2026.159181

#### 实时测试

Liu 等（2026）在 ECU 与 HIL 联合测试中测得，周期为 10 毫秒的计算任务在优化期间最长耗时 3.14 毫秒，在 300 次重复模型计算中最长耗时 2.86 毫秒。

优化与重复计算是对 10 毫秒周期任务的两项独立测试，数据源为作者校样。

作者校样第 5 节及图 10 · DOI 10.1016/j.ijhydene.2026.159181


## Virtual Sensing of Combustion States in a Marine Engine via Multi-Source Fusion Method

基于多源信息融合的船舶发动机燃烧状态虚拟感知

Li Huang, Maochen Men, Dai Liu, Liwei Li, Weiyang Shao, Wenzheng Zhang, Liang Zheng, Gang Shen, Yangqian Meng

Applied Sciences · 2026 · 16(24) · 12489

DOI [10.3390/app162412489](https://doi.org/10.3390/app162412489)

### 多源信息融合如何提高缸压重构精度？

热力学模型采用韦伯函数预测缸压曲线。研究先用粒子群优化标定燃烧参数，再用神经网络估计各运行工况对应的参数。另一条路径利用仿真瞬时扭矩重构缸压。研究在 15 个仿真验证工况下，将融合估计与两种单独的方法进行对比。验证采用同一机型，转速为 750 r/min。两条路径都估计同一个缸压状态。自适应卡尔曼滤波器在各曲轴转角处更新两种估计的相对权重。研究采用额定转速下的仿真扭矩信号，未额外加入传感器噪声。

在 15 个仿真工况下，融合两种估计后，缸压均方误差较单独采用燃烧模型和扭矩反演分别降低 76% 和 61%。

15 个验证工况均基于同一机型在 750 r/min 下的仿真扭矩，未额外加入传感器噪声。

### 研究方法

虚拟感知 · 粒子群优化 · 神经网络 · 自适应卡尔曼滤波 · 缸压重构

### 研究结果与原文出处

#### 状态估计

Huang 等（2026）将燃烧模型与仿真扭矩信号结合。在 15 个验证工况中，融合后的缸压均方误差较燃烧模型和扭矩反演分别降低 76% 和 61%。

表 6、7、9 及第 5 节 · DOI 10.3390/app162412489

#### 循环耗时

在 750 r/min 下，Huang 等（2026）报告的融合估计平均仿真耗时为 131 毫秒，对应的发动机循环时长为 160 毫秒。

表 9 及第 5 节 · DOI 10.3390/app162412489
