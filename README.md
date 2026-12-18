# Digiflock Media — website

MERN project: `client/` (React + Vite + Tailwind, JavaScript) and `server/` (Node + Express + MongoDB).

## Run

```bash
# terminal 1 — API (http://localhost:5000)
cd server && npm install && npm run dev

# terminal 2 — site (http://localhost:5173, proxies /api to the server)
cd client && npm install && npm run dev
```
Production build: `cd client && npm run build` (output in `client/dist`, preview with `npm run preview`).

Copy each `.env.example` to `.env`. **MongoDB is optional**: with no database the site renders normally and
contact submissions are appended to `server/data/contacts.jsonl`; with `MONGODB_URI` set they go to the `contacts` collection.
`GET /api/health` reports which is active.

## Troubleshooting (Windows / locked-down machines)
The client toolchain is deliberately **pure JavaScript + WebAssembly** (Vite 7 with `@rollup/wasm-node` and `esbuild-wasm`
via `overrides` in `client/package.json`, and `omit=optional` in `client/.npmrc`). It contains no native `.node` binaries, so
Windows Application Control / Smart App Control policies that block unsigned native modules should not interfere.
If you ever see "Cannot find native binding" or "Application Control policy has blocked this file", delete `client/node_modules`
and `client/package-lock.json`, then run `npm install` again so the overrides apply. Builds are a little slower than native ones (~10s).

## Placeholders to replace
Contact email/phone are placeholders (`VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE` in `client/.env`).
There are no clients, testimonials, statistics or case studies on the site. The "Concept lab" is a labelled, fictional demo.

## Creative direction — "The ledger turns live"
Indian businesses run on Excel, WhatsApp, sticky notes and diary pages. The site *is* that paper world being organised:
scroll physically moves the scraps into a connected module grid while the page flips from bone to ink.
Palette: bone `#E8E1CF`, ink `#0B0C0A`, vermilion `#FF4B14`, ledger green `#12261D`.
Type: Bricolage Grotesque (variable weight+width), Instrument Serif italic, JetBrains Mono.

| # | Section | Technique |
|---|---------|-----------|
| 1 | Hero → problem → transformation | GSAP pinned scrub timeline; pointer parallax by depth; iris wipe from one tile |
| 2 | Statement | Scroll-scrubbed word reveal with inline UI "capsules" |
| 3 | Services | Hover/click index with live software previews (CSS/SVG) |
| 4 | Eight industries | Pinned horizontal scroll, container-animation parallax, bespoke SVG posters, links to `/industries/:slug` |
| 5 | Anatomy | CSS 3D exploded stack; scroll explodes + steps layers; drag to rotate; hover inspects |
| 6 | Process | Sticky stacking bands that sink/darken as the next arrives |
| 7 | Concept lab + Contact | Working demo (Motion layout animations); working form → `POST /api/contact` |

Text motion: masked line reveals (headlines), scrubbed words (statement), CSS character roll (links/buttons), scramble (labels/menu), typewriter (code/log).
Also: Lenis smooth scroll, custom context cursor, magnetic buttons, full-screen menu, route wipe, variable-font cursor-reactive footer wordmark.

## Decisions worth knowing
- **No Three.js.** The only 3D that communicates something (the exploded system) is done in CSS 3D; a WebGL engine wasn't justified. No WebGL means no WebGL fallback is needed.
- **No scroll-scrubbed video.** No licensed video asset was available. The same principle (scroll position drives a cinematic sequence) is applied to the hero's DOM choreography.
- The supplied component files (Stone House hero, Vector Wordmark) were **not attached**, so nothing was adapted from them.
- Mobile: hero re-grids to 3×4; industries become a swipe carousel; anatomy/process re-stack. Touch uses native scroll feel.
- Reduced motion: no loader, no smooth scroll, no pinning/scrubbing; hero shows the assembled composition statically.

## Dependencies
client: react, react-dom, react-router-dom, gsap, motion, lenis, @fontsource packages (3); dev: vite@7, @vitejs/plugin-react, tailwindcss@3, postcss, autoprefixer; overrides: @rollup/wasm-node, esbuild-wasm.
server: express, mongoose, cors, helmet, express-rate-limit, dotenv.

## Files
See the tree in `client/src` (`sections/`, `components/`, `lib/`, `data/`, `pages/`) and `server/src` (`routes/`, `models/`, `db.js`, `index.js`).
