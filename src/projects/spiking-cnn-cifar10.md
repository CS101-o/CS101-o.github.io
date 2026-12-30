---
title: How should a spiking network see an image?
summary: Coursework comparing ways to turn an image into spikes for a convolutional spiking network. Latency coding beat rate coding on CIFAR-10, and the final model reached 72.14% test accuracy.
date: 2026-05-01
weight: 10
visual: spikes
period: Jan – May 2026
role: Coursework
org: University of Manchester
stack: [Python, PyTorch, snnTorch]
metric: 72.14%
metricLabel: CIFAR-10 test accuracy
links:
  - label: Code on GitHub
    url: https://github.com/CS101-o/COMP34212_CSNN_CIFAR10
featured: false
glance:
  problem: "Find the best way to turn an image into spikes for a spiking neural network."
  did: "Swept spike encodings, timesteps and learning rates on CIFAR-10, and diagnosed where training went silent."
  result: "Latency coding beat rate coding (65.85% vs 63.09%), and the final model reached 72.14%."
---

## The question

Spiking neural networks pass information as spikes over time, so an image has to be converted into spikes before the network can see it. Two common ways to do that:

- **Rate coding.** A brighter pixel fires more often.
- **Latency coding.** A brighter pixel fires earlier.

I compared them on CIFAR-10, a standard benchmark of small colour images in ten classes, using a convolutional spiking network built with PyTorch and snnTorch.

## How I tested it

I swept the number of timesteps, the learning rate and the spike encoding, and compared the results. Latency coding beat rate coding, 65.85% against 63.09%.

The sweep also exposed a failure. At a learning rate of 10⁻², the network went silent: neurons stopped spiking, so the surrogate gradients used to train spiking networks had nothing to flow through, and learning stalled.

## Results

The final three-layer model reached 72.14% test accuracy, with a gap of only 0.03% between training and test accuracy, so it was not overfitting.
