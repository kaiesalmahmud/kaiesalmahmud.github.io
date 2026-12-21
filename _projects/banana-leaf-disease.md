---
title: Detecting banana leaf diseases with a small neural network
key: banana-leaf-disease
cover: cover-banana.svg
diagram: banana-leaf.svg
diagram_alt: >-
  A leaf photo goes through a compact neural network, which answers Pestalotiopsis, Sigatoka, Cordana or healthy.
diagram_caption: The model takes one photo and picks one of four answers.
summary: A lightweight image classifier that tells three common banana leaf diseases apart from a photo.
period: 2021 to 2022
where: GIS and Remote Sensing Lab, Gazipur Agricultural University
role: Machine learning, from data cleaning to evaluation
tools: Python, deep learning
group: earlier
order: 5
links:
  - { label: "Paper", url: "https://doi.org/10.1016/j.atech.2023.100214" }
---

A farmer can photograph a sick leaf with a phone, but large image models are
too heavy to run there. I proposed using lightweight models, so the classifier
could fit in a smartphone app.

I did the machine learning part: cleaning and organizing the images,
augmentation, building the models, training, and testing. My co-authors later
added the final model tuning and wrote the paper.

The published model, BananaSqueezeNet, reached 96.25% accuracy on three
diseases and healthy leaves. It did better than larger networks such as
ResNet-50 and InceptionV3 in the same tests. The paper came out in Smart
Agricultural Technology in 2023.
