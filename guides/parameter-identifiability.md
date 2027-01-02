# Parameter Identifiability and Equifinality in Digital Twins

How can a second operating condition improve parameter identifiability?

Related terms　degradation parameter estimation · multi-source degradation decoupling · physics-informed digital twin　[Keyword index](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)

Method guide · Weiyang Shao · 2027-01-02

Choose a condition that weakens one of the competing effects. In a marine engine study, this let the researchers estimate gas exchange changes first and then use those estimates to distinguish changes in fuel injection.

## How equifinality affects an inverse problem

A drop in shaft power can reflect a change in valve timing, fuel delivery or both. A digital twin poses an inverse problem when it uses measured outputs to infer which parameters changed.

Different parameter combinations can produce nearly the same readings. This is a form of equifinality. A small output error alone cannot tell the researcher which combination is physically plausible.

## Separating two sources of degradation in a marine engine

Liu et al. estimated three actuator offsets from five output deviations. Shao et al. studied coupled changes in a 16-cylinder engine model. They used observations with injection interrupted in the target cylinder to estimate four gas exchange parameters. After injection resumed, they used Tikhonov regularization to constrain estimates of injection timing and fuel mass per cycle.

## Reported results

### Estimation accuracy

Across 100 validation cases, the root mean square error was 0.011° of crank angle for injection timing and 1.771 mg per cycle for fuel mass.

[Section 5.4 and Table A.5](https://weiyang-shao.github.io/papers/stride.html#stride-1) · [DOI 10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-1.json)

### Computation time

One two-stage calculation took about 15 ms on the hardware-in-the-loop platform. Establishing steady conditions and switching injection required additional time.

[Sections 4.2 and 4.4, Table 3](https://weiyang-shao.github.io/papers/stride.html#stride-3) · [DOI 10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-3.json)

## How to assess the value of a second condition

1. Identify the parameter changes that have similar effects on the available measurements.
2. Compare their effects under a second condition that the equipment can safely sustain.
3. Where reference values exist, check the individual parameter errors as well as the output errors.

## Scope

The two-stage result applies to the tested engine model and operating conditions. It does not establish a unique inverse solution for every parameter combination.

## Which study supports this claim?

[10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · Using a second operating condition to separate valve and injection changes. [Section 5.4 and Table A.5](https://weiyang-shao.github.io/papers/stride.html#stride-1) · [Sections 4.2 and 4.4, Table 3](https://weiyang-shao.github.io/papers/stride.html#stride-3)

[10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · Estimating three actuator offsets from five output deviations. [Table 5, Section 4.3 and Section 5 (3)](https://weiyang-shao.github.io/papers/adaptive-twin.html#adaptive-twin-1)

## Journal articles

This guide is an original explanation. Cite the journal article that supports the claim. The ratio, when present, was calculated from published values.

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

[Web page](https://weiyang-shao.github.io/guides/parameter-identifiability.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/parameter-identifiability.json) · [中文](https://weiyang-shao.github.io/guides/parameter-identifiability.zh.md)
