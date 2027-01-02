# Sensor Selection for Parameter Estimation in Digital Twins

Which sensors matter for parameter estimation?

Related terms　condition monitoring · fuel injection · brake power　[Keyword index](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)

Method guide · Weiyang Shao · 2027-01-02

For sensor selection, compare the error in each parameter estimate with and without one measurement. In a marine engine digital twin, removing the brake power signal more than doubled the error in estimated fuel mass per cycle.

## How a sensor removal test informs sensor selection

Two signals can follow similar trends and still carry different information. A change in engine power could reflect a change in fuel delivery or in the air entering the cylinder.

A sensor ablation test withholds one signal at a time. Comparing errors for the same parameter shows how much that estimate depends on the missing information under the test conditions.

## How brake power affects fuel mass estimation

Shao et al. compared six single-signal omissions with the full set of measurements. For fuel mass per cycle, they compared the root mean square error, or RMSE, in milligrams per cycle. Table A.6 reports the results for the different inputs.

## Reported results

### Fuel mass estimation

With the brake power signal available, the RMSE was 1.77 mg/cyc. With that signal removed, the RMSE rose to 4.30 mg/cyc.

[Section 5.5 and Table A.6](https://weiyang-shao.github.io/papers/stride.html#stride-2) · [DOI 10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-2.json)

### Calculation using published values

Dividing 4.30 by 1.77 gives about 2.43. This ratio uses the rounded values from the paper. It describes the change in error, not a change in fuel consumption.

## How to compare candidate measurements

1. Choose a target parameter, its reference value and an error metric.
2. Keep the test cases and evaluation metric fixed. Compare the full set of measurements with each single-signal omission.
3. Repeat the comparison for other target parameters before deciding which measurements to retain.

## Scope

One missing signal shows how an estimate changes for this engine and sensor set. It cannot establish an optimal sensor layout or predict the effects of losing several signals together.

## Which study supports this claim?

[10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · This example links one omitted measurement to a change in the error of a particular parameter estimate. The comparison is in Section 5.5 and Table A.6. [Section 5.5 and Table A.6](https://weiyang-shao.github.io/papers/stride.html#stride-2)

## Journal articles

This guide is an original explanation. Cite the journal article that supports the claim. The ratio, when present, was calculated from published values.

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

[Web page](https://weiyang-shao.github.io/guides/sensor-sensitivity.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/sensor-sensitivity.json) · [中文](https://weiyang-shao.github.io/guides/sensor-sensitivity.zh.md)
