# Weiyang Shao | Digital twins and condition monitoring

When equipment performance declines, which parameters have changed, and by how much? I use digital twins and multi-objective optimization to estimate these changes. I study marine engines and model fuel sprays and combustion.

Four studies by Weiyang Shao and coauthors. Three have registered DOIs. One record is based on an author proof. Method notes are linked separately.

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

First published online on 18 October 2025. Cite the 2026 issue.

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

The bibliographic details come from the author proof. DOI registration has not been verified. Check the journal record before citing.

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

Author proof, Section 5

#### Real-time testing

In the ECU–HIL tests of Liu et al. (2026), the 10 ms task had a maximum execution time of 3.14 ms during optimization and 2.86 ms across 300 repeated model calculations.

The optimization and repeated calculations are separate tests of the 10 ms task. Source is the author proof.

Author proof, Section 5 and Figure 10

---

[Web page](https://weiyang-shao.github.io/) · [中文](https://weiyang-shao.github.io/zh.md) · [JSON](https://weiyang-shao.github.io/api/v1/en/papers.json)

[Research data for AI](https://weiyang-shao.github.io/api/ai/v1/en/collection.json) · [OpenAPI](https://weiyang-shao.github.io/api/ai/v1/en/openapi.json)

## Methods and evidence

- [Parameter Identifiability and Equifinality in Digital Twins](https://weiyang-shao.github.io/guides/parameter-identifiability.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/parameter-identifiability.json) · The 2026 study supports an example of separating two coupled sources of degradation. The 2025 study describes how to estimate three actuator offsets from five output deviations.
- [Sensor Selection for Parameter Estimation in Digital Twins](https://weiyang-shao.github.io/guides/sensor-sensitivity.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/sensor-sensitivity.json) · This example links one omitted measurement to a change in the error of a particular parameter estimate. The comparison is in Section 5.5 and Table A.6.
- [Multi-Objective Optimization for Digital Twin Model Updating](https://weiyang-shao.github.io/guides/model-updating.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/model-updating.json) · The study provides an example of using multi-objective optimization for digital twin model updating. Its separate checks distinguish the accuracy of parameter estimates from the accuracy of reconstructed outputs.
- [How can a simplified physics model be checked against a reference event time?](https://weiyang-shao.github.io/guides/event-time-validation.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/event-time-validation.json)

- [Read all method guides](https://weiyang-shao.github.io/api/ai/v1/en/guides.json)

## Research questions

- [What can a drop in marine engine power tell us?](https://weiyang-shao.github.io/research/marine-engines.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/research/marine-engines.json)
- [What should a digital twin get right before it can inform a decision?](https://weiyang-shao.github.io/research/digital-twins.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/research/digital-twins.json)
- [How does fault classification differ from estimating degradation?](https://weiyang-shao.github.io/research/fault-diagnosis-and-degradation.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/research/fault-diagnosis-and-degradation.json)
- [What can a digital twin contribute to lifecycle optimization?](https://weiyang-shao.github.io/research/lifecycle-optimization.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/research/lifecycle-optimization.json)

- [All four questions](https://weiyang-shao.github.io/api/ai/v1/en/research.json)

## Find evidence by keyword

[Bilingual research terms](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)

These are bilingual terms for finding research on this site. A study method links to published evidence. Comparisons and possible applications point to explanatory pages and do not represent validated outcomes.
