---
title: Controlled 5G interference experiments at AERPAW
key: aerpaw-campaigns
cover: cover-aerpaw.svg
diagram: aerpaw-setup.svg
diagram_alt: >-
  Two base stations transmit a known waveform toward a radiometer on a tripod. The transmission log and the calibrated recording are combined into labeled data.
diagram_caption: How one experiment works. The transmission log tells us which interference is in each recording. Not to scale.
summary: Field campaigns where known 5G waveforms are transmitted near the radiometer, so every recording comes with ground truth.
period: 2026 to present
where: AERPAW testbed, NC State University, Raleigh, NC
role: Campaign lead
tools: S-band radiometer, AERPAW base stations, Python
group: phd
order: 2
featured: true
---

Interference studies for radiometers usually rely on simulations or on
anechoic chamber tests. AERPAW is an outdoor NSF wireless testbed with
programmable base stations, which lets us run the same kind of controlled
test in a real environment. We choose the waveform, power, frequency and
which base stations transmit, and we record what the radiometer sees.

## Campaigns so far

**April 2026.** A first campaign with the radiometer on a tripod near one
base station. Its main purpose was to test the instrument and the
experimental setup.

**October 2026.** A second campaign over four days:

- 120 experiments at four receiver sites
- up to three base stations transmitting at the same time
- five waveforms
- calibration looks every day
- about 1 TB of raw I/Q

## The dataset

Each recording holds the raw I/Q, the temperature logs, the calibration, and
the ground truth for the transmission. I catalogued the recordings with
standard naming and automated anomaly checks. We are preparing them as an
open dataset for research on interference detection. If you would like to use
it, [email me](mailto:{{ site.email }}).

## Thanks

I led both campaigns. Ahmed Manavi Alam at NC State designed the transmission
settings, and we decided together in the field which experiments to run. Dr.
Ozgur Ozdemir and the AERPAW team at NC State made the work on the testbed
possible.
