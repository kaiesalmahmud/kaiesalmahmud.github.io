---
title: Semi-supervised federated learning that resists poisoned nodes
key: federated-learning
cover: cover-federated.svg
diagram: federated-selection.svg
diagram_alt: >-
  Five clients. Three clean clients pass an accuracy threshold and two poisoned clients do not. The class scores of the clients that passed are averaged, and every client trains to match the result.
diagram_caption: One training round. Poisoned clients are kept out of the average, but they still learn from it.
summary: A federated learning method that uses selective knowledge distillation to keep learning when some participants send bad updates.
period: 2021 to 2023
where: University of Dhaka
role: Undergraduate thesis in a team of two; I wrote the code and designed most of the method
tools: TensorFlow
group: earlier
order: 2
links:
  - { label: "Code on GitHub", url: "https://github.com/kaiesalmahmud/SKD-FL" }
---

In federated learning, many devices train a shared model without sharing
their data. Two practical problems are that most of the data is unlabeled and
that some devices may send corrupted updates.

Our method combines semi-supervised training with knowledge distillation, and
it selects which knowledge to pass on.

- Clients share class scores on a public dataset instead of data or model
  weights, so each one can use a different network.
- Only clients above an accuracy threshold contribute to the shared result.
  The threshold changes every round.
- Each client labels part of its own data with its current model, so it needs
  fewer labeled examples.

In our experiments it stayed robust with up to 40% of the nodes poisoned.

My teammate Syeda Faiza Ahmed wrote the paper, which was published at IEEE
BigData 2025.
