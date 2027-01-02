# Physics-informed hybrid Digital Twin for decoupling multi-source degradation in marine propulsion systems

Weiyang Shao, Long Liu, Xiaodong Qu, Gang Shen, Yangqian Meng, Dai Liu

Energy Conversion and Management · 2026 · 363 · 121589

DOI [10.1016/j.enconman.2026.121589](https://doi.org/10.1016/j.enconman.2026.121589)

## How can a physics-informed digital twin separate two sources of degradation?

Valve wear and fuel injection changes can affect the same sensor signals. A physics-informed digital twin combines a polynomial model with a radial basis function neural network to approximate the response of a 16-cylinder marine diesel engine. A brief interruption of injection in one cylinder allows the twin to estimate four gas-exchange parameters first. When injection resumes, these estimates constrain injection timing and fuel mass estimation. For inverse problems with weakly identifiable parameters, the choice of measurement conditions matters. STRIDE changes the physical operating state before inversion, then uses Tikhonov regularization to carry information from one stage into the next.

A physics-informed digital twin separates valve and fuel injection changes. The two-stage estimate took about 15 ms on a hardware-in-the-loop platform.

The 15 ms value measures computation on the test platform. Establishing a steady operating point and switching injection take additional time.

## Methods

Inverse problems · Parameter identifiability · RBF neural networks · Tikhonov regularization · Sensor sensitivity

## Findings and source locations

### Parameter estimation

Across 100 validation cases, Shao et al. (2026) reported root mean square errors of 0.011° of crank angle for injection timing and 1.771 mg per cycle for injected fuel mass.

The root mean square errors refer to fuel injection parameters across 100 validation cases in a 16-cylinder engine model.

Section 5.4 and Table A.5 · DOI 10.1016/j.enconman.2026.121589

### Sensor availability

Removing the brake power signal increased the fuel mass estimation error from 1.77 to 4.30 mg per cycle in the STRIDE sensor sensitivity test of Shao et al. (2026). Both values are root mean square errors.

Six single-sensor removal scenarios were compared with an intact baseline. The fuel mass error reported here is for the case without brake power.

Section 5.5 and Table A.6 · DOI 10.1016/j.enconman.2026.121589

### Computation time

Shao et al. (2026) measured about 15 ms for one two-stage STRIDE calculation on the real-time test platform. This timing covers computation, excluding the time needed to establish the operating conditions.

Sections 4.2 and 4.4, Table 3 · DOI 10.1016/j.enconman.2026.121589

[Supplementary method note](https://zenodo.org/records/24923019)

---

[Web page](https://weiyang-shao.github.io/papers/stride.html) · [中文](https://weiyang-shao.github.io/papers/stride.zh.md) · [JSON](https://weiyang-shao.github.io/api/v1/en/papers/stride.json)

[Research data for AI](https://weiyang-shao.github.io/api/ai/v1/en/papers/stride.json) · [OpenAPI](https://weiyang-shao.github.io/api/ai/v1/en/openapi.json)

## Related methods

- [How can a second operating condition improve parameter identifiability?](https://weiyang-shao.github.io/guides/parameter-identifiability.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/parameter-identifiability.json)
- [Which sensors matter for parameter estimation?](https://weiyang-shao.github.io/guides/sensor-sensitivity.html) · [JSON](https://weiyang-shao.github.io/api/ai/v1/en/guides/sensor-sensitivity.json)

[Related terms](https://weiyang-shao.github.io/api/ai/v1/en/keywords.json)　Multi-source degradation decoupling · Sensor selection · Degradation parameter estimation
