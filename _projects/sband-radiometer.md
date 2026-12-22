---
title: An S-band radiometer built on a software-defined radio
description: How I built a tunable 3.2–3.6 GHz receiver and checked its calibration across two independent measurement campaigns.
---

## Why I kept the raw signal

A burst from a nearby transmitter can raise the power a radiometer measures.
An average power reading alone makes it hard to tell when the burst occurred
or which frequencies it affected. I used a USRP B200-series radio to record
raw I/Q samples at 30 million samples per second. I can tune the receiver
between 3.2 and 3.6 GHz and revisit the recordings to study interference.

## Keeping the receiver calibrated

I mounted the isolator, bandpass filter and low-noise amplifier on a
temperature-controlled aluminum plate to limit changes in gain. A four-way
switch cycles through two antenna ports and two reference sources, one hot
and one cold, about once a second.

{% include figure.html name="thermal-stability" alt="Component temperatures settle at 38, 40 and 42 degrees Celsius in turn while the outside sensors stay near 25 degrees." caption="Component temperatures during a seven-hour indoor test. I stepped the set point from 38 to 40 to 42 °C. From our VTC2026-Fall paper, © 2026 IEEE." %}

I wrote the Python software that controls the switch, logs temperatures and
records the signal. During processing, I discard the brief transients after
each switch, screen for outliers and use the two references to convert
received power to temperature.

## Checking the cold reference

I characterized the active cold source against a liquid nitrogen load at
five frequencies and several plate temperatures. When I repeated the
measurements three months later, the two sets of estimates agreed to
about 1 K.

I took the instrument to [AERPAW for controlled 5G experiments]({{ '/projects/aerpaw-campaigns/' | relative_url }}).
The same receiver stack also fits the [mount I designed for a hexacopter]({{ '/projects/hexacopter/' | relative_url }}).
