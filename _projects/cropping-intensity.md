---
title: National cropping intensity mapping for Bangladesh
key: cropping-intensity
cover: cover-cropping.svg
diagram: cropping-peaks.svg
diagram_alt: >-
  Three vegetation curves over two years with one, two and three peaks per year.
diagram_caption: Each harvest cycle leaves a peak in the vegetation index, so counting peaks gives the number of crops. The curves are drawn to explain the idea and are not data.
summary: Mapping how many crops are grown per year across 544 sub-districts from two decades of satellite data.
period: 2022 to 2023
where: GIS and Remote Sensing Lab, Gazipur Agricultural University
role: Research assistant (machine learning)
tools: Google Earth Engine, Python, QGIS
group: earlier
order: 3
---

Cropping intensity is the number of crops harvested from the same land in a
year. We mapped it for all 544 sub-districts of Bangladesh using MODIS NDVI
time series from 2000 to 2021, processed in Google Earth Engine.

- Four land cover products were combined to keep only cropland.
- Each sub-district got its own vegetation curve, and we counted the peaks in
  each year to separate single, double and triple cropping.
- The maps show clear regional contrasts. Hilly Rangamati has low intensity,
  while Naogaon has double and some triple cropping.
- Cropping intensity rose gradually from 2000 to 2021.

This was one of three agricultural remote sensing projects I worked on at the
lab, using machine learning and geospatial analysis.
