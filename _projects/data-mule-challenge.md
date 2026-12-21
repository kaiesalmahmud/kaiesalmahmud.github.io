---
title: AERPAW Autonomous Data Mule Challenge
key: data-mule-challenge
cover: cover-data-mule.svg
diagram: data-mule.svg
diagram_alt: >-
  A drone between three base stations compares a weak and a strong link, picks a base station, then flies there or hovers to download, and repeats.
diagram_caption: The decision the drone repeats during the mission. Not to scale.
summary: A student competition where an autonomous drone has to download as much data as it can from several base stations in a fixed mission time.
period: "2025"
where: AERPAW, NC State University
role: Team lead
tools: AERPAW digital twin
group: phd
order: 5
links:
  - { label: "Dataset paper", url: "https://doi.org/10.1109/IEEEDATA.2026.3685296" }
---

Teams wrote the flight and decision logic for a drone that acts as a data
mule. The drone chooses which base station to talk to and where to fly, based
on the link quality it measures. Solutions were developed in the AERPAW
digital twin and then flown on the real testbed.

I led our team and ran our experiments in the digital twin. We used AERPAW
papers and field data to choose waypoints and headings with a stronger signal
from the base stations. Our drone then adjusted how long it stayed and which
base station it served, to match the amount of data each one had to deliver.
We tied for third place. The
measurements from all finalist teams were later published as an open dataset
in IEEE Data Descriptions.
