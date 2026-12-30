---
title: "Reactive skin: a spiking neural network on a microcontroller"
summary: With a Cambridge EduX team, I ran a spiking neural network 200 times a second on an ESP32 to power a reactive artificial skin that learns to recognise touch.
date: 2026-11-15
weight: 3
visual: skin
demo:
  drive: 17ncGg8EuvNIR8CWNgYlnw1FXYRVFpp2G
period: Nov 2026
org: Cambridge EduX team
stack: [C++, ESP32]
metric: 200 Hz
metricLabel: network updates per second on an ESP32
featured: true
glance:
  problem: "Run a brain-inspired neural network on a tiny, cheap chip, fast enough to react to touch."
  did: "Wrote it in portable C++ with no dynamic memory, so it's tested on a laptop before it goes onto the ESP32."
  result: "200 updates a second on the ESP32, and 78–92% touch accuracy on data it hadn't seen."
---

## What it is

A reactive artificial skin: a touch-sensitive surface driven by a spiking neural network, the kind of brain-inspired network in which neurons communicate with discrete spikes rather than continuous values. The network runs on an ESP32, a small, inexpensive microcontroller.

## Engineering for a tiny chip

Microcontrollers have very little memory, so I wrote the network in portable, header-only C++ with no dynamic memory allocation at all. That keeps its memory use fixed and predictable, and it means the exact same code compiles and runs unchanged on a laptop, where it can be tested properly before it goes onto the chip.

On the ESP32, the network updates 200 times a second.

## Results

I trained a spiking touch classifier that reaches 78% to 92% accuracy on held-out data. The board streams telemetry over USB 100 times a second to a visualiser that shows all 198 neurons firing.
