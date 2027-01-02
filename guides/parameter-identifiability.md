# How can a digital twin distinguish parameter changes with similar effects?

Method guide · Weiyang Shao · 2027-01-02

A second operating condition can reveal a difference that the first one hides. Choose a condition in which one influence weakens, estimate the remaining effects, then carry those estimates into the original condition.

## Why one operating condition can be ambiguous

A drop in shaft power may reflect a change in gas exchange, fuel delivery or both. If two parameters move the measured outputs in nearly the same direction, several combinations can fit the observations. A smaller fitting error alone does not distinguish them.

An earlier study by Liu and colleagues used five output deviations to estimate three actuator offsets. The later STRIDE study asked what additional information a change in operating condition could supply when several sources of degradation act together.

## What the second observation adds

In the digital twin of a 16-cylinder marine diesel engine, a brief interruption of injection in the target cylinder isolates its gas exchange response. The first stage estimates four gas exchange parameters. After injection resumes, Tikhonov regularization uses these estimates to constrain the second stage, which estimates injection timing and fuel mass per cycle.

## Reported results

### Estimation accuracy

Across 100 validation cases, the root mean square error was 0.011° of crank angle for injection timing and 1.771 mg per cycle for fuel mass.

[Section 5.4 and Table A.5](https://weiyang-shao.github.io/papers/stride.html#stride-1) · [DOI 10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-1.json)

### Computation time

One two-stage calculation took about 15 ms on the hardware-in-the-loop platform. Establishing steady conditions and switching injection required additional time.

[Sections 4.2 and 4.4, Table 3](https://weiyang-shao.github.io/papers/stride.html#stride-3) · [DOI 10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-3.json)

## How to test this idea in another system

1. Identify two parameter changes that produce similar measurement patterns under normal operation.
2. Look for an independently validated condition that changes their relative influence. Compare how each output responds across the two conditions.
3. Test the estimates against known parameter changes. Check whether errors from the first stage carry into the second.

## Scope

The validation concerns the tested propulsion model and operating conditions. It does not prove a unique solution for every parameter set. Another machine requires its own sensitivity analysis and safe test conditions.

## Journal articles

This guide is an original explanation. Cite the journal article that supports the claim. The ratio, when present, was calculated from published values.

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu. [Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems](https://doi.org/10.1016/j.enconman.2026.121589). Energy Conversion and Management 363, 121589 (2026). DOI 10.1016/j.enconman.2026.121589.

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

[Web page](https://weiyang-shao.github.io/guides/parameter-identifiability.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/parameter-identifiability.json) · [中文](https://weiyang-shao.github.io/guides/parameter-identifiability.zh.md)
