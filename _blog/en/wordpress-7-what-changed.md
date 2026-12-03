---
title: "WordPress 7.0: what changed and what site owners should do"
meta_title: "WordPress 7.0: What Changed for Site Owners | Webnify"
description: "WordPress 7.0 brought built-in AI connections, a redesigned admin and a higher PHP requirement. What shipped, what was postponed and how to update safely."
date: 2026-12-03 11:00:00 +0100
categories: [Web Development]
tags: [WordPress, WordPress 7, AI, updates]
image: /assets/img/blog/cover-wordpress-7-what-changed.jpg
image_alt: "WordPress 7 cover"
---
WordPress 7.0, named "Armstrong", was released on 20 May 2026. It is the biggest change to the dashboard in more than a decade and the first version with AI connections built into core. If your site is still on an older version, this is what the update involves.

## What is new

**AI built in, switched off by default.** WordPress now includes an AI client and a Connectors screen in Settings, where you can link an AI provider. Anthropic, Google and OpenAI are the default options. Nothing is sent anywhere until you opt in and add your own account. An official AI plugin adds experimental tools such as alt-text suggestions and excerpt drafts.

**A redesigned admin.** The dashboard has its first major visual overhaul since 2013, with a new colour scheme, a command palette you open with Ctrl+K or Cmd+K, and a Fonts screen under Appearance. The project set WCAG 2.2 AA as its accessibility target.

**Better review tools.** Notes in the editor now send email notifications when someone is mentioned, and a Suggestions mode lets a reviewer propose edits that the author accepts or rejects. Visual Revisions show what changed between saved versions.

**New editor blocks and options.** Breadcrumbs and Icon blocks, lightbox slideshows for galleries, video backgrounds in Cover blocks, the option to show or hide a block by device, and custom CSS per block.

## What did not make it

Real-time collaboration, where several people edit the same post at once, was removed twelve days before launch. Matt Mullenweg said he was not confident the approach was robust enough for core. It can still be tested through the Gutenberg plugin and is planned for a later release. Some previewed blocks, including Tabs and Table of Contents, also did not ship in core.

## The requirement that catches people out

The minimum PHP version rose to 7.4. Sites running PHP 7.2 or 7.3 stay on the WordPress 6.9 branch and receive security updates only. Check your hosting panel for the PHP version before anything else.

## How to update safely

1. **Check PHP.** Move to a supported version first, and test the site after that change on its own.
2. **Take a full backup** of files and database, and confirm you can restore it.
3. **Update on a staging copy.** Most hosts offer one-click staging.
4. **Update plugins and theme first,** then WordPress.
5. **Test what earns money:** forms, checkout, bookings, search and login.
6. **Check custom blocks and page builders.** The editor now runs newer blocks inside an iframe, which can affect older custom code.
7. **Update the live site at a quiet time** and keep the backup for a few weeks.

## Should you switch on the AI features?

Only with a purpose. Alt-text suggestions and excerpt drafts save time on large sites, but a person should still review them. Remember that connecting a provider sends content to that provider, so check your privacy policy and what the provider does with the data.

## Our view

Version 7.0 is a worthwhile update, and staying on an old PHP version is the bigger risk. Plan the update, test it on staging and treat the AI tools as optional extras.

## Sources

- [DreamHost: WordPress 7.0 "Armstrong"](https://www.dreamhost.com/blog/wordpress-7-0/)
