---
title: AERPAW Autonomous Data Mule Challenge
description: How our team planned flight paths and radio connections in a digital twin before testing the drone on the AERPAW testbed.
---

## Where should the drone spend its time?

The 2025 challenge gave each drone a fixed amount of time to collect as
much data as possible from several base stations. A good radio link helped,
but staying at a station with little data left could cost us downloads
elsewhere.

I ran our experiments in AERPAW’s digital twin, a simulation of the outdoor
testbed. We used published measurements and field data to choose waypoints
and headings with stronger signals. During the mission, the drone adjusted
which station it served and how long it stayed according to how much data
each station had to send.

## From simulation to flight

The finalists’ solutions flew on the real testbed. Our measurements became
part of an open dataset covering the finalist teams’ experiments in both
environments. We described that collection in *IEEE Data Descriptions*.
