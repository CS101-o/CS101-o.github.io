---
title: An on-device legal assistant for UK contract law
summary: A team project that answers contract-law questions for non-experts without leaving the user's machine. I architected its retrieval core and designed the evidence filter that raised F1 4.3×.
date: 2026-03-01
weight: 8
visual: graph
period: 2025 – 2026
role: Retrieval core, team of 3
stack: [Python, ChromaDB, NetworkX, Llama, Qwen]
metric: 4.3×
metricLabel: higher evidence-detection F1
links:
  - label: Code on GitHub
    url: https://github.com/CS101-o/Law_and_innovation_society
featured: false
glance:
  problem: "Help non-experts with UK contract law without their documents leaving their machine."
  did: "Architected the retrieval core, which searches by meaning and by links between legal concepts, and designed an evidence filter."
  result: "Evidence-detection F1 up 4.3×, from 0.095 to 0.407."
---

## What it is

We built an assistant that helps non-experts with UK contract law and runs fully on-device, so a user's documents never leave their machine.

## How it works

The assistant combines five parts:

- **Routing.** A small model, TinyLlama, decides what kind of question is being asked.
- **Search by meaning.** ChromaDB vector search finds passages whose meaning is close to the question.
- **Search by links.** A NetworkX knowledge graph follows connections between legal concepts, so related rules come back together.
- **Legal analysis.** A fine-tuned Llama 3.1 8B writes a structured analysis in IRAC form: issue, rule, application, conclusion.
- **Plain English.** Qwen 7B rewrites the answer for someone without legal training.

I architected the retrieval core: the vector search, the knowledge graph, and how the two work together.

## The evidence filter

Search returns many passages that look related but aren't evidence for the answer. To separate the two, I designed a lightweight classifier: TF-IDF features plus handcrafted legal features, fed into a support vector machine (SVM).

Training data came from a rule-based labelling engine, which produced 500 labelled pairs in under 10 seconds. The filter raised evidence-detection F1 4.3×, from 0.095 to 0.407.
