# DexterisAI website

Static site. No build step, no dependencies. Open `index.html`, or drop the folder on
any static host (Netlify, Vercel, Cloudflare Pages, S3, GitHub Pages).

```
index.html                 all page content
favicon.svg
assets/styles.css          design system + layout
assets/app.js              mobile menu, header state, contact form
assets/logo.svg            the mark, standalone
assets/dexteris-mark.png   original logo artwork
assets/brand/              logo lockups (mark + wordmark), side and stacked, for light and dark
assets/g1-teleop-mirror.jpg  our G1 teleoperation photo, used only as the og:image
```

## Deployment

Served by GitHub Pages from `main`, at the apex domain in `CNAME` (dexterisai.com). `.nojekyll`
disables Jekyll processing. Push to `main` to publish.

Pages caches assets for 10 minutes, so `index.html` loads `styles.css` and `app.js` with a
`?v=` query. After editing either file, bump its value (the first 8 characters of
`md5 -q assets/app.js` is what's used now) or returning visitors keep the old copy.

## Design

Built from the DexterisAI brand kit in Notion (colors, type, gradients, voice). Dark ink
(`#0A1220`) and warm paper (`#F3F1EA`) sections, with signal orange (`#E8703A`) for buttons,
rules and the logo. Gradients (Beam, Light, Ember, Harbor) mark the hero, pilot, price
card and case study. No cyan, no green, no drop-shadow cards.

Headings are **Space Grotesk** (300, with one bold phrase at 700). Body and labels are
**Inter**. The header and footer wordmark stays **Archivo** wide extra-bold, matching the logo
PNGs in `assets/brand/`.

No photos on the page. The one image file left, `g1-teleop-mirror.jpg`, is the share image.

The signature detail is the stacked rule: a 3px double ink rule, then a 1px rule above each
item. It's used in the pilot timeline, "What you get" and the principles.

Page order: header, hero with the animated logo trail and the platforms strip, Work with us
(Discovery, Pilot, Build), Services (scroll-driven), the two-week pilot, the G1 case study, How we work, contact, footer.

Motion: on load the hero circle draws and fills in the middle of the screen, slides into
its place in the logo trail, the trail draws in and the text fades up (about 3.5 seconds, once), and the services sequence
runs on CSS scroll-driven animations. Both show the finished state under reduced motion, and
browsers without scroll timelines show the services sequence finished.

## The contact form

Submissions POST to [Web3Forms](https://web3forms.com) from the browser and are delivered
to the inbox the access key was issued to. The key is public by design and lives in
`FORM_KEY` at the top of the form block in `assets/app.js`. A hidden `botcheck` checkbox
is the spam honeypot. If `FORM_KEY` is empty the form falls back to opening the visitor's
mail client addressed to `MAIL_TO`.

## Accessibility

Skip link, visible focus rings (2px soft orange), `aria-expanded` on the mobile menu, which
also closes on Escape, and reduced motion respected for smooth scrolling and both animations.
