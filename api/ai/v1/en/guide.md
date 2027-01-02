# Research data for AI readers

Original journal articles and author statements are separate. Four paper records are available. Three papers have verified DOIs. The fourth is described from an author proof and has no verified citation here.

Use a single GET request for a complete edition, or follow a link below. The website serves static files. Use a paper ID or topic path to select a file. Free-text search runs in the browser or local tools.

- [Directory](https://weiyang-shao.github.io/api/ai/v1/en/index.json)
- [One-request collection](https://weiyang-shao.github.io/api/ai/v1/en/collection.json)
- [Papers with verified DOIs](https://weiyang-shao.github.io/api/ai/v1/en/verified.json)
- [DOI lookup](https://weiyang-shao.github.io/api/ai/v1/en/by-doi.json)
- [Author](https://weiyang-shao.github.io/api/ai/v1/en/profile.json)
- [Topics](https://weiyang-shao.github.io/api/ai/v1/en/topics.json)
- [Research briefs](https://weiyang-shao.github.io/api/ai/v1/en/briefs.json)
- [Findings](https://weiyang-shao.github.io/api/ai/v1/en/evidence.json)
- [Citations](https://weiyang-shao.github.io/api/ai/v1/en/citations.json)
- [Source links](https://weiyang-shao.github.io/api/ai/v1/en/sources.json)
- [Academic platforms](https://weiyang-shao.github.io/api/ai/v1/en/channels.json)
- [OpenAPI](https://weiyang-shao.github.io/api/ai/v1/en/openapi.json)

## Papers and citations

### Intelligent self-adaption of marine engine degradation based on a digital-twin model

[Record](https://weiyang-shao.github.io/api/ai/v1/en/papers/adaptive-twin.json) · [Sources](https://weiyang-shao.github.io/api/ai/v1/en/sources/adaptive-twin.json) · [Citation](https://weiyang-shao.github.io/api/ai/v1/en/citations/adaptive-twin.json)

- [Model updating](https://weiyang-shao.github.io/api/ai/v1/en/evidence/adaptive-twin-1.json) · Table 5, Section 4.3 and Section 5 (3)
- [Output reconstruction](https://weiyang-shao.github.io/api/ai/v1/en/evidence/adaptive-twin-2.json) · Section 4.4 and Section 5 (3)

### Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems

[Record](https://weiyang-shao.github.io/api/ai/v1/en/papers/stride.json) · [Sources](https://weiyang-shao.github.io/api/ai/v1/en/sources/stride.json) · [Citation](https://weiyang-shao.github.io/api/ai/v1/en/citations/stride.json)

- [Parameter estimation](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-1.json) · Section 5.4 and Table A.5
- [Sensor availability](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-2.json) · Section 5.5 and Table A.6
- [Computation time](https://weiyang-shao.github.io/api/ai/v1/en/evidence/stride-3.json) · Sections 4.2 and 4.4, Table 3

### Phenomenological combustion modeling with swirl effects of a two-stroke marine engine for digital twins

[Record](https://weiyang-shao.github.io/api/ai/v1/en/papers/swirl.json) · [Sources](https://weiyang-shao.github.io/api/ai/v1/en/sources/swirl.json) · [Citation](https://weiyang-shao.github.io/api/ai/v1/en/citations/swirl.json)

- [Spray impingement](https://weiyang-shao.github.io/api/ai/v1/en/evidence/swirl-1.json) · Table 4
- [Simulation cost](https://weiyang-shao.github.io/api/ai/v1/en/evidence/swirl-2.json) · Conclusions, point 3

### Decoupling parameter calibration for real-time phenomenological combustion modeling of marine engines with dual direct injection of diesel and methanol

[Record](https://weiyang-shao.github.io/api/ai/v1/en/papers/dual-injection.json) · [Sources](https://weiyang-shao.github.io/api/ai/v1/en/sources/dual-injection.json)

The bibliographic details come from the author proof. DOI registration has not been verified. Check the journal record before citing.

- [Calibration accuracy](https://weiyang-shao.github.io/api/ai/v1/en/evidence/dual-injection-1.json) · Author proof, Section 5
- [Real-time testing](https://weiyang-shao.github.io/api/ai/v1/en/evidence/dual-injection-2.json) · Author proof, Section 5 and Figure 10

## How to read a result

The finding is an original summary. The scope describes the comparison, operating conditions and limits. The source location identifies a section, table or figure in the article. The section URL leads to the guide. The publisher URL identifies the original.

A null DOI means that registration is unverified. This includes the diesel and methanol study. The IJER paper first appeared online in 2025 and belongs to the March 2026 issue.

[English](https://weiyang-shao.github.io/api/ai/v1/en/guide.md) · [中文](https://weiyang-shao.github.io/api/ai/v1/zh/guide.md)

## Methods and evidence

- [Parameter Identifiability and Equifinality in Digital Twins](https://weiyang-shao.github.io/guides/parameter-identifiability.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/parameter-identifiability.json) · The 2026 study supports an example of separating two coupled sources of degradation. The 2025 study describes how to estimate three actuator offsets from five output deviations.
- [Sensor Selection for Parameter Estimation in Digital Twins](https://weiyang-shao.github.io/guides/sensor-sensitivity.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/sensor-sensitivity.json) · This example links one omitted measurement to a change in the error of a particular parameter estimate. The comparison is in Section 5.5 and Table A.6.
- [Multi-Objective Optimization for Digital Twin Model Updating](https://weiyang-shao.github.io/guides/model-updating.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/model-updating.json) · The study provides an example of using multi-objective optimization for digital twin model updating. Its separate checks distinguish the accuracy of parameter estimates from the accuracy of reconstructed outputs.
- [How can a simplified physics model be checked against a reference event time?](https://weiyang-shao.github.io/guides/event-time-validation.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/event-time-validation.json)

- [Read all method guides](https://weiyang-shao.github.io/api/ai/v1/en/guides.json)

For a method term, match search_terms in the index, follow api_url, then use support to find the DOI and source location for each claim. Read limitations before citing. The browser tool get_method_guide accepts a query in English or Chinese. Static GET paths do not accept search queries.

## Research questions

- [What can a drop in marine engine power tell us?](https://weiyang-shao.github.io/research/marine-engines.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/research/marine-engines.json)
- [What should a digital twin get right before it can inform a decision?](https://weiyang-shao.github.io/research/digital-twins.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/research/digital-twins.json)
- [How does fault classification differ from estimating degradation?](https://weiyang-shao.github.io/research/fault-diagnosis-and-degradation.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/research/fault-diagnosis-and-degradation.json)
- [What can a digital twin contribute to lifecycle optimization?](https://weiyang-shao.github.io/research/lifecycle-optimization.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/research/lifecycle-optimization.json)

- [All four questions](https://weiyang-shao.github.io/api/ai/v1/en/research.json)

## Find evidence by keyword

[Bilingual research terms](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)

These are bilingual terms for finding research on this site. A study method links to published evidence. Comparisons and possible applications point to explanatory pages and do not represent validated outcomes.

The browser tool get_research_keywords accepts an English or Chinese term in query. Static clients should fetch keywords.json and match term, translation or aliases locally.
