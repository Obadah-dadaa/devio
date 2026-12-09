# Devio Solutions — Software Company Website

Static website for **Devio** (websites, mobile apps, business software, design and branding), in
English and Arabic. Plain HTML, CSS and JavaScript, no build step.

## Structure

```
index.html            → page content in English (hero, services, work, why, process, contact); the API address is the `api-base` meta tag
css/style.css         → all styles; colour and spacing tokens are at the top (one accent: --accent)
css/booking.css       → the booking dialog
js/boot.js            → sets language, direction and theme before paint
js/main.js            → interactions + the ARABIC text (the `ar` dictionary at the top)
js/work.js            → the work slider (rebuilt from the API when it answers)
js/booking.js         → the contact form and the booking calendar
.htaccess             → Hostinger: HTTPS, security headers, blocked paths
assets/icons/         → site icons (from brand/logo/devio-solutions and brand/png/devio-solutions)
assets/work/tahselly/ → screenshots, posters and launch film for the featured project
brand/                → the visual identity: logos, PNG exports, social, stationery, tokens, guidelines PDF
site.webmanifest      → icon manifest
CLAUDE.md, .claude/   → rules, permissions and design skills for Claude Code
```

## Brand

One accent, royal blue `#2A5CD6`, on deep navy `#070B18`; dark by default, with a light theme. The
logo is the Devio Solutions wordmark with the stylized D. Sora for Latin headings, Readex Pro
for body text and all Arabic, JetBrains Mono for small labels. The full rules are in
`brand/Devio-Brand-Guidelines.pdf`; the values are in `brand/tokens.css` and `brand/tokens.json`.

`brand/build-brand.mjs` still draws the previous "devio" identity (and writes `assets/icons/`); it is
not updated for Devio Solutions yet.

## Languages

Every text element in `index.html` carries a `data-i18n` key with the English text inside it. The
Arabic for the same key is in the `ar` object in `js/main.js`. Change a line in both places. The page
opens in the visitor's browser language, remembers their choice, and `?lang=ar` or `?lang=en` forces
one. Layout uses CSS logical properties, so Arabic mirrors without a second stylesheet.

## Change the work section

The three projects are written in `index.html` under `#work` (one `.wc-slide` each); they are the
default, and what search engines read. When `GET /projects` answers with a list, `js/work.js` rebuilds
the slides from it in the current language.

## Motion and interaction

Every effect says something: the D slides into the logo on load,
the hero headline rises word by word, the hero drawing builds a product in four stages (plan, design,
build, launch), signals travel along the page grid behind everything (a canvas, `#fx`), each service has a small drawing that redraws when picked, the footer shows live UAE
time, the statement under the hero lights up word by word as you read
down the page, the Tahselly frame tilts upright as it scrolls into view and then plays through the real
product screens (click a step, or let it play), the services list shows what you get for
each one, sections settle in as you reach them, the process lines draw in order, one indicator marks the
current section, a thin bar shows how far down the page you are, the header steps aside while you read
and returns when you scroll up, and a booking ends with a short success animation. All motion uses
`transform`/`opacity` and switches off under `prefers-reduced-motion`. Without JavaScript all content is
still visible (in English).

## Contact and booking

Details first: the form under Contact (name, email or mobile, what you need, message) leads to a
dialog with a calendar. Open days and times come from `GET /availability`; the booking is sent with
`POST /bookings` and only counts once the API answers 201. The API is the Laravel app in `ds-admin`
(`https://admin.deviosolutions.tech/api`); change the address in the `api-base` meta tag. If it cannot
be reached, the dialog shows the email address and WhatsApp number instead.

## Security headers

`.htaccess` (deployed into `public_html`) forces HTTPS, sets HSTS, a Content-Security-Policy,
nosniff, a referrer policy and `X-Frame-Options`, and blocks `/ds-admin/`, dotfiles, `*.md`, `*.mjs`
and `*.py`. The CSP only allows scripts from this site, so there are no inline scripts.

## Run locally

Open `index.html` in a browser, or serve the folder (`python -m http.server`).

## Roadmap

- Move the frontend to React
