---
title: "Core Web Vitals explained: what they measure and how to improve them"
meta_title: "Core Web Vitals Explained and How to Improve Them | Webnify"
description: "LCP, INP and CLS in plain language, the targets Google recommends, and the fixes that usually move each number."
date: 2026-11-18 09:00:00 +0100
categories: [Web Development]
tags: [performance, Core Web Vitals, page speed]
image: /assets/img/blog/cover-core-web-vitals-explained.jpg
image_alt: "Developer working on code across two monitors"
---
Core Web Vitals are three measurements Google uses to describe how a page feels to a real visitor: how fast it shows up, how quickly it reacts, and how steady it stays while loading.

## The three numbers

| Metric | What it measures | Good |
|---|---|---|
| **LCP** (Largest Contentful Paint) | How long until the main content is visible | 2.5 seconds or less |
| **INP** (Interaction to Next Paint) | How quickly the page responds to a tap, click or key press | 200 milliseconds or less |
| **CLS** (Cumulative Layout Shift) | How much the layout jumps around while loading | 0.1 or less |

Google counts a page as passing when at least 75% of real visits meet the target.

## Improving LCP

- Serve the hero image in a modern format (WebP or AVIF) at the size it is displayed.
- Preload the hero image and do not lazy-load it.
- Use fast hosting or a CDN, and cache pages where possible.
- Load fonts with `font-display: swap` and host them yourself.

## Improving INP

- Ship less JavaScript. Remove unused apps, plugins and tracking scripts.
- Load third-party scripts (chat widgets, analytics, ads) after the page is usable.
- Break long tasks into smaller pieces so the browser can respond in between.

## Improving CLS

- Give every image and video a `width` and `height`, or a CSS `aspect-ratio`.
- Reserve space for banners, embeds and ads before they load.
- Avoid inserting content above what the visitor is already reading.

## How to measure

Use PageSpeed Insights for a single page, and the Core Web Vitals report in Google Search Console for the whole site. Field data (real visitors) matters more than a single lab score, and it updates over a 28-day window, so give a fix a few weeks before judging it.

Want a speed review of your site? [Send us the URL](/contact/).
