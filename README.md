# avipresberg.com

Personal website of Avi Presberg, hosted on GitHub Pages. Plain HTML and CSS, no build step.

## Structure

```
/                    Home (index.html)
/about/              Background and career
/education/          Education
/field-notes/        Writing, essays, briefings
/contact-me/         Contact links
/_parked/            Features held back from the live site (not linked)
/404.html            Not found page
/assets/css/         Shared stylesheet
/assets/js/          Shared script (election countdown, nav, Field Notes filter)
/assets/img/         Favicon and images
CNAME                Custom domain for GitHub Pages
.nojekyll            Serve files as-is (skip Jekyll)
```

URLs match the old GoDaddy site, so existing links keep working.

## Editing

Each page is a standalone `index.html`; shared styles live in `assets/css/style.css` and shared behavior in `assets/js/site.js`. The masthead and footer repeat on every page, so a nav or footer change means editing every page.

Field Notes posts live at `field-notes/f/<slug>/index.html`, the same URLs the GoDaddy blog used. To add a post, copy an existing post folder, change the title, date, tag and body, then add a matching row to the top of the list in `field-notes/index.html` (and to the homepage list if it should appear there), plus `field-notes/feed.xml` and `sitemap.xml`. Post images go in `assets/img/field-notes/`.

## Parked features

The On My Desk strip and the Current Work ledger are off the live site until their workflow is settled. Their data, markup, styles and script are kept in `_parked/on-my-desk-and-current-work/`, with notes on how to bring them back. Nothing there is linked or loaded, though GitHub Pages will still serve the files to anyone who types the exact address, and `robots.txt` keeps search engines out of that folder.

## Election countdown

The countdown in `assets/js/site.js` calculates New York State dates on its own: the primary on the fourth Tuesday in June and the general election on the Tuesday after the first Monday in November (Election Law 8-100), polls 6 AM to 9 PM Eastern. If the Legislature moves the primary (for example a separate presidential primary), update `electionsFor()`. Village, school board, fire district and other local elections are intentionally not counted; the site tells visitors to look those up.

## Ideas parked for later

- Newsletter sign-up (needs a real mailing list first)
- Public email address (removed for now; contact runs through Calendly and LinkedIn)
- Guestbook or message board (needs a small backend and moderation)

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
