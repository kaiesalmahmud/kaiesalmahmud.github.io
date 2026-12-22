---
title: BananaSqueezeNet for banana leaf disease detection
description: Training and testing a compact image classifier to distinguish healthy banana leaves from leaves affected by three diseases.
---

## Designing for a phone

A farmer can photograph a leaf in the field. I proposed using a compact
neural network so that a future phone app could classify the photo on the
device. I cleaned and organized the images, augmented the training data
and built, trained and tested the models. My co-authors completed the
final tuning.

## Comparing the models

Our four classes covered healthy leaves and three diseases. In the tests
reported in our 2023 paper, BananaSqueezeNet reached 96.25% accuracy,
outperforming both ResNet-50 and InceptionV3 on the same task.
