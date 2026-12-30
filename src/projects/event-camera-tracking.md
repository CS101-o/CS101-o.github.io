---
title: Tracking any moving object with a brain-inspired camera
summary: My final-year project. A tracker for event cameras, loosely modelled on how the eye and brain follow motion, built on a clustering algorithm I designed to handle millions of pixel changes per second.
date: 2026-06-01
weight: 1
visual: clusters
wide: true
period: Oct 2025 – Jun 2026
role: Final year project
org: University of Manchester
stack: [Python, numba, PyTorch, snnTorch]
metric: 3.6–11.6 M
metricLabel: pixel changes processed per second
links:
  - label: Code on GitHub
    url: https://github.com/CS101-o/eventccl-dvs-tracking-neuromorphic-object-tracking-
  - label: What broke, and what I learned
    url: /writing/auditing-my-dissertation.html
featured: true
glance:
  problem: "Follow any moving object with an event camera, without first teaching the tracker what the object is."
  did: "Designed a clustering engine and 8 tracker variants modelled on the eye and brain, then re-checked my own evaluation."
  result: "3.6–11.6 million events a second, identical to the reference on 6.65 million clusters; tracking wins clearly when an object crosses the frame (96 → 24 px)."
---

## The problem

An ordinary camera takes a full picture 30 or 60 times a second, whether anything has changed or not. An event camera, also called a dynamic vision sensor (DVS), works more like the eye's retina: each pixel reports only when its own brightness changes. Instead of frames you get a stream of tiny "events", each with a position, a time and whether the pixel got brighter or darker.

The question I worked on: can you follow any moving object in that stream, without first training the tracker on what the object is?

## The idea: copy the eye-to-brain pathway

I loosely modelled the tracker on how we follow something with our eyes. These are working analogies, not claims about neuroscience:

- **The retina is the event camera.** It reports only change.
- **Reacting to motion is clustering.** Nearby events are grouped into objects as they arrive.
- **Smooth pursuit is motion prediction.** A spiking neural network looks at a 64 × 64 window around the target, a "fovea", and predicts where it is heading.
- **"Where" comes before "what".** Only after locating the target does the tracker use its shape to keep hold of the right object.

## The engine: clustering at a fixed cost per event

Everything sits on a clustering algorithm I designed from first principles, called EventCCL. It does a fixed amount of work for each event, however busy the scene, and needs no union-find step to merge cluster labels.

Compiled with numba, it processes 3.6 to 11.6 million events per second, 29 to 106 times faster than the plain Python version. A fast version is only useful if it is also correct, so I checked it against the slow reference loop: across all 49 test sequences, all 6.65 million clusters are identical.

## A ladder of eight trackers

Instead of one large model, I built a ladder: a basic tracker, then eight variants that each add one component aimed at a failure I diagnosed in the baseline (camera motion, textured backgrounds and slow targets):

- density attention, to prefer dense clusters over scattered background events
- motion prediction
- a spiking neural network that predicts velocity, with Kalman-filter coasting through gaps
- spatial pooling
- shape-aware multi-object tracking

Because each rung changes one thing, the ladder shows what each component actually contributes.

## Results, after an honest re-check

After submitting, I audited my own evaluation, found errors, and re-ran everything on 49 sequences (29,182 labelled frames) with held-out folds, corrected statistical tests and baselines that do no tracking at all. The full story is in [a separate post](../writing/auditing-my-dissertation.html). In short:

- **Where an object crosses a quiet scene, tracking clearly works.** On one sequence the error falls from 96 px for a box left still to 24 px. On another, the tracker keeps the target within 50 px in 98.8% of frames, against 50.0% for a still box.
- **The shape-aware tracker was the best of the nine on 21 of 49 sequences.**
- **On average, though, boxes that never move beat every tracker.** In most of these videos the camera follows the target, so the target barely moves in the image while the background produces most of the events.

## What I'd try next

The spiking network did not learn usable motion predictions on sequences it hadn't seen, but I don't think the idea is finished. Next I'd like to try direction-tuned neurons, in the style of the head-direction cells used by RatSLAM.
