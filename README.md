# PIXA documentation

The buyer-facing documentation site for PIXA, published at
[pixa.dakidarts.com](https://pixa.dakidarts.com).

It is plain, dependency-free HTML, CSS and JavaScript - no build step, no
package manager, no framework. Every page opens directly from the filesystem
and works from any static host.

## Pages

| File | What it is |
| --- | --- |
| \`index.html\` | Overview, feature highlights, quick start and editions |
| \`features.html\` | Catalogue of the nine product areas |
| \`manual.html\` | Operator manual: installation, settings, every Space surface, storage, commerce, email, deployment, troubleshooting and FAQ |
| \`changelog.html\` | Release notes for the current version |
| \`404.html\` | Designed error page (noindex) |

Supporting files: \`assets/css/docs.css\`, \`assets/js/docs.js\`,
\`assets/screenshots/\` (real captures from the running product),
\`assets/favicon.svg\`, \`sitemap.xml\`, \`robots.txt\` and \`.nojekyll\`.

## Preview locally

Open \`index.html\` in a browser, or serve the folder:

\`\`\`bash
python3 -m http.server 8090 --directory documentations
\`\`\`

Then visit <http://127.0.0.1:8090/>. A server is only needed if your browser
restricts local file access; there is no runtime data to fetch.

## Editing

- Keep the PIXA design language: near-black surfaces, amber accent, Fraunces
  for display, Outfit for body, JetBrains Mono for labels.
- No dots as decoration, no pulsing animation, no underlined links, no native
  unstyled controls.
- Every page repeats the top bar, side navigation and footer. When you change
  one, change all five pages.
- Local links are relative and end at real files; anchors must exist on the
  target page.
- Screenshots must come from the real product. Do not mock one up or edit
  interface text into an image. If a surface cannot be captured, leave the
  image out.

## Deploying

Upload the folder as-is to any static host (GitHub Pages, Cloudflare Pages,
Netlify, S3 + CloudFront). \`.nojekyll\` keeps GitHub Pages from processing the
files with Jekyll. The canonical URLs assume the production origin
\`https://pixa.dakidarts.com\`; update the canonical, Open Graph and sitemap
entries if the docs move to another domain.

## Validation

Before publishing:

- Check every local \`href\` and \`src\` resolves, including \`#anchors\`.
- Open each page from \`file://\` and check the browser console is clean.
- Check the layout at 1440px, 820px and 390px wide, with keyboard only, and with
  \`prefers-reduced-motion: reduce\`.
- Keep 404.html out of the sitemap and marked \`noindex\`.
