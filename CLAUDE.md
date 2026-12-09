# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Devio website: rules for Claude

Static site: `index.html`, `css/style.css` + `css/booking.css`, `js/` (`boot.js`, `main.js`, `work.js`,
`booking.js`). No build step, no package.json, no tests or linter. `README.md` is the owner-facing overview (it still says "dark only"; the light theme
below is current).

## Commands

- Serve: `python -m http.server 8765` (the port `.claude/launch.json` uses), then open
  `http://localhost:8765/`. Add `?lang=ar` or `?lang=en` to force a language.
- `brand/build-brand.mjs --render` still draws the previous "devio" identity and would overwrite
  `assets/icons/`; the Devio Solutions logos and icons are in `brand/logo/devio-solutions/` and
  `brand/png/devio-solutions/`. Do not run it until it is updated.
- QA screenshots go in `.preview/`, named `<f|v>-<width>-<en|ar>-<section>.png`.

## How the page fits together

- Language: on load, `js/main.js` collects every `[data-i18n]` (innerHTML), `[data-i18n-label]`
  (aria-label) and `[data-i18n-alt]` (alt) element and remembers its English text; `applyLang()`
  swaps in `ar[key]` and sets `lang`/`dir`. Product screenshots switch by filename: `name-en.webp`
  in the HTML, `name.webp` is the Arabic one. Strings the script writes itself (title, meta
  description, switch labels, Tahselly captions) are in the `ui` object (`ui.en` / `ui.ar`); parts
  that render their own text re-render through `langListeners`. Choice saved as `devio-lang`.
- Theme: `applyTheme()` sets `html[data-theme]` and `meta[name=theme-color]`; the `#fx` canvas
  recolours through `themeListeners`.
- API: the one address is `<meta name="api-base">` in `index.html` (the Laravel app in `ds-admin`;
  `api()` in `main.js`). Everything on the page works without it.
- Work section: `js/work.js` is the slider. The three projects written in `index.html` are the default
  slides; if `GET /projects` returns a list, the slides are rebuilt from it (both languages).
- Contact is a details-first booking flow (`js/booking.js`): the `#ctForm` form (name, email or mobile,
  what you need, message) leads to the `#booking` dialog (calendar from `GET /availability`, then a
  review, then `POST /bookings`). `need` is always sent as the English value. A 201 is the only thing
  that counts as booked; this device then remembers the booking in `localStorage` (`devio-booking`)
  until the meeting time passes. If the API cannot be reached the dialog offers email and WhatsApp.
- Security: `.htaccess` (Hostinger) forces HTTPS, sets HSTS and a strict Content-Security-Policy, and
  blocks `/ds-admin/`, dotfiles, `*.md`, `*.mjs` and `*.py`. Because of `script-src 'self'` there are
  no inline scripts: the language/theme boot code is `js/boot.js`. Any new third-party host must be
  added to the CSP there.
- Without JavaScript all content still shows, in English.

## Rule set

- On the owner's machine, read `C:\Users\chrys\OneDrive\Desktop\Magics\AGENTS.md` first (parallel lanes,
  safety, Telegram status board in `.claude/STATUS.md`, which is git-excluded).
- Project skills live in `.claude/skills/` (copied from the Magics kit, all security-scan approved).
  For any UI change use `ui-craft` (plan, then critique and cut), `frontend-design`,
  `redesign-existing-projects` and `emil-design-eng`. Finish with `verify-and-stop`.

## Design rules for this site

- One accent colour: royal blue (`--accent` in `css/style.css`, `#2a5cd6`) on deep navy (`--bg`,
  `#070b18`). Dark is the default; a light theme (`html[data-theme="light"]` in `css/style.css`,
  background `#f5f7fc`, ink `#0b1228`) swaps the same tokens and is chosen with the header switch,
  saved in `localStorage` as `devio-theme`. Use tokens, never hard-coded colours, and check every
  change in both themes. Text on royal is white; royal as small text uses `--accent-ink`
  (`#7b9eee` on navy, `#2450c0` on light). The logo is the Devio Solutions wordmark with the
  stylized D (two speed slabs, a stem, a bowl) in royal; the D alone is the icon. Logos and icons are in
  `brand/logo/devio-solutions/` and `brand/png/devio-solutions/`. No gradients on text or
  buttons, no glows, blurred blobs, emoji icons, floating chips or typing effects.
- English and Arabic: English text is in `index.html` under `data-i18n` keys, Arabic is the `ar`
  dictionary in `js/main.js`; change both. Use CSS logical properties (`inline-start`, not `left`) so
  the page mirrors; check every change in both languages. Each page is in one language only: no
  Arabic text on the English page and no English on the Arabic one (only the email address, the logo
  and the language switch stay Latin: the switch shows the other language's code, `AR` or `EN`).
- Copy is for customers, not developers: talk about what they get (more enquiries, less paperwork),
  never the tech stack.
- Type: Sora for Latin headings, Readex Pro for body text and all Arabic, JetBrains Mono for small
  meta labels. Sentence case headings. No ALL CAPS
  labels. Paragraphs stay under about 65 characters wide.
- Numbers only for real sequences (the process steps).
- Motion must say something (the D slides into the logo; the hero headline rises word by word; the hero
  drawing builds a product through plan, design, build and launch; signals run along the page grid
  on the `#fx` canvas; the statement lights up as you read down; the Tahselly frame tilts upright on scroll and plays the
  real screens; indicators show where you are). `transform` and `opacity` only, never `transition: all`; pressed buttons scale to 0.97;
  everything respects `prefers-reduced-motion`.
- Every interactive element has hover, focus-visible and active states. Touch targets at least 44 px.
- Responsive is part of done: check 375, 768, 1024, 1280, 1440 and 1920 px. No horizontal page scroll.
- Forms: label above field, inline error next to the field, the submit button shows a busy state.
- Section order: Services, Work, Why Devio, How it works, Contact (nav and footer links follow it).
  No ticker, no footer "next step" block, no status pill.
- Icons: the project icon set lives in `assets/icons/` (source `favicon.svg`); never ship a default icon.
