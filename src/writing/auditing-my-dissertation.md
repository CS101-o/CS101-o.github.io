---
title: I re-checked my dissertation. The headline result didn't survive.
summary: After submitting, I went back through my own evaluation and found errors that had made one tracker look better than it was. Here is what broke, how I proved each fix, and six checks I now run on any model comparison.
date: 2026-12-08
weight: 12
visual: clusters
metric: 6 checks
metricLabel: for any model comparison
links:
  - label: Read the project article
    url: /projects/event-camera-tracking.html
  - label: Code on GitHub
    url: https://github.com/CS101-o/eventccl-dvs-tracking-neuromorphic-object-tracking-
---

In May 2026 I submitted my final-year dissertation at the University of Manchester. It built nine object trackers for event cameras and concluded that one of them, a shape-aware tracker, was the most robust. After submission I went back through the code and the evaluation line by line. That conclusion did not survive, and neither did several others.

This post covers what broke, how I made sure each fix was real, and the six checks I now run before I believe any comparison between models.

## The project in one paragraph

An event camera reports changes instead of frames: each pixel fires when its brightness changes, much like the retina. My tracker groups those changes into clusters as they arrive, at a fixed cost per event, and follows the cluster that belongs to the target. On top of that baseline I built eight variants that add density weighting, motion prediction, a spiking neural network that predicts velocity, a Kalman filter, spatial pooling and, finally, shape-aware multi-object tracking. I evaluated all nine on 49 recorded sequences, 29,182 frames in total. ([More on the project](../projects/event-camera-tracking.html).)

## What was wrong

None of these errors were exotic, which is exactly why they are worth writing down.

- **The coordinate frame.** The events looked upside down next to the labels, so the evaluator rotated them by 180°. The labels were in fact flipped vertically, not rotated, so the rotation also mirrored the horizontal axis. Trackers were being scored against positions up to about 200 px away from the object they were following.
- **The sensor size.** Six of the nine trackers only clustered events in the top-left 128 × 128 pixels of the 240 × 180 sensor. The other three saw the whole sensor.
- **An off-by-one in the success metric.** Overlap was counted as "IoU ≥ threshold" instead of "IoU > threshold", which added 4.76 points to every success score.
- **Leakage.** The spiking network was trained on a random split of frames from the same sequences it was later tested on, so neighbouring frames sat in both the training and the test data.
- **Labels.** Two sequences were scored against another sequence's labels, repeated frame rows were scored with empty event batches, and unreadable boxes were recorded as a target at (0, 0).

## Proving the fixes, one at a time

Fixing bugs is the easy part. The hard part is knowing that the new numbers differ from the old ones because of the fixes, and not because of something else that changed along the way.

So I started by running the original code unchanged. It reproduced 48 of the 50 published per-sequence results exactly, which confirmed that the published numbers really came from that code. Then I re-ran the benchmark in a chain of configurations, each changing one thing from the one before, and recorded how far each change moved the results.

## The most convincing result was a false one

Partway through, with only two fixes applied (the coordinate frame and the off-by-one), the shape-aware tracker suddenly looked far better than the baseline: 7.9 px better in the median, better on 38 sequences and worse on only 9, p < 0.001. It was exactly the result I had hoped for.

It was also an artefact. The sensor-size bug was still in the code. With the coordinates now correct, targets could appear anywhere on the sensor, and those outside the top-left corner were invisible to the baseline but not to the shape-aware tracker. That is the most likely explanation, and it fits what happened next: with every bug fixed, the advantage disappeared. The shape-aware tracker was better on 19 sequences and worse on 25 (p = 0.43).

## What is true now

With everything fixed, the nine trackers' average errors range from 50 to 63 px. Two baselines that do no tracking at all do better: a box that stays where the target started, and a box fixed at the centre of the frame. The shape-aware tracker has the lowest mean of the nine, but its lead over the basic tracker is not statistically significant once you correct for multiple comparisons.

<figure class="chart" aria-label="Mean centre error by method">
  <h3>Boxes that never move beat every tracker</h3>
  <p class="sub">Mean centre error over 49 sequences, in pixels. Lower is better.</p>
  <div class="bar-row"><span class="lab">Box fixed at frame centre</span><div class="track"><div class="fill base" style="width:46.7%"></div></div><span class="val">29.4 px</span></div>
  <div class="bar-row"><span class="lab">Box left at the start</span><div class="track"><div class="fill base" style="width:51.3%"></div></div><span class="val">32.3 px</span></div>
  <div class="bar-row"><span class="lab">Best tracker (shape-aware)</span><div class="track"><div class="fill" style="width:79.8%"></div></div><span class="val">50.3 px</span></div>
  <div class="bar-row"><span class="lab">Basic tracker</span><div class="track"><div class="fill" style="width:87.9%"></div></div><span class="val">55.4 px</span></div>
  <p class="note">Scale runs from 0 to 63 px, the worst tracker's mean. Orange bars do no tracking at all.</p>
</figure>

The reason lies in the data as much as in the trackers. Most of the source videos were filmed by a camera that follows the target, so the target stays near the middle of the image while the whole background moves. Half the sequences have a mean target movement under 27 px, and in the median sequence only about 10% of the events come from the target. A tracker that follows events ends up following the background.

Where an object really does cross the frame against a quiet background, tracking works: on one sequence the error falls from 96 px for a box left still to 24 px.

The spiking network, which was meant to predict where the target goes next, learned nothing usable. On sequences it had not seen, it did no better than predicting zero motion.

Some things did hold up. The clustering engine, compiled with numba, processes 3.6 to 11.6 million events per second on a laptop CPU, and its output is identical to the reference implementation on all 49 sequences, 6.65 million clusters in total.

## Six checks I now run

1. **Check the coordinate frame with numbers, not by eye.** Score the labels against the data under each possible flip or rotation. The right one is obvious within minutes.
2. **Add baselines that do nothing.** A box that never moves costs nothing to compute, and here it beat every tracker. No comparison between trackers could have shown that.
3. **Test differences, and correct for multiple comparisons.** A 1.7 px difference in mean error was originally presented as superiority. A paired test across sequences shows whether a difference is real.
4. **Fix every known bug before reading a comparison.** A partial fix produced a p < 0.001 result that vanished once the rest were fixed.
5. **Keep training and test data apart, and keep design decisions away from the test set.** Splitting by frame leaks between neighbouring frames. Split by sequence.
6. **Measure what an explanation predicts.** I had blamed the low box overlap on boxes being too small. Logging the box sizes took one extra run and showed they were about three times too wide.

## Where to find it

I wrote a revised edition of the dissertation that lists every change and how much each one moved the results. The corrected code is on [GitHub](https://github.com/CS101-o/eventccl-dvs-tracking-neuromorphic-object-tracking-). If you are evaluating a model for a project or a paper, start with check 2. It is the cheapest, and it would have saved me the most.
