---
title: Semi-supervised federated learning that resists poisoned nodes
key: federated-learning
summary: A federated learning method that uses selective knowledge distillation to keep learning when some participants send bad updates.
period: 2021 to 2023
where: University of Dhaka
role: Undergraduate thesis in a team of two; I wrote the code and designed most of the method
tools: TensorFlow
group: earlier
order: 2
links:
  - { label: "Paper", url: "https://doi.org/10.1109/BigData66926.2025.11400749" }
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

{% include figure.html src="skd-framework.png" alt="Two private models learn from public and private data, produce class scores, and learn from the averaged scores" caption="The framework, as shown in our paper." %}

In our experiments it stayed robust with 40% of the nodes poisoned. In the
supervised test on handwritten letters, poisoning 4 of 10 clients cut the
accuracy of the honest clients from about 80% to 66%. Selecting clients by
average accuracy brought it back to about 80%.

{% include figure.html src="skd-results.png" alt="Two line charts of test accuracy over 20 rounds for non-poisoned and poisoned clients. The curve without selection stays lowest in both." caption="Test accuracy with 4 of 10 clients poisoned, on the balanced handwritten letters data. The blue curve is the baseline without selection, and the others are our selection rules." %}

My teammate Syeda Faiza Ahmed wrote the paper, which was published at IEEE
BigData 2025.
