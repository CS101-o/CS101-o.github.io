---
# Copy this file into src/projects/, src/experience/ or src/writing/ and rename it.
# The file name becomes the address: src/projects/my-robot.md -> /projects/my-robot.html
# Lines starting with # are notes and can be deleted.

title: A short headline that says what you did
summary: One or two sentences. Shown on the cards and at the top of the article.
date: 2026-12-01          # Writing posts are sorted by this, newest first
weight: 12                # projects/experience: position in the home-page grid, lowest first
period: Jan – Mar 2026    # shown as "When"
role: What you were        # e.g. "ML Engineer (part-time)" or "Coursework, team of 3"
org: Where you did it      # optional
stack: [Python, PyTorch]   # optional, shown as tags
metric: "92%"             # the one number that matters most, shown in orange
metricLabel: what the number measures

# The moving tile at the top of the card and the article. Pick one sketch:
# tracker, clusters, motion, skin, telemetry, airfoil, pipes, graph, nli, spikes, hack, rank
visual: graph

# Optional demo. Any of these can be used on their own or together:
demo:
  drive: 1AbCdEfGhIjK          # Google Drive file id: the article gets a "Watch the demo" player
  clip: /assets/video/my-robot-loop.mp4   # short muted loop that plays on the card
  video: /assets/video/my-robot.mp4       # full video with controls at the top of the article
  poster: /assets/img/my-robot.jpg        # still image shown before a video loads

featured: false            # true puts it in "Selected work" on the home page (keep it to 3–5)
timeline: 6                # experience only: position on the home-page timeline, lowest first

# Three short lines shown at the top of the article (and on featured rows). Plain words, no jargon.
glance:
  problem: "What needed solving, in one sentence."
  did: "What you built or changed, in one sentence."
  result: "The outcome, with the number that proves it."

links:                     # optional buttons; the first one is filled in
  - label: Code on GitHub
    url: https://github.com/CS101-o/your-repo
draft: true                # hidden from the published site until you delete this line
---

## The problem

What needed solving, and why it was hard. Two or three sentences a non-specialist can follow.

## What I built

The approach in plain words. Name the tools where they matter.

## How it works

The interesting decisions. A picture helps: put it in src/assets/img/ and write
![What the picture shows](../assets/img/my-picture.png)

## Results

The numbers, with what they were compared against.

## What I learned

One or two honest lessons.
