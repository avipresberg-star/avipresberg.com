# avipresberg.com

Personal website of Avi Presberg, hosted on GitHub Pages. Plain HTML and CSS, no build step.

## Structure

```
/                    Home (index.html)
/about/              Background and career
/education/          Education
/field-notes/        Writing, essays, briefings
/contact-me/         Contact links
/404.html            Not found page
/assets/css/         Shared stylesheet
/assets/img/         Favicon and images
CNAME                Custom domain for GitHub Pages
.nojekyll            Serve files as-is (skip Jekyll)
```

URLs match the old GoDaddy site, so existing links keep working.

## Editing

Each page is a standalone `index.html`. The header and footer are repeated in every page, so a nav change means editing all five pages plus `404.html`.

Field Notes posts live at `field-notes/f/<slug>/index.html`, the same URLs the GoDaddy blog used. To add a post, copy an existing post folder, change the title, date, tag and body, then add a matching card to the top of the list in `field-notes/index.html`, and add the post to `field-notes/feed.xml` and `sitemap.xml`. Post images go in `assets/img/field-notes/`.

Preview locally:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Deploying

1. Push to the `main` branch.
2. In the repo, go to **Settings > Pages**, set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Under **Custom domain**, confirm `avipresberg.com` (the `CNAME` file sets this).
4. Once DNS resolves, check **Enforce HTTPS**.

## DNS cutover (at GoDaddy)

Keep the domain registered at GoDaddy, just point it at GitHub. In GoDaddy DNS for avipresberg.com:

| Type  | Name | Value                   |
|-------|------|-------------------------|
| A     | @    | 185.199.108.153         |
| A     | @    | 185.199.109.153         |
| A     | @    | 185.199.110.153         |
| A     | @    | 185.199.111.153         |
| CNAME | www  | `<github-username>`.github.io |

Delete any existing `@` A records or GoDaddy "Website Builder" forwarding first. Optional IPv6 AAAA records: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

Recommended: verify the domain under your GitHub account (**Settings > Pages > Verified domains**) to prevent takeover.

Cancel the GoDaddy Website Builder plan only after the new site is live on HTTPS.
