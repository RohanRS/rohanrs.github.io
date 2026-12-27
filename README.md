# Quality Alphonso Mangoes

Static website for **Quality Alphonso Mangoes** — naturally ripened Ratnagiri and Devgad Alphonso mangoes delivered across India via WhatsApp (`+91 94224 32707`).

## Project Structure

- `index.html` — Main landing page with organic Ratnagiri mango hero carousel, compact 6-pillar trust tiles with info popovers, **A Legacy Behind Every Mango** heritage band linking to `blog.html`, **The Golden Collection** (*Ratnagiri Alphonso*, *Devgad Alphonso*, *Payari*), 5-stage **Our Journey – From Our Farms into Your Arms** strip, full-bleed delivery band, connected ordering timeline, 6-item FAQ accordion (including hay-box ripening & care), and unified contact section with verified Ratnagiri address, phones, email, form, and map.
- `gallery.html` — Dedicated farm-to-box photo gallery featuring 42 curated images across 5 filterable stages (*Flowering*, *Orchard & Farm*, *Sorting & Processing*, *Ripening & Mangoes*, *Packaging & Boxes*) with an accessible fullscreen lightbox (keyboard + click + touch-swipe navigation and `?filter=` deep links).
- `blog.html` — Dedicated **Our Story** page featuring **Meet Sachin Arun Lanjekar** inside a smooth shareable article reader modal (`blog.html#meet-our-farmer`). Closing a story opened from the home page returns straight back to the home page.
- `robots.txt`, `sitemap.xml`, & `llms.txt` — Search crawler rules, Google Image Sitemap, and AI-readable farm summary for `https://qualityalphonsomangoes.com/`.
- `DOMAIN_SETUP.md` — GoDaddy + GitHub Pages custom domain setup guide.
- `assets/css/style.css` — Custom styling, cross-document view transitions, Ken Burns hero animation, scroll progress bar, warm cream/gold palette, responsive adjustments, accessible contrast, and reduced-motion support.
- `assets/js/main.js` — Smooth page transitions, scroll progress & sticky navbar chrome, active section tracking, seasonal banner text, dynamic copyright year, WhatsApp click tracking (GA4), validated contact form with URL-encoded WhatsApp messages, staggered scroll-reveal animations (`IntersectionObserver`), mobile navbar auto-collapse, smooth gallery filtering, and lightbox controls.
- `assets/images/web/` — EXIF-corrected, web-optimized JPEG images used across `index.html` and `gallery.html`. Original source folders in `assets/images/` are preserved untouched.

## Local Preview

```bash
python -m http.server 8765
```

Then open `http://localhost:8765` (and `http://localhost:8765/gallery.html`).

## Notes

- **Domain:** Verify whether the live site uses `qualityalphonsomangoes.com` (requires a `CNAME` file on GitHub Pages) or `rohanrs.github.io`, and update canonical / Open Graph / Schema.org URLs if needed.
- **Originals:** The original raw folders inside `assets/images/` (`00 Payari`, `01 farm`, etc.) are kept untouched for backup. You can remove them from the repo later if you want to shrink deployment size.
