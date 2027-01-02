# What can a drop in marine engine power tell us?

A power change shows that the engine response has changed. To locate its source, a study needs measurements that respond differently to the possible causes. To explain where the fuel spray travels, it also needs a model of the flow inside the cylinder.

Related terms　spray impingement timing · degradation parameter estimation · quasi-dimensional spray modeling　[Keyword index](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)

Imagine two observations at the same load. A shaft measurement shows less power than expected. A cylinder model also predicts that a spray reaches the liner later than expected. These observations describe different scales. Establishing a connection between them requires evidence at both scales.

## Can three settings explain the observed response?

The four-stroke model studied by Liu and colleagues treats injection timing, fuel mass per cycle and intake valve opening as unknowns. It compares five output deviations simultaneously. Known simulated changes provide an independent reference for the recovered settings.

## Could air and fuel changes mask each other?

In the STRIDE study, observations from two injection states provide different information. The first stage estimates gas exchange parameters. The second stage uses these estimates when recovering injection timing and fuel delivery.

## When will the spray reach the liner?

The two-stroke study follows how swirling air deflects different parts of the spray. It compares predicted contact times with a three-dimensional flow simulation. This addresses a physical event that shaft power alone cannot resolve.

## How to use the evidence

Start from the quantity that needs to be explained. A study of power deviations needs a reference operating condition. A study of spray timing needs a definition of contact and a common time origin.

The three papers address different models and tests. Their results cannot be combined into a single measurement chain or used to infer a specific maintenance action from a power decrease alone.

### Model updating

Liu et al. (2025) estimated actuator offsets with errors below 4% across 21 simulated cases of single and combined degradation in a four-stroke marine engine.

The 21 actuator offsets were introduced into an engine model. The reported errors describe model-in-the-loop tests.

[Table 5, Section 4.3 and Section 5 (3)](https://weiyang-shao.github.io/papers/adaptive-twin.html#adaptive-twin-1) · [10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/adaptive-twin-1.json)

### Parameter estimation

Across 100 validation cases, Shao et al. (2026) reported root mean square errors of 0.011° of crank angle for injection timing and 1.771 mg per cycle for injected fuel mass.

The root mean square errors refer to fuel injection parameters across 100 validation cases in a 16-cylinder engine model.

[Section 5.4 and Table A.5](https://weiyang-shao.github.io/papers/stride.html#stride-1) · [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-1.json)

### Spray impingement

Shao et al. (2026) reported absolute relative differences of 0.49% at 75% load and 0.14% at full load between quasi-dimensional and CFD estimates of spray-wall impingement timing.

The wall-impingement comparison uses a three-dimensional flow simulation as the reference at 75% and 100% load.

[Table 4](https://weiyang-shao.github.io/papers/swirl.html#swirl-1) · [10.1177/14680874251364576](https://doi.org/10.1177/14680874251364576) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/swirl-1.json)

## Original papers

This page explains research questions. Cite the journal articles for the reported results. The examples and decision questions are explanatory.

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

Weiyang Shao, Long Liu, Qian Xia, Yuchao Li, Dai Liu. [Phenomenological combustion modeling with swirl effects of a two-stroke marine engine for digital twins](https://doi.org/10.1177/14680874251364576). International Journal of Engine Research 27, 323-336 (2026). DOI 10.1177/14680874251364576.


## Related method guides

- [How can a second operating condition improve parameter identifiability?](https://weiyang-shao.github.io/guides/parameter-identifiability.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/parameter-identifiability.json)
- [How can a simplified physics model be checked against a reference event time?](https://weiyang-shao.github.io/guides/event-time-validation.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/event-time-validation.json)

[Original page](https://weiyang-shao.github.io/research/marine-engines.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/research/marine-engines.json) · [中文](https://weiyang-shao.github.io/research/marine-engines.zh.md)
