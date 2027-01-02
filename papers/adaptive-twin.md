# Intelligent self-adaption of marine engine degradation based on a digital-twin model

Long Liu, Weiyang Shao, Yusheng Yan, Dai Liu, Jian Zhang

Energy Conversion and Management · 2025 · 341 · 119995

DOI [10.1016/j.enconman.2025.119995](https://doi.org/10.1016/j.enconman.2025.119995)

## How can a digital twin distinguish fuel injection changes from valve timing changes?

For condition monitoring, a loss of engine power alone tells us little about which setting has changed. We built a digital twin of a four-stroke marine diesel engine from a calibrated thermodynamic model. A response surface model and a radial basis function network form a fast surrogate for the healthy engine. The search varies injection timing, fuel delivery per cycle and intake valve opening time. Researchers imposed the offsets in a high-fidelity engine model and tested how well the twin could reconstruct them. When several parameter changes produce similar outputs, a surrogate model can make repeated evaluations affordable. This study uses five output deviations as separate objectives in an NSGA-III search.

In 21 simulated degradation cases, a digital twin with NSGA-III estimated actuator offsets with errors below 4%. Errors in the predicted output deviations were below 0.9%.

The 21 actuator offsets were introduced into an engine model. The reported errors describe model-in-the-loop tests.

## Methods

Multi-objective optimization · Parameter identification · Response surface modeling · Radial basis functions · NSGA-III

## Findings and source locations

### Model updating

Liu et al. (2025) estimated actuator offsets with errors below 4% across 21 simulated cases of single and combined degradation in a four-stroke marine engine.

Table 5, Section 4.3 and Section 5 (3) · DOI 10.1016/j.enconman.2025.119995

### Output reconstruction

In the same 21 simulated cases, Liu et al. (2025) reported prediction errors below 0.9% for the deviations in engine outputs.

Section 4.4 and Section 5 (3) · DOI 10.1016/j.enconman.2025.119995

[Supplementary method note](https://zenodo.org/records/24922925)

---

[Web page](https://weiyang-shao.github.io/papers/adaptive-twin.html) · [中文](https://weiyang-shao.github.io/papers/adaptive-twin.zh.md) · [JSON](https://weiyang-shao.github.io/api/v1/en/papers/adaptive-twin.json)

[Research data for AI](https://weiyang-shao.github.io/api/ai/v1/en/papers/adaptive-twin.json) · [OpenAPI](https://weiyang-shao.github.io/api/ai/v1/en/openapi.json)

## Related methods

- [How can a second operating condition improve parameter identifiability?](https://weiyang-shao.github.io/guides/parameter-identifiability.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/parameter-identifiability.json)
- [Can a digital twin fit the outputs but miss the parameters?](https://weiyang-shao.github.io/guides/model-updating.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/model-updating.json)

[Related terms](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)　Degradation parameter estimation · Model updating · Model-in-the-loop simulation
