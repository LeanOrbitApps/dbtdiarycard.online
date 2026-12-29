# dbtdiarycard.online

Marketing site for **DBT Diary Card: Skills Tracker** (Lean Orbit LLC), served by GitHub Pages at https://dbtdiarycard.online/.

- `index.html` is the free online DBT diary card: a self-contained page whose CSS and JS are inline, plus `site.css`.
- `printable-dbt-diary-card/` is the printable blank card page, with Letter and A4 PDFs. The PDFs and preview PNG are generated from `index.html`'s own print layout (Print blank card with default rows), so regenerate them if the default rows or print CSS change.
- `blog/` holds the guides. `blog/index.html` is the Guides hub (the header's Guides link). Each article lives at `blog/<slug>/index.html`, uses the `.article` styles from `site.css`, and has BlogPosting, BreadcrumbList and FAQPage schema. When you add one, add a card to `blog/index.html`, a sitemap entry, and links from related pages.
- `blog/dear-man-dbt/` also holds the DEAR MAN worksheet. `worksheet-source.html` (noindex) is the print source for `dear-man-worksheet-letter.pdf`, `dear-man-worksheet-a4.pdf` and `dear-man-worksheet.png`; regenerate them with headless Chromium (Playwright `page.pdf`, Letter and A4, backgrounds on) if the wording changes.
- `blog/dbt-skills-cards/` holds the printable skills deck. `cards-source.html` (noindex) is generated from the card data and printed to `dbt-skills-cards-letter.pdf` / `dbt-skills-cards-a4.pdf` (4 pages, 8 cards of 3.75 × 2.5 in per page) plus `dbt-skills-cards.png` (page 1 preview) and `dbt-skills-cards-og.png` (1200×630). The card text also appears in the article; keep both in step if you change a card.
- `blog/daily-dbt-diary-card/` holds the one-page daily diary card. `daily-source.html` (noindex) is generated and printed to `daily-dbt-diary-card-letter.pdf` / `-a4.pdf`, with `daily-dbt-diary-card.png` (preview) and `daily-dbt-diary-card-og.png` (1200×630). Its rows and scales match the online card's defaults; keep them in step.
- `blog/tipp-skill-dbt/` holds the TIPP handout and worksheet. `tipp-source.html` (noindex) is printed to `tipp-skill-letter.pdf` / `tipp-skill-a4.pdf` (2 pages: handout with wallet card, then worksheet), with `tipp-skill.png` (page 1 preview) and `tipp-skill-og.png` (1200×630). Keep its steps and cautions in step with the article.
- `blog/wise-mind-dbt/` holds the wise mind handout and worksheet. `wise-mind-source.html` (noindex) is printed to `wise-mind-worksheet-letter.pdf` / `-a4.pdf` (2 pages), and also produces `wise-mind-handout.png` (page 1), `wise-mind-worksheet.png` (page 2), `wise-mind-diagram.png` (the diagram alone) and `wise-mind-og.png` (1200×630). Keep its seven practices in step with the article.
- `blog/dbt-cheat-sheet/` holds the graphic cheat sheet. `cheat-sheet-source.html` (noindex) is printed to `dbt-cheat-sheet-letter.pdf` / `-a4.pdf` (3 pages), and each page is also a PNG: `dbt-cheat-sheet.png`, `which-dbt-skill.png` and `dbt-acronyms.png`, plus `dbt-cheat-sheet-og.png` (1200×630). Its 30 skills match the online card and the skills cards; keep the sheets and the article in step. Icons are Lucide (ISC license, notice in the source file).
- `tools/` holds the micro-tools. `tools/index.html` is the page behind "Tools" in the menu; add a card there for each new tool. `tools.css` is shared. `card-log.js` ticks a skill on today's diary card in localStorage; its skill ids depend on the order of `SKILLS` in `index.html`, so don't reorder that list. `breathing.js` fills any `<div data-breathing>` and also runs inside the TIPP guide.
- `tools/which-dbt-skill/finder.js` holds the feeling-to-skill matches. Levels 0–3 match the cheat sheet; levels 4–5 are body-first or buy-time skills. The table on the page repeats them, so change both together.
- `blog/dbt-chain-analysis/` holds the chain analysis worksheet. `chain-source.html` (noindex) is printed to `chain-analysis-worksheet-letter.pdf` / `-a4.pdf` (2 pages) and also produces `chain-analysis-worksheet.png` (page 1), `chain-analysis-example.png` (the `#example` block) and `chain-analysis-og.png` (the `#og` block, 1200×630). Keep the example chart in step with the example table in the article.
- `blog/opposite-action-dbt/` holds the opposite action chart and worksheet. `opposite-action-source.html` (noindex) is printed to `opposite-action-worksheet-letter.pdf` / `-a4.pdf` (2 pages) and also produces `opposite-action-chart.png` (page 1), `opposite-action-worksheet.png` (page 2) and `opposite-action-og.png` (the `#og` block, 1200×630). Table rows have ids (`#anger`, `#fear` and so on) that the check the facts tool links to.
- `blog/check-the-facts-dbt/` holds the check the facts guide, fill-in tool (`facts.js`, styled by `tools/tools.css`) and worksheet. `check-the-facts-source.html` works the same way: `check-the-facts-worksheet-letter.pdf` / `-a4.pdf`, `check-the-facts-worksheet.png` (page 1), `check-the-facts-guide.png` (page 2) and `check-the-facts-og.png`. The "fits the facts when" wording appears in both guides, both print sources and `facts.js`; change them together.
- `blog/dbt-diary-card-apps/` compares the first ten US App Store results for "dbt diary card". The order, ratings, prices and dates are a snapshot from December 24, 2026; update them together (page, ItemList schema and `dbt-diary-card-apps-og.png`), and keep the note that Lean Orbit makes one of the apps.
- `for-therapists/` lists every PDF with permission to photocopy, plus text for clinicians to copy. When you add or rename a PDF, update its table and schema. Its `.webp` thumbnails are 440px copies of the PDF previews.
- `app-weekly-chart.webp` (home page app box) is cropped from the app screenshot `skills-by-module-800.webp` on leanorbit.app. Replace it if the app’s weekly summary changes.
- `site.css` is a copy of `leanorbit.app/dbtdailydiary/site.css`, the shared look of the DBT pages.
- `app-store-badge.svg` (black) and `app-store-badge-white.svg` (white, for dark-green sections) are Apple's official US "Download on the App Store" badges. Use them unmodified for every App Store link, at least 40px tall.
- `robots.txt` explicitly allows search engines and AI search crawlers (OpenAI's OAI-SearchBot, ChatGPT-User and GPTBot; Claude and Perplexity search bots). To stop AI training while staying in ChatGPT search, change `GPTBot` to `Disallow: /` and leave `OAI-SearchBot` allowed.
- `llms.txt` is a plain-text map of the site for AI assistants. Add each new tool or guide to it.
- `318eccfbffcda28952822fe94b1dff3e.txt` is the IndexNow key file (it proves ownership to Bing and other IndexNow engines). Don't delete it. After publishing a page, notify IndexNow with `https://api.indexnow.org/indexnow?url=<page URL>&key=318eccfbffcda28952822fe94b1dff3e`.
- `CNAME` tells GitHub Pages which domain to serve. Don't delete it.

## Adding a page

1. Create `some-page.html`, or `some-topic/index.html` for a clean URL. Copy the `<head>`, header and footer from `index.html`, link `site.css` (or `/site.css` from a subfolder), and set the page's own `<title>`, meta description, canonical and `og:url`.
2. Add the URL to `sitemap.xml`.
3. Link to it from at least one existing page. Pages nothing links to are slow to get indexed.

App Store links (`href`s) use the App Store Connect campaign link, so installs from this site show up under Analytics → Acquisition → Campaigns as `dbtdiarycard-online`:
`https://apps.apple.com/app/apple-store/id6759234731?pt=126880952&ct=dbtdiarycard-online&mt=8` (write `&amp;` for `&` inside HTML attributes).
Three placements use their own `ct`, so their installs show separately: `dbt-therapists` (the therapists page), `dbt-tools` (the pages under `tools/`) and `dbt-ios-prompt` (the home page prompt for iPhone and iPad visitors with 3 or more days filled in). App Store Connect shows a campaign only after 5 first-time downloads.
Leave the plain `https://apps.apple.com/app/id6759234731` in JSON-LD (`installUrl`, `downloadUrl`, `sameAs`) and in `llms.txt`. Those identify the app, and a tagged link copied by an AI assistant would misattribute its traffic to this campaign.

`iphone/index.html` is the short link https://dbtdiarycard.online/iphone for TikTok captions and the bio. It redirects to the same App Store link with `ct=tiktok`, and shows a badge if the redirect is blocked. The destination appears three times in that file (script, noscript refresh, badge); change all three together. It is noindex, so keep it out of `sitemap.xml`.

## Visitors' data

The diary card stores entries in the browser's localStorage under the key `lo-dbt-diary-card-v1`. `lo-dbt-ios-prompt-hidden` remembers that someone closed the app prompt. That storage belongs to this domain. If the domain ever changes, visitors would lose their saved entries, so don't change it lightly.
