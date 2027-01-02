# What should a digital twin get right before it can inform a decision?

Start with the decision. A model used to reconstruct a parameter needs a reference value for that parameter. A model used to predict a physical event needs a reference time for that event. Matching a measured output alone cannot settle both questions.

Related terms　parameter identifiability · multi-objective optimization · sensor selection　[Keyword index](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)

Suppose a digital twin reproduces yesterday’s measurements after an update. The same update might be used to track wear, estimate an unmeasured input or predict the next physical event. Each use calls for a different check. The examples below show how to choose one.

## The model fits the observations. Are its parameters right?

Introduce known parameter changes in a simulation and estimate them from the resulting measurements. Compare estimates with imposed changes. Also compare outputs with their own reference. The two error measures can differ even when the same cases are used.

## Would the estimate survive a missing measurement?

Remove one signal from a fixed validation set and calculate the error again. Keep the target quantity, units and test cases unchanged. An input with little effect on one estimate may still be important to another.

## Can the model predict the right event within the time available?

Report the difference in event time against a named reference and report computing time separately. Meeting a runtime budget says little about timing accuracy. For an online application, acquisition and settling time also matter.

## How to use the evidence

A useful validation statement names the target, reference and operating range. It should also state which measurements will actually be available at the moment of use.

These are choices for designing a validation study. The numerical evidence comes from marine engines. A different asset needs new reference data, tests and acceptance limits.

### Output reconstruction

In the same 21 simulated cases, Liu et al. (2025) reported prediction errors below 0.9% for the deviations in engine outputs.

The 21 actuator offsets were introduced into an engine model. The reported errors describe model-in-the-loop tests.

[Section 4.4 and Section 5 (3)](https://weiyang-shao.github.io/papers/adaptive-twin.html#adaptive-twin-2) · [10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/adaptive-twin-2.json)

### Sensor availability

Removing the brake power signal increased the fuel mass estimation error from 1.77 to 4.30 mg per cycle in the STRIDE sensor sensitivity test of Shao et al. (2026). Both values are root mean square errors.

Six single-sensor removal scenarios were compared with an intact baseline. The fuel mass error reported here is for the case without brake power.

[Section 5.5 and Table A.6](https://weiyang-shao.github.io/papers/stride.html#stride-2) · [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-2.json)

### Simulation cost

Shao et al. (2026) reported a computation time of 0.2 seconds per simulated engine cycle for their two-stroke combustion model on an Intel Core i5-13400 processor.

The 0.2 seconds corresponds to one simulated engine cycle on the reported processor.

[Conclusions, point 3](https://weiyang-shao.github.io/papers/swirl.html#swirl-2) · [10.1177/14680874251364576](https://doi.org/10.1177/14680874251364576) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/swirl-2.json)

## Original papers

This page explains research questions. Cite the journal articles for the reported results. The examples and decision questions are explanatory.

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

Weiyang Shao, Long Liu, Qian Xia, Yuchao Li, Dai Liu. [Phenomenological combustion modeling with swirl effects of a two-stroke marine engine for digital twins](https://doi.org/10.1177/14680874251364576). International Journal of Engine Research 27, 323-336 (2026). DOI 10.1177/14680874251364576.

## Independent background

- [NIST · Digital twins](https://www.nist.gov/digital-twins) Background on digital twins and their uses in manufacturing.

## Related method guides

- [Can a digital twin fit the outputs but miss the parameters?](https://weiyang-shao.github.io/guides/model-updating.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/model-updating.json)
- [Which sensors matter for parameter estimation?](https://weiyang-shao.github.io/guides/sensor-sensitivity.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/sensor-sensitivity.json)
- [How can a second operating condition improve parameter identifiability?](https://weiyang-shao.github.io/guides/parameter-identifiability.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/parameter-identifiability.json)
- [How can a simplified physics model be checked against a reference event time?](https://weiyang-shao.github.io/guides/event-time-validation.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/event-time-validation.json)

[Original page](https://weiyang-shao.github.io/research/digital-twins.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/research/digital-twins.json) · [中文](https://weiyang-shao.github.io/research/digital-twins.zh.md)
