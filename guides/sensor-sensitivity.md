# Which parameter estimates suffer when one sensor is unavailable?

Method guide · Weiyang Shao · 2027-01-02

Measure the change in error for each estimated parameter after removing one signal. In a marine engine test, removing brake power increased the error in estimated fuel mass per cycle to about 2.43 times its original value.

## A sensor can matter more for one parameter

A measurement may look redundant because another signal follows the same trend. Its value for an inverse problem depends on whether it helps separate changes in the parameters of interest.

Consider two possible causes of a change in power. The engine may receive less fuel, or it may exchange less air. A set of remaining sensors can still describe overall operation while providing less information about the fuel quantity.

## A comparison with one signal removed

The STRIDE study compared parameter estimates from the reference sensor set with estimates obtained after withholding individual signals. For fuel mass per cycle, the comparison uses root mean square error, or RMSE, in milligrams per cycle. Both values refer to the same estimated quantity.

## Reported results

### Fuel mass estimation

With the brake power signal available, the RMSE was 1.77 mg/cyc. With that signal removed, the RMSE rose to 4.30 mg/cyc.

[Section 5.5 and Table A.6](https://weiyang-shao.github.io/papers/stride.html#stride-2) · [DOI 10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-2.json)

### Calculation using published values

Dividing 4.30 by 1.77 gives about 2.43. This ratio uses the rounded values from the paper. It describes the change in error, not a change in fuel consumption.

## How to assess a sensor set

1. Choose the parameter that matters for the decision and define a reference measurement for it.
2. Keep the evaluation cases and error metric fixed. Remove one signal at a time and recompute the error for each parameter.
3. Inspect both the absolute errors and their ratio. A large ratio can arise from a small baseline error.

## Scope

This comparison isolates one missing input under the reported test conditions. A biased signal, simultaneous sensor losses and different machines require separate checks. The result alone cannot establish an optimal sensor layout.

## Journal articles

This guide is an original explanation. Cite the journal article that supports the claim. The ratio, when present, was calculated from published values.

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

[Web page](https://weiyang-shao.github.io/guides/sensor-sensitivity.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/sensor-sensitivity.json) · [中文](https://weiyang-shao.github.io/guides/sensor-sensitivity.zh.md)
