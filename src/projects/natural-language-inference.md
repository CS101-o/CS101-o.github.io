---
title: "Natural language inference: from a scratch-built model to a ModernBERT ensemble"
summary: Coursework in a team of three, building models that decide whether one sentence follows from another. I built the ELMo stage of our from-scratch model and trained the transformer ensemble. It scored 39.5/40.
date: 2026-04-24
weight: 9
visual: nli
period: 2025 – 2026
role: Team of 3, Natural Language Understanding coursework
org: University of Manchester
stack: [Python, ELMo (AllenNLP), Hugging Face, ModernBERT]
metric: 94.22%
metricLabel: macro-F1, two-model ensemble
links:
  - label: Code on GitHub
    url: https://github.com/VP1606/NLU-CW
  - label: Poster (PDF)
    url: https://drive.google.com/file/d/1MjEIcvSrSZbPDL95KNyR9tjqqd5HjiK8/view?usp=sharing
featured: false
glance:
  problem: "Decide whether one sentence follows from another, with and without large pre-trained models."
  did: "Built the ELMo stage of our from-scratch model and trained a two-model ModernBERT ensemble."
  result: "94.22% macro-F1, training cut from 22 h to 15 min per epoch, and a coursework mark of 39.5/40."
---

## The task

Given a premise, "The cat sat on the mat.", and a hypothesis, "A cat is resting.", does the premise entail the hypothesis? We treated this as a yes-or-no classification, with 24,432 training pairs and 6,736 development pairs, scored by macro-F1.

The coursework had two tracks. In the first, pre-trained transformers were banned, so everything had to be engineered from scratch. In the second, large pre-trained models were allowed and the question was how best to fine-tune them.

## Track one: OracleNet, built from scratch

Our from-scratch model, OracleNet, is based on ResESIM. Each word goes in as a 1,477-number vector that combines five kinds of features: GloVe word vectors, ELMo contextual embeddings, a character-level CNN, part-of-speech tags and three negation features we designed ourselves.

My part was the ELMo stage. Re-computing ELMo embeddings on every epoch cost about 22 hours. Pre-computing all the embeddings once brought an epoch down to about 15 minutes, which made tuning the model practical. OracleNet reached 70.41% macro-F1.

## Track two: a ModernBERT ensemble

I trained the ensemble: two ModernBERT-large models of 395 million parameters each. One starts from the base model (92.83% on its own); the other starts from a version already adapted to inference tasks (94.00%). To fit them on a 16 GB T4 GPU, I used mixed precision and 4× gradient accumulation.

Combining them with weights of 0.4 and 0.6, and tuning the decision threshold to 0.43, gave 94.22% macro-F1, above either model alone.

## What we found

- Starting from an inference-adapted model was worth 1.17 points on its own.
- The two models made different mistakes, so the ensemble beat both.
- The 23.8-point gap between the two tracks shows how much large-scale pre-training is worth on this task.

The coursework scored 39.5 out of 40.
