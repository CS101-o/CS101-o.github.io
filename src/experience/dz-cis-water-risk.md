---
title: Scoring the risk of Philadelphia's water mains
summary: At DZ CIS, I develop a web map that scores the risk of 3,543 water mains, with a model that reaches 0.92 AUC and an audit log that makes every score traceable.
date: 2025-11-01
weight: 7
visual: pipes
period: Nov 2025 – present
role: Geospatial Programmer (remote internship)
org: DZ CIS LLC, Philadelphia
stack: [TypeScript, Python, scikit-learn, ArcGIS Maps SDK]
metric: "0.92"
metricLabel: AUC on water-main risk
featured: false
timeline: 3
glance:
  problem: "Show which of Philadelphia's water mains are at risk, with scores people can trace and check."
  did: "Develop a web map with a logistic-regression model, a dependency-free Python API and a tamper-evident audit log."
  result: "0.92 AUC (94% precision, 98% recall) across 3,543 mains, covered by 239 automated tests."
---

## What it is

The Philadelphia Water Asset Risk Viewer is a web map of the city's water mains with a risk score for each one. It covers 3,543 mains across 307 km of pipe, and it was featured at an online conference. The code belongs to the client, so this article describes the work instead.

## The model

The risk scores come from a cross-city logistic-regression pipeline written in Python with scikit-learn. It reaches 0.92 AUC, with 94% precision and 98% recall.

## The software around it

- **Frontend.** Strict TypeScript on the ArcGIS Maps SDK.
- **API.** A Python API with no third-party dependencies.
- **Audit log.** Every risk score is recorded in a hash-chained, append-only log. Each entry includes a fingerprint of the one before it, so any later edit would break the chain and show up.
- **Tests.** 239 automated tests cover the geospatial stack.
