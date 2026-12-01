# Parked: On My Desk and Current Work

These two homepage sections were taken off the live site on December 1, 2026 until the approval workflow and content rules are settled. Nothing in this folder is linked from any page or loaded by the site.

## What is here

| File | What it was |
|---|---|
| `on-my-desk.json` | Data for the one-line On My Desk strip (was `data/on-my-desk.json`) |
| `current-work.json` | Data for the Current Work ledger (was `data/current-work.json`) |
| `markup-on-my-desk.html` | The strip's markup, which sat in `index.html` right after the hero section |
| `markup-current-work.html` | The ledger's markup, which sat in `index.html` between the elections section and Get Involved |
| `styles.css` | The `.desk-*` and `.ledger*` rules from `assets/css/style.css` |
| `render.js` | The `esc()` and `approved()` helpers and the rendering code from `assets/js/site.js` |

The full working version is also in git history at commit `3a91fd6`.

## Bringing them back

1. Move the two JSON files back to `data/`.
2. Paste each markup snippet back into `index.html` where noted above.
3. Paste `styles.css` back into `assets/css/style.css`.
4. Paste `render.js` back into `assets/js/site.js`: the two helpers near the top of the main function, the rendering block before the Field Notes filter. It relies on `observeReveal()`, which is still in `site.js`.
5. Update the "Approval-gated sections" part of the main README.

## Rules as drafted (not final)

- Only items with `"status": "approved"` render. Pending or retired items stay in the file and never show. If nothing is approved, the section stays hidden.
- On My Desk is one line. Current Work entries are a label, a title and one or two sentences.
- Keep entries short, first person, and free of em or en dashes.
- The approval workflow (who proposes, how Avi approves) is still to be decided.
