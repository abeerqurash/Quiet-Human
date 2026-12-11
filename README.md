# Quiet Human — Site A (v1)

A complete blogging website covering psychology, faith and meaning, nature,
human life, and wellbeing. Static HTML frontend generated from a single data
source, with a small PHP backend for the subscribe and contact forms.
Working brand is "Quiet Human" until the final domain is chosen.

## Upload to Hostinger

1. In hPanel, open File Manager and go to `public_html` for the domain.
2. Upload `quiet-human-site-a-v1.zip` into `public_html` and extract it there.
3. Confirm the loose root files are visible directly in `public_html`, beside
   the folders: `index.html`, `quiet-human1.css`, `quiet-human1.js`,
   `.htaccess`, `sitemap.xml`, `robots.txt`, `search-index.json`.
   If extraction puts everything inside a subfolder, move the contents up.
4. Make sure `data/` is writable by PHP (755 or 775) so form submissions can
   be stored. The folder is blocked from web access by its own `.htaccess`.
5. Hard-refresh the site once (Ctrl+Shift+R) after uploading.

## Before launch — placeholders to replace

- **Domain:** canonical URLs, Open Graph URLs, `sitemap.xml`, and `robots.txt`
  currently use `https://example.com`. Set the real domain in
  `_build/data.py` (`SITE["domain"]`) and rerun the build (below), then
  re-upload the changed files.
- **Brand name:** also in `_build/data.py` (`brand`, `brand_sans`,
  `brand_serif`). One place, then rebuild.
- **Notification email:** `api/config.php` — set `notify_email` and a
  `from_email` on your own domain. Until then, submissions are still stored
  in `data/subscribers.json` and `data/messages.json`, just not emailed.
- **Social links:** `SITE["social"]` in `_build/data.py` (currently `#`).
- **Contact email** shown in copy: `SITE["email"]` in `_build/data.py`.

## Adding an article

1. Add a new dict to one of `_build/content_a.py`, `content_b.py`, or
   `content_c.py` (copy an existing article's structure: slug, category,
   title, excerpt, meta_description, date, read_mins, image, image_caption,
   featured, body HTML, faqs). Internal links inside the body use the form
   `{{LINK:article-slug|anchor text}}`.
2. Run `python3 _build/build.py` from the site folder.
3. Upload the changed/new files. The build regenerates every page, the
   sitemap, and the search index, so uploading the whole folder is safest.

## Backend notes

- `api/subscribe.php` and `api/contact.php` validate input, include a
  honeypot field and a simple per-session rate limit, store records as JSON
  in `data/` with file locking, and optionally email a notification.
- Forms submit with `fetch` and show inline success/error messages. On a
  local static preview (no PHP), the form shows a graceful error instead.
- `.htaccess` provides clean URLs, security headers (CSP allows Google
  Fonts), gzip, and long caching. CSS/JS filenames are versioned
  (`quiet-human1.css` / `quiet-human1.js`): rename them on every release to
  cache-bust, and update the two references in `_build/build.py`.

## Monetization placeholders

Article pages contain clearly commented, invisible ad slots
(`data-ad="in-article"` and `data-ad="sidebar"`). Paste your ad network code
inside those divs once approved; if the network loads external scripts, add
its domains to the CSP in `.htaccess`. The Affiliate Disclosure page is
already published and linked in the footer.

## Design notes

- Layout, spacing, and interactions follow the reference analysis provided:
  announcement rotator, non-sticky header, giant mixed sans/serif wordmark,
  overlapping hero card, category strip, card grids with hover zoom and
  chevron reveal, newsletter photo panel, giant subscribe marquee, category
  rows, photo strip, and giant footer wordmark. All copy and images are
  original to this site.
- Fonts: the reference typefaces are commercial, so the closest free
  substitutes are used — Inter (grotesque sans) and Playfair Display
  (high-contrast serif) via Google Fonts with `display=swap`.
- One intentional production adaptation: the footer's fourth column is
  "Resources" (Privacy Policy, Terms, Affiliate Disclosure) instead of a
  template-links column.
- Faith content is written broadly (meaning, gratitude, prayer and
  meditation across traditions) because the final faith angle has not been
  chosen yet. Psychology and wellbeing content is educational only, with no
  diagnosis or treatment claims.
