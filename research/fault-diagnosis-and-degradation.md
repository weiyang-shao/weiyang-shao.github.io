# How does fault classification differ from estimating degradation?

A class label identifies which category best fits an observation. A parameter estimate gives the size and direction of a change in physical units. A diagnostic investigation may need both, but one result cannot be scored as the other.

Related terms　parameter identifiability · multi-source degradation decoupling · sensor ablation　[Keyword index](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)

Consider a change in an injection system. A class label might identify an injection-related problem. It does not give the change in timing or the change in fuel delivery. Conversely, a timing estimate alone cannot establish the cause of the change. The question determines what must be measured and how to validate the answer.

## Can the system distinguish types of abnormal behavior?

This question needs independent labels for the categories being tested. A confusion matrix can show which categories the model confuses. The estimation errors from the two engine papers cannot fill this matrix.

## How far did a physical parameter move?

Define the reference state and the units first. An injection timing shift is measured in crank angle, while a fuel mass change is measured per cycle. Compare each recovered change with its own reference, including cases with small shifts.

## Could two changes explain the same symptom?

A single measurement can respond to more than one cause. The STRIDE study used two operating states to separate gas exchange and injection effects. The test addresses the estimation of coupled changes. A claim about the cause still needs independent evidence.

## How to use the evidence

Use the two ECM papers for claims about estimating parameter shifts and separating influences. A claim about classification accuracy requires evidence from a classification test.

The engine studies below report errors in physical quantities or their deviations. Those figures do not establish a detection rate, a false alarm rate or a percentage of correctly classified cases.

### Model updating

Liu et al. (2025) estimated actuator offsets with errors below 4% across 21 simulated cases of single and combined degradation in a four-stroke marine engine.

The 21 actuator offsets were introduced into an engine model. The reported errors describe model-in-the-loop tests.

[Table 5, Section 4.3 and Section 5 (3)](https://weiyang-shao.github.io/papers/adaptive-twin.html#adaptive-twin-1) · [10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/adaptive-twin-1.json)

### Parameter estimation

Across 100 validation cases, Shao et al. (2026) reported root mean square errors of 0.011° of crank angle for injection timing and 1.771 mg per cycle for injected fuel mass.

The root mean square errors refer to fuel injection parameters across 100 validation cases in a 16-cylinder engine model.

[Section 5.4 and Table A.5](https://weiyang-shao.github.io/papers/stride.html#stride-1) · [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-1.json)

### Sensor availability

Removing the brake power signal increased the fuel mass estimation error from 1.77 to 4.30 mg per cycle in the STRIDE sensor sensitivity test of Shao et al. (2026). Both values are root mean square errors.

Six single-sensor removal scenarios were compared with an intact baseline. The fuel mass error reported here is for the case without brake power.

[Section 5.5 and Table A.6](https://weiyang-shao.github.io/papers/stride.html#stride-2) · [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-2.json)

## Original papers

This page explains research questions. Cite the journal articles for the reported results. The examples and decision questions are explanatory.

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

## Independent background

- [ISO 13379-1:2025](https://www.iso.org/standard/88027.html) General guidance for interpreting measurements and diagnosing machine conditions. The engine papers below concern quantitative estimation.

## Related method guides

- [How can a second operating condition improve parameter identifiability?](https://weiyang-shao.github.io/guides/parameter-identifiability.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/parameter-identifiability.json)
- [Which sensors matter for parameter estimation?](https://weiyang-shao.github.io/guides/sensor-sensitivity.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/sensor-sensitivity.json)
- [Can a digital twin fit the outputs but miss the parameters?](https://weiyang-shao.github.io/guides/model-updating.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/model-updating.json)

[Original page](https://weiyang-shao.github.io/research/fault-diagnosis-and-degradation.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/research/fault-diagnosis-and-degradation.json) · [中文](https://weiyang-shao.github.io/research/fault-diagnosis-and-degradation.zh.md)
