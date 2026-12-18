---
title: Eco
description: An AI content engine that turns articles, PDFs and audio into posts for LinkedIn and X, carousels and video scripts.
kind: In progress · Founder · 2026
stack: [Next.js, TypeScript, Claude, ElevenLabs]
order: 0
translationKey: eco
---

## What it is

Eco is the product I'm building right now. You give it your sources, such as an article, a PDF, a link or an audio file, and it gives you back drafts ready to post on LinkedIn and X, carousels with images and scripts for video. The idea is that one good idea becomes a week of content, without sounding generic.

## How the engine works

At the heart of Eco is a content engine that works in four steps:

1. it reads the sources and pulls out the signals that matter
2. it writes four different hooks for the same idea
3. a critic scores them and picks the best one
4. it drafts the full post from the winning hook

Each step uses the model that fits it best: a large one writes the candidates, a fast one critiques them, and another adapts the text to each network and writes the video scripts. That keeps quality up and the cost per draft low.

## Where it stands

It's in progress. It already generates drafts, images and carousels, and I'm now wiring up direct publishing to LinkedIn and X and per-post metrics. I write about it on the blog as it moves forward.
