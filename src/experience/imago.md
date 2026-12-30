---
title: Teaching a phonics game to recognise children's movements
summary: At Imago, a consultancy led by a University of Manchester professor, I built the movement-recognition engine for an AR phonics game for young pupils, taking it from chance level to 99.6% accuracy.
date: 2026-03-01
weight: 2
visual: motion
demo:
  drive: 1hLNqJ55uZbRvn27BR0NRfonSqJjwgdSo
period: Oct 2025 – Mar 2026
role: ML / Software Engineer (part-time)
org: Imago
stack: [Python, MediaPipe, CNN, LSTM, Flask, WebSockets, React]
metric: 99.6%
metricLabel: forehand/backhand accuracy, up from chance
featured: true
timeline: 2
glance:
  problem: "An AR phonics game had to recognise children's movements in real time, and the first model was at chance level."
  did: "Turned each movement into one motion-trail image for a CNN, and wrote the Flask WebSocket backend for the React game."
  result: "99.6% forehand/backhand accuracy with 85% fewer false positives, running live at 30 FPS."
---

## The problem

Imago is a software consultancy led by a University of Manchester professor. I worked in a four-person team, supervised by professors, on an augmented-reality phonics game for young pupils, where children play by moving: forehand and backhand swings, and kicks. The game has to recognise each move reliably and in real time.

The first approach classified sequences of body keypoints over time. It performed at chance level.

## The reframe: turn a movement into one picture

Instead of classifying a sequence, I drew it. MediaPipe tracks the body's keypoints, and I drew each move's path as a single "motion-trail" image. Recognising a move became an image-classification problem, which a CNN handles well. (The idea has a long history in computer vision research, going back to motion history images in the 1990s. Here it was the right tool.)

I trained the CNN in Python on more than 500 samples from 15+ pupils, who each repeated the moves. It recognises forehand and backhand at 99.6% accuracy, with 85% fewer false positives, and runs live at 30 frames per second with under 50 ms of latency.

## Kicks

Kicks needed a different model. I trained a three-layer LSTM with geometric gating on sequences of pose landmarks. It scored well on our test data, but closer to 70% in real-world testing with children, a gap I'd want to close next.

## Into the game

I wrote the Flask WebSocket backend that streams the models' predictions into the React game. Two bugs stood between the models and a working game: a race condition in how React kept the score in sync, and a timing deadlock between the game's high-frequency physics loop and the asynchronous AI checks. Fixing both kept the score and the AI's judgement in step.
