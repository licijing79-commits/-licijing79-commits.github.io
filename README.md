# Lyucheng Li — personal portfolio

A static, dependency-free personal homepage for GitHub Pages.

## Content

- Academic logistics-platform project and graduation research.
- Interactive synthetic order-review example with two verified versions.
- Services, language information, and a project-inquiry email draft.
- No school names, invented testimonials, backend, payment processing, or analytics.

## Publish on GitHub Pages for free

Account: `licijing79-commits`

1. Create a **public** repository named `licijing79-commits.github.io`, or use an existing repository after reviewing its contents.
2. Upload the contents of this project to the repository root. Keep `index.html`, `styles.css`, `script.js`, `data.js`, and the `assets` folder together. Include `.nojekyll` if uploading with Git.
3. Open **Settings → Pages**. Choose **Deploy from a branch**, select **main**, choose **/(root)**, and save.
4. Wait for the Pages deployment to complete. Use the actual **Visit site** link GitHub shows.

The intended URL for that user-site repository is `https://licijing79-commits.github.io/`. This document does not establish that it is already published.

Official instructions:
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

All asset references are relative, so the page also works when hosted under a repository subpath.

## Edit

- `index.html`: profile, projects, services, email, and links.
- `styles.css`: responsive layout and colors.
- `script.js`: mobile navigation, sample-version controls, and email-brief preparation.
- `data.js`: final synthetic order detail from the accepted demonstration workbook.
- `assets/order-review-demo.xlsx`: the synthetic example workbook offered for download.

The contact form opens an email draft addressed to `licijing79@gmail.com`. The visitor reviews and sends it in their own email application. It does not submit data to a server. "Copy brief" uses the browser clipboard when permitted.

## Demonstration scope

The order data and simulated client are fictional. Before clarification: 17 paid orders, 62 units, USD 400.00. After confirmation of A1007 quantity 4 and A1013 unit price USD 11.00: 19 paid orders, 67 units, USD 435.00. All 21 unique orders remain, including two cancellations.

## Local preview

Serve this directory using a static HTTP server, or open `index.html`. Clipboard access may be unavailable when opened directly from a local file. The `.openai` and `dist` paths are ignored local preview support files, not required for GitHub Pages.
