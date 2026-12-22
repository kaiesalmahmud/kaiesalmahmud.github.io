---
title: Federated learning with selective knowledge distillation
description: How we tested an adaptive selection rule when four of ten clients sent poisoned updates in a handwritten letter recognition task.
---

## Deciding which clients to learn from

In our undergraduate research, each device trained its own model on local
data. The devices then scored the same public examples and shared their
class scores. This let them learn from one another even when they used
different neural networks.

I designed most of the algorithms and wrote the code. In each round, we
set an accuracy threshold and averaged scores from clients that cleared
it. Each model could also assign labels to some of its own unlabeled data,
reducing the need for hand-labeled examples.

## A test with four poisoned clients

In a supervised experiment on handwritten letters, poisoning four of ten
clients reduced the other clients’ accuracy from about 80% to 66%. With
the round’s average accuracy as the selection threshold, their accuracy
returned to about 80%. We published the work at IEEE BigData 2025.
