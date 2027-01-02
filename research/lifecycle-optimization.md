# What can a digital twin contribute to lifecycle optimization?

A digital twin can estimate the present condition of equipment. A decision about when to maintain or replace it also needs a forecast, evidence about the effect of each action and a cost comparison over a common period.

Related terms　predictive maintenance · prognostics and health management · lifecycle cost　[Keyword index](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)

In prognostics and health management, predictive maintenance depends on how fast the condition changes. Estimating the present deviation supplies a starting point for that forecast.

Two machines may have the same estimated parameter shift today. One may soon enter a high-load period. The other may have a planned shutdown next week. An identical state estimate can therefore lead to different decisions. The comparison below is an illustration of the decision process.

## What is known at the decision date?

State the estimated change, its units, the reference condition and the measurement set. Sensor sensitivity matters because a missing signal can change the uncertainty of an estimate. The two engine studies contribute evidence at this step.

## How will the condition change under different actions?

Compare future operating scenarios over a common horizon. A forecast needs evidence about how degradation evolves and how maintenance changes that trajectory. A single measurement or a fast calculation cannot establish the rate of change.

## When would an intervention be preferable?

Specify the alternatives and constraints, then compare maintenance, downtime and operating costs on the same basis. Test whether the preferred action changes when future loads, costs or the current estimate vary. An independent lifecycle study is linked below.

## How to use the evidence

Identify the first missing piece of evidence before optimizing a schedule. If only the present state has been validated, report that state and its uncertainty separately from a proposed maintenance decision.

These two ECM studies supply examples of condition estimation. Neither establishes a remaining useful life forecast, an optimal replacement interval, lifecycle cost savings or an environmental life cycle assessment.

### Sensor availability

Removing the brake power signal increased the fuel mass estimation error from 1.77 to 4.30 mg per cycle in the STRIDE sensor sensitivity test of Shao et al. (2026). Both values are root mean square errors.

Six single-sensor removal scenarios were compared with an intact baseline. The fuel mass error reported here is for the case without brake power.

[Section 5.5 and Table A.6](https://weiyang-shao.github.io/papers/stride.html#stride-2) · [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-2.json)

### Computation time

Shao et al. (2026) measured about 15 ms for one two-stage STRIDE calculation on the real-time test platform. This timing covers computation, excluding the time needed to establish the operating conditions.

The 15 ms value measures computation on the test platform. Establishing a steady operating point and switching injection take additional time.

[Sections 4.2 and 4.4, Table 3](https://weiyang-shao.github.io/papers/stride.html#stride-3) · [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-3.json)

### Model updating

Liu et al. (2025) estimated actuator offsets with errors below 4% across 21 simulated cases of single and combined degradation in a four-stroke marine engine.

The 21 actuator offsets were introduced into an engine model. The reported errors describe model-in-the-loop tests.

[Table 5, Section 4.3 and Section 5 (3)](https://weiyang-shao.github.io/papers/adaptive-twin.html#adaptive-twin-1) · [10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/adaptive-twin-1.json)

## Original papers

This page explains research questions. Cite the journal articles for the reported results. The examples and decision questions are explanatory.

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

## Independent background

- [NIST · Economics of Digital Twins](https://www.nist.gov/publications/economics-digital-twins-costs-benefits-and-economic-decision-making) A separate treatment of the costs and benefits of investing in a digital twin.
- [Reliability Engineering & System Safety · 112957](https://www.sciencedirect.com/science/article/pii/S0951832026007672) An independent example of jointly selecting components, grouping maintenance and optimizing economic life.

## Related method guides

- [Which sensors matter for parameter estimation?](https://weiyang-shao.github.io/guides/sensor-sensitivity.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/sensor-sensitivity.json)
- [Can a digital twin fit the outputs but miss the parameters?](https://weiyang-shao.github.io/guides/model-updating.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/model-updating.json)
- [How can a second operating condition improve parameter identifiability?](https://weiyang-shao.github.io/guides/parameter-identifiability.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/parameter-identifiability.json)

[Original page](https://weiyang-shao.github.io/research/lifecycle-optimization.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/research/lifecycle-optimization.json) · [中文](https://weiyang-shao.github.io/research/lifecycle-optimization.zh.md)
