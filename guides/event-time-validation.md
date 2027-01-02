# How can a simplified physics model be checked against a reference event time?

Method guide · Weiyang Shao · 2027-01-02

Related terms　fuel spray trajectory · in-cylinder swirl · combustion model validation　[Keyword index](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)

Define the same physical event in both models and compare its predicted time at each operating condition. A cycle average can agree even when one model predicts an event too early or too late.

## Why event timing deserves a separate test

A simulation may be used to predict when a moving boundary reaches a surface. In that case, an average over the full run cannot show whether the model places the event at the right time.

The useful comparison begins with a precise definition of contact. Both calculations need the same starting point for time, the same surface and the same operating condition. The reference may come from a measurement or from a separate simulation. The distinction affects what can be concluded.

## When does the spray reach the cylinder liner?

Shao and colleagues studied a two-stroke marine diesel engine. Swirling air changes spray trajectories. A quasi-dimensional combustion model follows droplets in multiple spray zones and accounts for momentum exchange with the air. Optical chamber tests checked the spray shape. A separate three-dimensional CFD calculation provided the reference for impingement timing.

## Reported results

### Spray impingement time

The absolute relative difference between the two timing predictions was 0.49% at 75% load and 0.14% at full load.

[Table 4](https://weiyang-shao.github.io/papers/swirl.html#swirl-1) · [DOI 10.1177/14680874251364576](https://doi.org/10.1177/14680874251364576) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/swirl-1.json)

### Computation per cycle

The combustion model took 0.2 seconds to simulate one engine cycle on an Intel Core i5-13400 processor.

[Conclusions, point 3](https://weiyang-shao.github.io/papers/swirl.html#swirl-2) · [DOI 10.1177/14680874251364576](https://doi.org/10.1177/14680874251364576) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/evidence/swirl-2.json)

## A checklist for comparing models

1. Define the event and time origin before comparing predictions. Use the same detection rule in both records.
2. Compare timing at each load and state which model or measurement supplies the reference.
3. Report the cost per simulated cycle with the processor and workload. Keep computing time separate from the physical event time.

## Scope

The timing differences describe two operating points relative to CFD. They do not quantify error against a measured contact time, cover all model outputs or establish the same accuracy at other loads.

## Journal articles

This guide is an original explanation. Cite the journal article that supports the claim. The ratio, when present, was calculated from published values.

Weiyang Shao, Long Liu, Qian Xia, Yuchao Li, Dai Liu. [Phenomenological combustion modeling with swirl effects of a two-stroke marine engine for digital twins](https://doi.org/10.1177/14680874251364576). International Journal of Engine Research 27(3), 323–336 (2026). DOI 10.1177/14680874251364576.

First published online on 2025-10-18.

[Web page](https://weiyang-shao.github.io/guides/event-time-validation.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/event-time-validation.json) · [中文](https://weiyang-shao.github.io/guides/event-time-validation.zh.md)
