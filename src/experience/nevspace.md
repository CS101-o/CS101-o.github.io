---
title: A live telemetry interface for a rocketry team
summary: For Nevspace, I built a Python and OpenGL interface that shows live flight data at 100 ms latency and sends commands back. The company sold it to a rocketry team for national competitions.
date: 2025-10-01
weight: 4
visual: telemetry
demo:
  drive: 18FEDlvh6PuZfmDgJ2aR-5-ia_fr_900w
period: Oct 2024 – Oct 2025
role: GUI & Telemetry Developer (paid project)
org: Nevspace
stack: [Python, OpenGL]
metric: 100 ms
metricLabel: telemetry latency
links:
  - label: nevspace.com
    url: http://nevspace.com
featured: false
timeline: 5
glance:
  problem: "A rocketry team needed to watch live flight data and send commands back."
  did: "Built a Python and OpenGL interface that speaks the flight computer's binary protocol directly."
  result: "100 ms telemetry latency, and software the company sold to a rocketry team for national competitions."
---

## What I built

A desktop interface, written in Python and OpenGL, that reads live data from a rocket's flight computer, displays it with 100 ms latency, and sends commands back to the flight computer.

## Talking to the hardware

I implemented the flight computer's binary communication protocol directly, so the interface talks to the hardware without a middle layer.

## Where it went

Nevspace sold the software to a rocketry team, who use it at national aerospace competitions.
