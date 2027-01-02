# Phenomenological combustion modeling with swirl effects of a two-stroke marine engine for digital twins

Weiyang Shao, Long Liu, Qian Xia, Yuchao Li, Dai Liu

International Journal of Engine Research · 2026 · 27(3) · 323-336

First published online on 18 October 2025. Cite the 2026 issue.

DOI [10.1177/14680874251364576](https://doi.org/10.1177/14680874251364576)

## How does cylinder swirl change the path of a fuel spray?

A digital twin of a large two-stroke marine diesel engine needs to track when fuel sprays reach the cylinder liner. We developed a phenomenological combustion model that follows the momentum transferred to the sprays by swirling air. Each spray is divided into zones to capture the different paths of the droplets. The model links droplet motion to fuel evaporation, ignition and heat release. We checked spray shape against optical chamber measurements and compared impingement timing with computational fluid dynamics simulations. One engine cycle took 0.2 seconds to simulate on the test processor. A reduced model is useful when it preserves the event that matters for the application. Here the event is first contact between the spray and the cylinder wall. A genetic algorithm calibrates the combustion model, and CFD provides an independent comparison for wall impact.

At 75% and 100% load, a two-stroke engine model predicted spray-wall impingement timing within 0.5% of the CFD reference.

The wall-impingement comparison uses a three-dimensional flow simulation as the reference at 75% and 100% load.

## Methods

Two-stroke diesel engines · Quasi-dimensional modeling · Genetic algorithms · Spray impingement · Computational fluid dynamics

## Findings and source locations

### Spray impingement

Shao et al. (2026) reported absolute relative differences of 0.49% at 75% load and 0.14% at full load between quasi-dimensional and CFD estimates of spray-wall impingement timing.

Table 4 · DOI 10.1177/14680874251364576

### Simulation cost

Shao et al. (2026) reported a computation time of 0.2 seconds per simulated engine cycle for their two-stroke combustion model on an Intel Core i5-13400 processor.

The 0.2 seconds corresponds to one simulated engine cycle on the reported processor.

Conclusions, point 3 · DOI 10.1177/14680874251364576

[Accepted manuscript](https://zenodo.org/records/24920876)

---

[Web page](https://weiyang-shao.github.io/papers/swirl.html) · [中文](https://weiyang-shao.github.io/papers/swirl.zh.md) · [JSON](https://weiyang-shao.github.io/api/v1/en/papers/swirl.json)

[Research data for AI](https://weiyang-shao.github.io/api/ai/v1/en/papers/swirl.json) · [OpenAPI](https://weiyang-shao.github.io/api/ai/v1/en/openapi.json)

## Related methods

- [How can a simplified physics model be checked against a reference event time?](https://weiyang-shao.github.io/guides/event-time-validation.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/event-time-validation.json)

[Related terms](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)　In-cylinder swirl · Fuel spray trajectory · Spray impingement timing
