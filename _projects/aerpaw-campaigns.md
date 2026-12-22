---
title: Controlled 5G interference experiments at AERPAW
key: aerpaw-campaigns
image: radiometer-tower
image_alt: "The radiometer on a tripod, pointing its blue horn antenna across a field, with a base station tower behind it"
image_caption: "The radiometer in a field at the AERPAW testbed, with a base station tower on the left."
summary: Field campaigns where known 5G waveforms are transmitted near the radiometer, so every recording comes with ground truth.
period: 2026 to present
where: AERPAW testbed, NC State University, Raleigh, NC
role: Campaign lead
tools: S-band radiometer, AERPAW base stations, Python
group: phd
order: 2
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

{% include figure.html name="field-station" alt="The radiometer on a tripod beside a table with computers under a red tent" caption="A receiver site in October 2026. The radiometer runs from the table under the tent." class="narrow" %}

## The dataset

Each recording holds the raw I/Q, the temperature logs, the calibration, and
the ground truth for the transmission. I catalogued the recordings with
standard naming and automated anomaly checks. We plan to release
them as an open dataset for research on interference detection.

## Thanks

I led both campaigns. Ahmed Manavi Alam at NC State designed the transmission
settings, and we decided together in the field which experiments to run. Dr.
Ozgur Ozdemir and the AERPAW team at NC State made the work on the testbed
possible.
