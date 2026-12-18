# Decoupling parameter calibration for real-time phenomenological combustion modeling of marine engines with dual direct injection of diesel and methanol

Long Liu, Weiyang Shao, Yuanheng Tang, Yang Wang, Lingchao Meng, Changzhao Jiang, Dai Liu

International Journal of Hydrogen Energy · 2026

DOI 10.1016/j.ijhydene.2026.159181 (author proof, registration pending verification)

## How can a real-time simulation account for both diesel ignition and methanol cooling?

Diesel pilot combustion heats the cylinder charge while methanol evaporation cools it. For a marine engine with dual direct injection, we used cylinder pressure in diesel mode to calibrate the pilot fuel model. Optical measurements in a constant-volume chamber constrained methanol spray penetration. We held both parameter sets fixed during dual-fuel calibration. In hardware-in-the-loop tests, peak pressure and gross indicated work differed by less than 0.01% from software-in-the-loop results. Every combustion calculation finished within the 10 ms task period. When two physical processes have opposing thermal effects, fitting both to one pressure trace can obscure their contributions. The study first constrains each process with separate data. It then tests the coupled model during injection timing optimization.

At three diesel–methanol calibration loads, the maximum relative error in peak cylinder pressure was 2.65%. The longest task during injection timing optimization took 3.14 ms.

The peak pressure result covers three calibration loads. The 3.14 ms maximum was recorded during optimization. Bibliographic details come from the author proof.

## Methods

Diesel–methanol dual fuel · Staged calibration · Injection timing optimization · Hardware-in-the-loop testing

## Findings and source locations

### Calibration accuracy

Liu et al. (2026) reported a maximum relative error of 2.65% in peak cylinder pressure at the three dual-fuel calibration loads of 25%, 50% and 75%.

The comparison used the 25%, 50% and 75% loads for calibration. Source is the author proof.

Author proof, Section 5 · DOI 10.1016/j.ijhydene.2026.159181

### Real-time testing

In the ECU–HIL tests of Liu et al. (2026), the 10 ms task had a maximum execution time of 3.14 ms during optimization and 2.86 ms across 300 repeated model calculations.

The optimization and repeated calculations are separate tests of the 10 ms task. Source is the author proof.

Author proof, Section 5 and Figure 10 · DOI 10.1016/j.ijhydene.2026.159181
