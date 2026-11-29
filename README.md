# Webnify Technologies — Website

Marketing website for **Webnify Technologies** — a full-service studio for web
development, CMS platforms, online stores and SEO.

**Live site:** https://www.webnifytechnologies.com/ (English) and
https://www.webnifytechnologies.com/hu/ (Hungarian).

## What's here

- `index.html` — the English homepage (CSS and the page script are inline)
- `hu/index.html` — the Hungarian homepage, same layout and code
- `assets/` — shared by both pages, so the second page loads from cache:
  - `img/` — WebP images (hero and portfolio captures, About photo), SVG logos,
    favicon and apple-touch-icon
  - `fonts/` — Poppins and Sora (woff2, Latin and Latin Extended subsets)
  - `js/vendor/` — GSAP 3.15 (core, ScrollTrigger, SplitText) and Lenis 1.1.14
  - `js/motion.js` — the scroll animations
- `.htaccess` — compression and browser caching for Hostinger
- `og.jpg`, `robots.txt`, `sitemap.xml`

## Sections

Hero (connected-dots animated background + interactive project showcase) ·
Trust strip · Stats · Services · Selected work · Process · About · Team ·
Testimonials · Latest from the blog · Contact · "Request a quote" modal.

## Tech / features

- **Interactive hero showcase** — a browser frame cycling through live client
  sites: clickable project tabs, 5-second auto-rotate, and a hover interaction
  that smoothly scrolls the preview to reveal the full page
- Responsive (desktop, tablet, mobile) with a mobile menu
- **Motion (GSAP):** the hero enters word by word (pure CSS, so it never waits
  for JavaScript); every section heading rises word by word out of a mask as it
  scrolls in; cards, stats, steps, reviews, form fields and footer columns
  stagger in; the About photo opens with a clip-path reveal; the process line
  draws itself; desktop adds a hero that drifts away on scroll and magnetic
  buttons (section backgrounds stay still, no parallax); a thin cyan reading-progress bar sits on top.
  Respects `prefers-reduced-motion` (no GSAP is even downloaded then) and falls
  back to the original CSS reveals if the scripts cannot load.
- Count-up stats, sticky header, connected-dots canvas network in the hero
- Uniquely designed "Request a quote" modal
- SEO: meta description, canonical, Open Graph, Twitter cards, JSON-LD
  Organization schema, semantic `<main>`, descriptive alt text
- Speed: ~210 KB HTML (was 4 MB with base64 images), images and fonts as
  cached files, first hero capture preloaded on desktop with a 720 px version
  for phones, portfolio captures loaded only when the Work section is near,
  GSAP fetched after the page has loaded, canvases and marquees pause off
  screen, smooth scrolling (Lenis) only on mouse/trackpad devices
- Brand: Deep Navy `#0B2D5B`, Neon Cyan `#00E5FF` (CSS `--accent`; darker
  `--accent2` `#00CFF5`, light text on navy `--accent-hi` `#7DF3FF`, text on
  white `--accent-ink` `#0E7490`, buttons `--grad` with navy text), Light Gray `#F5F7FA`,
  Sora headings, Poppins body. The WhatsApp widget keeps WhatsApp's own green.

## Deploy

The live site is served by GitHub Pages from the `main` branch: every push to
`main` is live on https://www.webnifytechnologies.com/ within a few minutes. The
`CNAME` file holds the custom domain: the www address, which GitHub recommends
for Pages (the bare domain redirects to it). The domain is registered at Hostinger,
and its DNS (Hostinger nameservers) points to GitHub Pages: four `A` records
for `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153)
and a `CNAME` record for `www` to `mrabbasee1.github.io`.

To move to Hostinger hosting (or any static host) instead, upload
`index.html`, the `hu/` and `assets/` folders, `.htaccess`, `og.jpg`,
`robots.txt` and `sitemap.xml` to the web root (`public_html/`) and point the
DNS there. No build or server needed.

After editing `assets/js/motion.js`, raise its `?v=` number in both pages. To
replace an image or font straight away for returning visitors, give it a new
file name (on Hostinger, `.htaccess` lets browsers keep assets for 30 days).

## Roadmap

- Separate pages: Services, Work, About, Contact
- Real team photos and names
- Wire the contact / quote forms to an email or form endpoint
- Final contact details

---

© 2026 Webnify Technologies. Code scaffolded with Claude.

## Projects, services and blog

The site is built by GitHub Pages' built-in Jekyll on every push to `main`
(no Actions, no extra hosting). There is no admin panel: content is edited as
files in this repository.

- **Projects:** one file per project in `_projects/`. The homepage Work section
  (EN and HU) is rendered from them by `_includes/projects.html`.
- **Services:** `_data/services.yml` holds the five service categories and their
  sub-services in both languages (no prices). It feeds the homepage Services
  section, the desktop mega menu (`_includes/svc-mega.html`), the mobile menu,
  the footer list and the Service dropdown of both forms
  (`_includes/svc-options.html`). Menu links are `#svc-<id>` hash links that
  open the matching service on the homepage; they will point to the service
  pages once those exist.
- **Blog:** posts live in `_blog/en/` and `_blog/hu/` (same file name = same
  article in both languages). URLs are `/blog/<slug>/` and `/hu/blog/<slug>/`.
  Layouts: `_layouts/default.html`, `_layouts/post.html`; list:
  `_includes/blog-list.html`; styles: `assets/css/blog.css`; UI strings:
  `_data/i18n.yml`. Categories and tags filter the list page
  (`?category=` / `?tag=`). `published: false` keeps a post as a draft.
  Cover images are in `assets/img/blog/` (1600 x 900).
- The homepage "Latest from the blog" section shows the three newest posts of
  that language automatically. The Blog link in the navigation appears when a
  published post exists. `sitemap.xml` is generated and includes posts.

## Inner pages

- `contact/` and `hu/contact/` use `_includes/contact-page.html` (same form
  endpoint as the homepage).
- Inner pages share the homepage header, mobile menu and footer through
  `_includes/site-header.html`, `_includes/site-footer.html` and
  `assets/css/chrome.css`. These three are generated: after changing the
  homepage header or footer run `python3 _tools/sync_chrome.py`.
- On the homepage "Contact" scrolls to the contact section; on every other
  page it opens the contact page.
- `services/` and `hu/services/` use `_includes/services-page.html`. Sub-service
  descriptions are in `_data/service_details.yml` (keyed by slug). "Get a Quote"
  links open the contact page with `?service=<id or slug>`, which preselects
  the Service field.
- Each sub-service has its own page: `services/<slug>/` and `hu/services/<slug>/`
  (layout `_layouts/service.html`). The page files are generated by
  `python3 _tools/make_service_pages.py`; the text comes from
  `_data/service_details.yml` (description) and `_data/service_includes.yml`
  ("what is included").
- Legal pages: `privacy-policy/`, `terms-of-service/` and their `hu/` versions
  (layout `_layouts/legal.html`).

## Process page, service FAQs, analytics

- `process/` and `hu/process/` render `_includes/process-page.html` from `_data/process.yml`.
- Service FAQs live in `_data/faqs/<category-id>.yml` (three per service, EN + HU). They show on the service page and in FAQPage schema.
- Google Analytics 4 is off until `ga_id` is set in `_config.yml`. The snippet is `_includes/analytics.html`.
- `404.html` is the not-found page; it switches to Hungarian text on `/hu/` URLs.

## Quote popup, cookie consent, loader

- The quote popup on inner pages is copied from the homepage by `_tools/sync_chrome.py` (it is part of `_includes/site-footer.html`). `openQuote()` in `assets/js/chrome.js` opens it.
- `_includes/consent.html` shows the cookie banner and `_includes/analytics.html` loads GA4 only after the visitor accepts. Both are off until `ga_id` is set in `_config.yml`.
- The loading screen is on the two homepages only and shows once per browser session (`#pl`, inline in `index.html` and `hu/index.html`).
- Blog covers named `assets/img/blog/cover-<slug>.jpg` are generated placeholders. Replace with a photo and update `image:` in the post.

## FAQ page and menu order

- `faq/` and `hu/faq/` render `_includes/faq-page.html` from `_data/site_faqs.yml` (general questions, grouped).
- Header menu order: Home, About, Services, Portfolio, FAQs, Blog. Contact is reached through the header button, the mobile menu and the footer.
- Every blog post uses a generated branded cover in `assets/img/blog/cover-<slug>[-hu].jpg`.
