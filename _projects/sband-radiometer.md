---
title: An S-band radiometer built on a software-defined radio
key: sband-radiometer
image: rf-layer
cover_class: small
image_alt: "The RF layer seen from above in its metal frame, with labels on the switch, isolator, filter and amplifier"
image_caption: "The RF layer, with the four-way switch, the isolator (ISO), the bandpass filter (FLT) and the low-noise amplifier (AMP)."
summary: I designed, built and calibrated a microwave radiometer that records raw I/Q, so interference can be studied in the same data as the measurement.
period: 2024 to present
where: IMPRESS Lab, University of Georgia
role: Design, assembly, software, calibration
links:
  - { label: "VTC2026-Fall paper", url: "https://doi.org/10.1109/VTC2026-Fall68024.2026.11758259" }
  - { label: "IGARSS 2025 paper", url: "https://ieeexplore.ieee.org/abstract/document/11243346" }
  - { label: "NRSM 2025 paper", url: "https://ieeexplore.ieee.org/abstract/document/10907107" }
tools: USRP B200-series, Python, Keysight FieldFox, Autodesk Fusion
group: phd
order: 1
---

A microwave radiometer measures very weak natural emission. Most radiometers
report only the total power in a protected band. This one works between 3.2 and
3.6 GHz, in spectrum that is shared with 5G, so it keeps the full raw signal
and can be re-tuned.

## Results so far

- **Calibration:** approximately 1 K agreement between two liquid nitrogen
  campaigns, three months apart.
- **Fieldwork:** two campaigns at the [AERPAW testbed]({{ '/projects/aerpaw-campaigns/' | relative_url }}),
  with about 1 TB of raw I/Q recorded in the second one.
- **Papers:** three so far, with talks at IEEE VTC2026-Fall, IGARSS 2026 and
  USNC-URSI NRSM 2025.

## Calibration

The active cold source is the reference the whole calibration depends on. I
measured it against known cold loads at several frequencies and plate
temperatures. The response is linear, so the temperature of the cold source
can be read from the line.

{% include figure.html name="linearity" alt="Temperature against received power at 3300, 3400 and 3500 MHz. At each frequency the liquid nitrogen, dry ice, cold source and hot source points lie close to one straight line." caption="Measured power against temperature at three frequencies. Light blue is liquid nitrogen, pink is dry ice, red is the active cold source and green is the hot source. From our VTC2026-Fall paper, © 2026 IEEE." %}

The components also have to stay at a steady temperature, because their gain
changes with heat. In this test the enclosure held three set points in turn.

{% include figure.html name="thermal-stability" alt="Component temperatures over seven hours. They settle after each step to 38, 40 and 42 degrees Celsius, while the outside sensors stay near 25 degrees." caption="Component temperatures over about seven hours indoors, stepped through 38, 40 and 42 °C. From our VTC2026-Fall paper, © 2026 IEEE." %}

## How it is built

The design adapts earlier radiometers from our lab to a shared band. I
selected the RF components, soldered and assembled the receiver, and
integrated it with the radio and the control computers.

- A four-way RF switch cycles between two antenna ports, a hot source and an
  active cold source. One full cycle takes about one second.
- The isolator, bandpass filter and low-noise amplifier sit on a
  temperature-controlled aluminum plate.
- A USRP B200-series software-defined radio records raw I/Q at 30 MS/s.
- The three layers hold the RF parts, the radio, and control and power. They
  fit in a stationary box or on a frame under a drone.

{% include figure.html name="radiometer-side" alt="The closed instrument box on its tripod, with farm buildings behind it" caption="The instrument in its box at a receiver site in October 2026." class="narrow" %}

{% include figure.html name="radiometer-schematic" alt="Block diagram of the radiometer. The antenna, an ambient load and an active cold source feed a four-way switch, then an isolator, a bandpass filter and an amplifier on a temperature-controlled plate, then a software-defined radio and the control computers." caption="The receiver and its digital backend. The reference sources share the signal path of the antenna." %}

## Software

I wrote the Python software that drives the RF switch, logs temperatures and
controls acquisition. The processing pipeline removes switching transients,
screens outliers and applies a two-point calibration.
