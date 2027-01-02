# Does an accurate output fit imply accurate parameter estimates?

Method guide · Weiyang Shao · 2027-01-02

No. Two parameter changes can compensate for each other and produce a close output fit. To check a model update, compare the recovered parameters with known changes as well as comparing the predicted outputs with observations.

## Two questions behind one model update

The forward question asks what the system will do for a given set of parameters. The inverse question asks which parameter changes could have produced the observations. These questions have different reference values.

For example, an error in fuel delivery may partly mask an error in injection timing when only power is observed. Matching power more closely would then say little about how accurately either setting was recovered.

## A test with known actuator changes

Liu and colleagues imposed single and combined actuator offsets in a four-stroke marine engine model. A response surface and a radial basis function network provided a fast surrogate. The NSGA-III search treated five output deviations as separate objectives and estimated changes in injection timing, fuel delivery per cycle and intake valve opening time.

## Reported results

### Recovered parameters

In 21 model-in-the-loop cases, prediction errors for the imposed actuator offsets were below 4%.

[Table 5, Section 4.3 and Section 5 (3)](https://weiyang-shao.github.io/papers/adaptive-twin.html#adaptive-twin-1) · [DOI 10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/adaptive-twin-1.json)

### Reconstructed outputs

For those same cases, prediction errors for the deviations in engine outputs were below 0.9%.

[Section 4.4 and Section 5 (3)](https://weiyang-shao.github.io/papers/adaptive-twin.html#adaptive-twin-2) · [DOI 10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/adaptive-twin-2.json)

## How to audit an inverse estimate

1. Declare which measurements are used to update the model and which parameters must be recovered.
2. Construct validation cases with known changes, including cases in which two effects may cancel in one output.
3. Report the error in each recovered parameter separately from the error in each reconstructed output. Check the range over which both remain acceptable.

## Scope

The two percentages describe different quantities. Their ratio has no direct physical interpretation. The simulated tests do not establish a universal accuracy threshold or a unique inverse solution under field conditions.

## Journal articles

This guide is an original explanation. Cite the journal article that supports the claim. The ratio, when present, was calculated from published values.

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang. [Intelligent self-adaption of marine engine degradation based on a digital-twin model](https://doi.org/10.1016/j.enconman.2025.119995). Energy Conversion and Management 341, 119995 (2025). DOI 10.1016/j.enconman.2025.119995.

[Web page](https://weiyang-shao.github.io/guides/model-updating.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/model-updating.json) · [中文](https://weiyang-shao.github.io/guides/model-updating.zh.md)
