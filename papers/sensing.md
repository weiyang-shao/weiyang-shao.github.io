# Virtual Sensing of Combustion States in a Marine Engine via Multi-Source Fusion Method

Li Huang, Maochen Men, Dai Liu, Liwei Li, Weiyang Shao, Wenzheng Zhang, Liang Zheng, Gang Shen, Yangqian Meng

Applied Sciences · 2026 · 16(24) · 12489

DOI [10.3390/app162412489](https://doi.org/10.3390/app162412489)

## How can sensor fusion improve cylinder pressure reconstruction?

A thermodynamic model uses a Wiebe function to predict the pressure trace. Particle swarm optimization calibrates its combustion parameters, and a neural network estimates them for each operating point. A second estimate comes from simulated instantaneous torque. The study compares the fused estimate with both individual methods at 15 simulated operating conditions. All conditions use the same engine type at 750 rpm. The fusion step operates on two estimates of the same pressure state. An adaptive Kalman filter revises their relative weights at each crank angle. The comparison uses simulated torque at rated speed, with no added sensor noise.

Across 15 simulated conditions, sensor fusion reduced mean squared pressure error by 76% relative to the combustion model and 61% relative to torque-based reconstruction.

All 15 validation conditions used simulated torque at 750 rpm for the same engine type without added sensor noise.

## Methods

Virtual sensing · Particle swarm optimization · Neural networks · Adaptive Kalman filtering · Cylinder pressure reconstruction

## Findings and source locations

### State estimation

Huang et al. (2026) combined a combustion model and simulated torque signals. Across 15 validation conditions, mean squared cylinder pressure error fell by 76% relative to the model alone and 61% relative to torque reconstruction alone.

Tables 6, 7 and 9, Section 5 · DOI 10.3390/app162412489

### Cycle time

At 750 rpm, Huang et al. (2026) reported a mean simulation runtime of 131 ms for the combined estimation method, compared with an engine cycle duration of 160 ms.

Table 9 and Section 5 · DOI 10.3390/app162412489
