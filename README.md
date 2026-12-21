# PIXA Documentation

<p align="center">
  <img src="assets/favicon.svg" width="88" height="88" alt="PIXA aperture mark">
</p>

<h1 align="center">PIXA</h1>

<p align="center">
  <strong>Buyer documentation for the PIXA photography &amp; videography studio platform</strong><br>
  A dynamic CMS Studio, Banner Studio, Email Studio, media library with S3 + CloudFront, shop, services workspace, Space console and customer account centre — one Django project.
</p>

<p align="center">
  <a href="https://pixa.dakidarts.com"><img alt="Documentation site" src="https://img.shields.io/badge/docs-pixa.dakidarts.com-f39c12?style=flat-square"></a>
  <a href="https://demo-pixa.dakidarts.com"><img alt="Live demo" src="https://img.shields.io/badge/demo-demo--pixa.dakidarts.com-111111?style=flat-square"></a>
  <img alt="Version" src="https://img.shields.io/badge/version-1.0.0-f39c12?style=flat-square">
  <img alt="Django" src="https://img.shields.io/badge/Django-6.1-0C4B33?style=flat-square">
  <img alt="Python" src="https://img.shields.io/badge/Python-3.12%2B-3776AB?style=flat-square">
  <img alt="Editions" src="https://img.shields.io/badge/editions-Dakidarts%20%7C%20Codester%20%7C%20Demo-111111?style=flat-square">
</p>

<p align="center">
  <a href="https://pixa.dakidarts.com"><strong>Read the docs online</strong></a>
  &nbsp;·&nbsp;
  <a href="manual.html">Operator manual</a>
  &nbsp;·&nbsp;
  <a href="features.html">Feature catalogue</a>
  &nbsp;·&nbsp;
  <a href="changelog.html">Changelog</a>
</p>

---

## Hero

<p align="center">
  <a href="assets/screenshots/public-home.png">
    <img src="assets/screenshots/public-home.png" alt="The PIXA public home page in dark theme: editorial photography studio hero, coverflow and latest work." width="100%">
  </a>
  <sub>The PIXA public site — every section rendered from published CMS pages and theme tokens.</sub>
</p>

## What is PIXA?

PIXA is a complete studio platform: the public marketing site you sell the studio with, and **Space** — the console where the studio runs its work. Nothing about the brand is hard-coded. Site name, URLs, contact details, socials, logos, fonts, colours, languages and SEO defaults live in **SiteSettings**, **ThemeSettings**, **SocialLink** and **Menu**, all editable in `/space/settings/`.

- **CMS Studio** — 22 registered block types, draft/publish pipeline, revisions, editing locks, presets, scheduled publishing, per-page SEO + Open Graph/social image, theme token rail, live device preview.
- **Email Studio** — block-based rich email editor with a full WYSIWYG toolbar, media-library image picker, real template previews, campaign templates, and transactional overrides for every built-in email.
- **Banner Studio** — announcement bars, inline strips and image/video popups with templates, targeting, scheduling, translations, impressions and clicks.
- **Media library + S3/CloudFront** — folders, uploads, variants, focal points, rich right-side telemetry drawer, usage tracking, protected private files, runtime storage driver, local-to-CDN sync and CloudFront invalidation.
- **Commerce** — catalogue, discounts, reviews, cart, checkout, wishlist, orders, invoices, returns and pluggable hosted payments (Stripe, PayPal, Paystack, Flutterwave) with signed webhooks and refunds.
- **Services** — services, packages, briefs, proposals, engagements, deliverables, invoices, bookings and a public client workspace.
- **Space console & Account centre** — theme-aware sidebar, grouped navigation, console search, settings, team, health, license and a rich customer account centre with profile photo and left navigation.
- **Three editions** — Dakidarts (LicenseHub enforced), Codester (marketplace licence) and Demo (read-only).

## Screenshots

Real captures from the running product, not mock-ups.

| | |
| :---: | :---: |
| [![Space overview](assets/screenshots/space-overview.png)](assets/screenshots/space-overview.png) **Space overview** — grouped console, live counters, system health | [![CMS Studio](assets/screenshots/cms-studio.png)](assets/screenshots/cms-studio.png) **CMS Studio** — left-rail panels for sections, SEO, history and settings |
| [![Email Studio templates](assets/screenshots/email-studio.png)](assets/screenshots/email-studio.png) **Email Studio** — rendered template previews that fit their cards | [![Email editor](assets/screenshots/email-editor.png)](assets/screenshots/email-editor.png) **Email editor** — rich WYSIWYG blocks, inspector and live preview |
| [![Banner Studio](assets/screenshots/banner-editor.png)](assets/screenshots/banner-editor.png) **Banner Studio** — templates, rich body editor and live preview | [![Media library](assets/screenshots/media-library.png)](assets/screenshots/media-library.png) **Media library** — grid, filters and rich asset drawer |
| [![Media drawer](assets/screenshots/media-drawer.png)](assets/screenshots/media-drawer.png) **Media drawer** — telemetry, variants, usages and actions | [![Storage & CDN](assets/screenshots/storage-cdn.png)](assets/screenshots/storage-cdn.png) **Storage & CDN** — S3, CloudFront sync and invalidation |
| [![Account centre](assets/screenshots/account-centre.png)](assets/screenshots/account-centre.png) **Account centre** — profile photo, left navigation and activity | [![Products](assets/screenshots/products.png)](assets/screenshots/products.png) **Products** — catalogue, stock and publishing state |
| [![Orders](assets/screenshots/orders.png)](assets/screenshots/orders.png) **Orders** — payment and fulfilment desk | [![Payments](assets/screenshots/payments.png)](assets/screenshots/payments.png) **Payments** — provider payments, refunds and webhook events |
| [![Services](assets/screenshots/services.png)](assets/screenshots/services.png) **Services** — offer, briefs, proposals and invoices | [![Settings](assets/screenshots/settings.png)](assets/screenshots/settings.png) **Settings** — dynamic branding, theme tokens and socials |

<details>
<summary>More captures: health, licensing, pages and the public site</summary>

| | |
| :---: | :---: |
| [![Pages](assets/screenshots/space-pages.png)](assets/screenshots/space-pages.png) **Pages** | [![Health](assets/screenshots/health.png)](assets/screenshots/health.png) **Health** |
| [![License](assets/screenshots/license.png)](assets/screenshots/license.png) **License console** | [![Public home](assets/screenshots/public-home.png)](assets/screenshots/public-home.png) **Public home** |

</details>

## Documentation map

| Page | What it covers |
| --- | --- |
| [`index.html`](index.html) | Overview, feature highlights, screenshot gallery, quick start and editions |
| [`features.html`](features.html) | Detailed catalogue of the nine product areas |
| [`manual.html`](manual.html) | Operator manual: install, settings, Space, Studio, media/CDN, commerce, services, email, banners, account, deployment, licensing, troubleshooting and FAQ |
| [`changelog.html`](changelog.html) | Release notes for version 1.0.0 |
| [`404.html`](404.html) | Designed error page (noindex) |

Supporting assets: `assets/css/docs.css`, `assets/js/docs.js`, `assets/screenshots/`, `assets/favicon.svg`, `sitemap.xml`, `robots.txt` and `.nojekyll`.

## Preview locally

The documentation site is plain, dependency-free HTML, CSS and JavaScript. Every page opens directly from the filesystem; a local server is optional.

```bash
python3 -m http.server 8090 --directory documentations
```

Then open <http://127.0.0.1:8090/>.

## Project quick start

Requires Python 3.12+ and Django 6.1. The product repository ships a virtualenv-friendly `requirements.txt`.

```bash
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt

# .env — at minimum
# DJANGO_SECRET_KEY=change-me
# PIXA_SITE_URL=http://127.0.0.1:8061

python manage.py migrate
python manage.py createsuperuser
python manage.py seed_pixa
python manage.py runserver 8061
```

- Public site: <http://127.0.0.1:8061/>
- Customer account centre: <http://127.0.0.1:8061/account/>
- Space console: <http://127.0.0.1:8061/space/>

`seed_pixa` is idempotent: it seeds pages, menus, socials, theme defaults, Email Studio templates and demo content without overwriting existing rows.

## Production notes

- **Media**: configure Amazon S3 + CloudFront from **Space → Media → Storage**, test the bucket, then sync local media to the CDN. When a CDN domain is configured, public media URLs switch to the CDN automatically. Private assets stay behind signed, expiring links.
- **Payments**: add credentials per provider in **Space → Payments → Providers** (secrets are encrypted at rest). Point each provider's webhook at `/payments/webhook/<provider>/`; webhook events are stored once per event id and processed idempotently.
- **Email**: configure an SMTP, SendGrid, Mailgun, Postmark, Amazon SES or console provider in **Space → Newsletter → Providers**. Published templates marked *Use as transactional override* replace the matching built-in email at runtime.
- **Editions**: `PIXA_EDITION=dakidarts|codester|demo`. The Dakidarts edition enforces LicenseHub certificates; the Codester build prunes the hub client; the demo edition is read-only.
- **Deployment**: production runs under gunicorn on `127.0.0.1:8061` behind reverse proxy. See `manual.html#deployment`.

## Design system

- Near-black editorial surfaces, warm amber accent, full hairline borders and soft depth.
- **Fraunces** for display, **Outfit** for body, **JetBrains Mono** for labels.
- Both dark and light themes are first-class across the public site, Space console and documentation.
- No dots as decoration, no pulsing elements, no underlined links, no unstyled native controls.
- All motion respects `prefers-reduced-motion`.

## Editing the docs

- Keep the PIXA design language and the shared top bar, side navigation and footer in sync across all five pages.
- Every local link must resolve and every anchor must exist on its target page.
- Screenshots must come from the real running product. Do not mock up or edit interface text into an image.
- Validate at 1440px, 820px and 390px wide, with keyboard only and with reduced motion enabled.

## Deployment

Upload this folder as-is to any static host (GitHub Pages, Cloudflare Pages, Netlify, S3 + CloudFront). `.nojekyll` keeps GitHub Pages from running Jekyll. Canonical, Open Graph and sitemap entries assume `https://pixa.dakidarts.com`; update them if the hosting origin changes.

## License

PIXA is distributed in three editions: **Dakidarts** (direct purchase, LicenseHub licensed), **Codester** (marketplace licence) and **Demo** (read-only preview). The buyer's edition and licence terms are stated on the purchase receipt. Documentation © Dakidarts.
