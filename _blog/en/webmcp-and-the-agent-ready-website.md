---
title: "WebMCP and the agent-ready website: what is coming to the browser"
meta_title: "WebMCP and the Agent-Ready Website Explained | Webnify"
description: "Chrome is testing WebMCP, a proposed standard that lets websites offer actions to AI agents. What it is, what stage it is at and how to prepare."
date: 2026-12-03 09:00:00 +0100
categories: [Web Development]
tags: [WebMCP, AI agents, Chrome, web standards]
image: /assets/img/blog/cover-webmcp-and-the-agent-ready-website.jpg
image_alt: "WebMCP cover"
---
Until now a website had two kinds of visitors: people and search crawlers. A third kind is arriving. AI agents that run in the browser can open a site and try to complete a task for the user, such as booking a slot or filling in a quote form. Chrome's 2026 updates show how browsers plan to support this.

## What WebMCP is

WebMCP is a proposed open web standard. It lets a website describe the actions it offers, such as "search products", "check availability" or "submit an enquiry", as structured tools that a browser-based agent can call. Without it, an agent has to guess its way through buttons and forms the way a person would, which is slow and often wrong.

## What stage it is at

It is early. Chrome's I/O 2026 summary describes WebMCP as proposed, with an experimental origin trial starting in Chrome 149. An origin trial is a test period for developers, not a finished feature. Support in Gemini in Chrome is described as coming soon, without a date. Other browsers have not committed to it in that announcement.

So this is something to understand and plan for, not something to rebuild your site around today.

## Other browser changes worth knowing

The same Chrome update listed several related items:

- **Built-in AI.** The Prompt API is now stable in Chrome, so a page can use an on-device model for tasks like summarising or classifying text without sending data to a server.
- **Measuring app-style sites.** A Soft Navigations API is planned, which brings Core Web Vitals measurement to single page applications.
- **Smoother page changes.** Element-scoped view transitions are available in Chrome 147.
- **Simpler sign-in.** A unified flow for passwords and passkeys managed by the browser.

## How to prepare without waiting

Most of what makes a site ready for agents also makes it better for people and search engines:

1. **Use real HTML elements.** Buttons should be buttons, links should be links, and form fields need proper labels.
2. **Keep forms simple.** Clear field names, sensible validation messages and no unnecessary steps.
3. **Make key actions reachable by URL.** A product, a booking page or a quote form should each have its own address.
4. **Add structured data** for products, services, FAQs and contact details.
5. **Keep the site fast.** Agents, like people, give up on pages that stall.
6. **Do not rely on CAPTCHAs alone** for every step, and decide which actions you are happy for an agent to perform.

## Our view

For most small businesses the right move in 2026 is to get the foundations right and watch the standard. If your site is built on clean, accessible markup, adding agent tools later is a small job. If it is a pile of scripts with unlabeled buttons, both people and agents struggle with it already.

## Sources

- [Chrome for Developers: 15 updates from Google I/O 2026](https://developer.chrome.com/blog/chrome-at-io26)
