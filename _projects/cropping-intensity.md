---
title: National cropping intensity mapping for Bangladesh
key: cropping-intensity
summary: Mapping how many crops are grown per year across 544 sub-districts from two decades of satellite data.
period: 2022 to 2023
where: GIS and Remote Sensing Lab, Gazipur Agricultural University
role: Research assistant (machine learning)
tools: Google Earth Engine, Python, QGIS
group: earlier
order: 3
links:
  - { label: "Read the write-up (PDF)", url: "/assets/pdf/Cropping_Intensity_Mapping.pdf" }
---

Cropping intensity is the number of crops harvested from the same land in a
year. We mapped it for all 544 sub-districts of Bangladesh using MODIS NDVI
time series from 2000 to 2021, processed in Google Earth Engine.

{% include figure.html src="ndvi-map.jpg" alt="Map of Bangladesh colored by vegetation index, with greener land and pale river channels" caption="MODIS vegetation index (NDVI) over Bangladesh. Darker green means denser vegetation." class="narrow" %}

- Four land cover products were combined to keep only cropland.
- Each sub-district got its own vegetation curve, and we counted the peaks in
  each year to separate single, double and triple cropping.
- The maps show clear regional contrasts. Hilly Rangamati has low intensity,
  while Naogaon has double and some triple cropping.
- Cropping intensity rose gradually from 2000 to 2021.

{% include figure.html src="ndvi-time-series.png" alt="Two line charts of NDVI from 2000 to 2021. Naogaon has more peaks than Rangamati." caption="NDVI from 2000 to 2021. Farmland in Naogaon (top) peaks more often than hilly Rangamati (bottom), because it is cropped more than once a year. Vertical scales differ." %}

This was one of three agricultural remote sensing projects I worked on at the
lab, using machine learning and geospatial analysis.
