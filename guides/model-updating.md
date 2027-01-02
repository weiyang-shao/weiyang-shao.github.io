# Multi-Objective Optimization for Digital Twin Model Updating

Can a digital twin fit the outputs but miss the parameters?

Related terms　degradation parameter estimation · condition monitoring · inverse problem　[Keyword index](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)

Method guide · Weiyang Shao · 2027-01-02

Yes. Changes in two parameters can offset each other. A marine engine study used multi-objective optimization to estimate three actuator offsets and then checked each estimate against a known change.

## Why multi-objective optimization needs two checks

A digital twin predicts how a system responds to a change in its inputs. In inverse parameter estimation, the measured response is known and the task is to recover the changes that caused it.

When several parameter changes produce similar responses, a small output error can coexist with a large error in one parameter. Testing cases with known offsets makes it possible to evaluate both errors.

## How NSGA-III matched five outputs to three actuator offsets

Liu et al. used a surrogate model for a four-stroke marine engine. The NSGA-III algorithm treated discrepancies in five outputs as separate objectives. It estimated changes in injection timing, fuel mass per cycle and intake valve opening time. The authors then checked the recovered offsets and the reconstructed outputs in the same 21 simulated cases.

## Reported results

### Recovered parameters

In 21 model-in-the-loop cases, prediction errors for the imposed actuator offsets were below 4%.

[Table 5, Section 4.3 and Section 5 (3)](https://weiyang-shao.github.io/papers/adaptive-twin.html#adaptive-twin-1) · [DOI 10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/adaptive-twin-1.json)

### Reconstructed outputs

For those same cases, prediction errors for the deviations in engine outputs were below 0.9%.

[Section 4.4 and Section 5 (3)](https://weiyang-shao.github.io/papers/adaptive-twin.html#adaptive-twin-2) · [DOI 10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/adaptive-twin-2.json)

## How to check a multi-objective estimate

1. Define the measured outputs, the target parameters and the error for each objective.
2. Include validation cases with known parameter changes, especially changes that can offset one another.
3. Report errors in the recovered parameters separately from errors in the reconstructed outputs.

## Scope

The two percentages describe different quantities in model-in-the-loop tests. They do not measure long-term wear at sea or establish that one optimizer outperforms all alternatives.

## Which study supports this claim?

[10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · The study provides an example of using multi-objective optimization for digital twin model updating. Its separate checks distinguish the accuracy of parameter estimates from the accuracy of reconstructed outputs. [Table 5, Section 4.3 and Section 5 (3)](https://weiyang-shao.github.io/papers/adaptive-twin.html#adaptive-twin-1) · [Section 4.4 and Section 5 (3)](https://weiyang-shao.github.io/papers/adaptive-twin.html#adaptive-twin-2)

## Journal articles

This guide is an original explanation. Cite the journal article that supports the claim. The ratio, when present, was calculated from published values.

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

[Web page](https://weiyang-shao.github.io/guides/model-updating.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/model-updating.json) · [中文](https://weiyang-shao.github.io/guides/model-updating.zh.md)
