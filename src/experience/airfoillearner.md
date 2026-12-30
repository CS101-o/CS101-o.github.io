---
title: "AirfoilLearner: designing wings with machine learning"
summary: I lead a six-person team building FlowSense, which predicts airflow with transformer models and lets engineers describe design goals in plain English. Part of Google for Startups, with £10k of funding.
date: 2025-05-01
weight: 5
visual: airfoil
period: May 2025 – present
role: Project Lead & Founder
org: AirfoilLearner
stack: [PyTorch, scikit-learn, Pydantic, pytest, Docker]
metric: ~100
metricLabel: early users of FlowSense
links:
  - label: airfoillearner.com
    url: https://airfoillearner.com
featured: true
timeline: 4
glance:
  problem: "Wing design depends on airflow simulations that are slow and expensive to run."
  did: "Lead the team behind FlowSense: transformer models that predict airflow, a plain-English layer, and a classifier that picks which simulations to run."
  result: "About 100 early users, £10k of funding, and 65+ mutation-tested unit tests."
---

## The problem

Designing an airfoil, the cross-section of a wing or blade, usually means running computational fluid dynamics (CFD) simulations, which are slow and expensive. Each design idea costs another round of simulation.

## FlowSense

FlowSense, our product, has about 100 early users. It pairs two things:

- **Surrogate models.** PyTorch transformer models that predict the results of a simulation without running it.
- **A plain-English layer.** An engineer describes a goal in words, and FlowSense turns it into the CFD parameter changes needed to test it.

## Choosing which simulations to run

To train the surrogates, we generate data with real simulations, so every run has to count. I designed a Gaussian-process classifier that predicts, before any simulation runs, whether a candidate airfoil will mesh and converge in RANS CFD. It steers data generation towards designs that are both feasible and informative, an approach called active learning.

A classifier that steers spending has to be honest about its confidence, so I checked its calibration with reliability diagrams, expected calibration error, Brier score and ROC AUC on grouped train and test splits.

I also built the design vector the system searches over: 18 numbers (a CST representation) with geometric constraints enforced by construction, verified on 158 airfoils from the UIUC database. And I wrote the labelling logic that turns logged mesh attempts into training data, separating failures caused by the shape from failures caused by the tooling.

## How we build

I write code test-first: more than 65 unit tests, checked by mutation testing, using pytest, Pydantic and Docker. Code is merged through review with teammates who own the meshing (Construct2D) and the RANS solver (SU2).

## The team

I lead a six-person international team with the University of Toronto Machine Intelligence Student Team (UTMIST). After customer-discovery interviews with CFD engineers, we secured £10k through the Masood Entrepreneurship Centre's Venture Builder.
