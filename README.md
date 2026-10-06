# Dexteris AI — website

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
assets/photos/             hero and service photos (stock placeholders, see below)
assets/g1-teleop-mirror.jpg  our G1 teleoperation photo, used as the OG share image
```

## Deployment

Served by GitHub Pages from `main`, at the apex domain in `CNAME` (dexterisai.com). `.nojekyll`
disables Jekyll processing. Push to `main` to publish.

Pages caches assets for 10 minutes, so `index.html` loads `styles.css` and `app.js` with a
`?v=` query. After editing either file, bump its value (the first 8 characters of
`md5 -q assets/app.js` is what's used now) or returning visitors keep the old copy.

## Design

Corporate clean, modelled on Boston Dynamics: white pages, large bold headlines in near-black,
grey body copy, square-cornered photography in alternating left/right rows, and one deep navy
band (the logo's navy) for the case study. Orange (`#e8703a`, from the logo) is the action
colour: pill buttons and the tinted circle behind "Discuss…" links. No soft shadows.

Type is **Montserrat** (a free stand-in for Boston Dynamics' Gotham). The wordmark in the
header and footer stays **Archivo** wide extra-bold, matching the logo PNGs in `assets/brand/`.

Page order: header with a Contact pill, full-bleed photo hero, platforms strip, services as four
alternating photo rows, case study on the navy band, about and leadership, contact form, footer.

The case study is text only. The hero and service photos in `assets/photos/` are stock
placeholders until we have our own; replace a file in place, keeping its name, to swap one. All
are under the free
[Pexels license](https://www.pexels.com/license/) (no attribution required, credited here anyway):

| File | Photo | Photographer |
|---|---|---|
| `hero-assembly-line.jpg` | [pexels.com/photo/19233057](https://www.pexels.com/photo/19233057/) | Hyundai Motor Group |
| `service-applied-ai.jpg` | [pexels.com/photo/36522028](https://www.pexels.com/photo/36522028/) | Peter Xie |
| `service-vision.jpg` | [pexels.com/photo/32778341](https://www.pexels.com/photo/32778341/) | Youn Seung Jin |
| `service-robotics.jpg` | [pexels.com/photo/19319639](https://www.pexels.com/photo/19319639/) | Hyundai Motor Group |
| `service-industrial.jpg` | [pexels.com/photo/11951215](https://www.pexels.com/photo/11951215/) | Alex |

## The contact form

Submissions POST to [Web3Forms](https://web3forms.com) from the browser and are delivered
to the inbox the access key was issued to. The key is public by design and lives in
`FORM_KEY` at the top of the form block in `assets/app.js`. A hidden `botcheck` checkbox
is the spam honeypot. If `FORM_KEY` is empty the form falls back to opening the visitor's
mail client addressed to `MAIL_TO`.

## Accessibility

Skip link, visible focus rings, `aria-expanded` on the mobile menu, reduced motion
respected for smooth scrolling.
