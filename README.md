# Faiz · DevOps Consultant: talking-video portfolio

A one-page portfolio built with Next.js 15, React 19, TypeScript, Tailwind CSS 4 and Lenis.
Every piece of text comes from `public/Faizullah_Shaik_Resume.pdf` and lives in `src/lib/data.ts`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

Node 18.18 or newer is needed. If your system Node is older, the project installs Node 22 locally
(`node` devDependency), and `npm run …` uses it automatically.

## Deploy (Cloudflare, free)

Live at https://faiz-portfolio.faizullah-shaik-portfolio.workers.dev. It's a static site served from Cloudflare Workers static assets. A tiny Worker (`worker/index.js`, config in `wrangler.jsonc`) handles only `/hero/*` to answer HTTP Range requests with 206, which iPhone Safari needs to play video.

```bash
npx wrangler login     # once
npm run deploy:cf      # static export to out/, then upload
```

`npm run export` builds the same site without the PDF résumé, for hosts that refuse PDFs (Claude artifacts).

When you deploy elsewhere, set `NEXT_PUBLIC_SITE_URL` (for example `https://faiz.dev`) so social previews use the right address.

## Sections

| # | Section | What it does |
|---|---------|--------------|
| — | Hero | The 3D character walks in once, waves, then the talking part loops, blended into the page. On phones it starts muted and the voice turns on with the first tap; on desktop it plays with sound when the browser allows. Pauses when you scroll away. Play/pause sound button. |
| 01 | About | Résumé summary, buttons, and a swinging lanyard ID card that flips (hover, tap, Enter/Space). Quick facts on the right. |
| 02 | Skills | "Periodic table" of every skill on the résumé, family filters, inspector with the real logo. |
| 03 | Work | Accordion of the CIBC projects as case studies (challenge, approach, result, headline numbers) with illustrative (not real) mini UIs. |
| 04 | Lab | Personal AI/ML and automation projects (`LAB` in `data.ts`), plus "Learning now". |
| 05 | Certifications | Ink-flood list (AZ-204). |
| 06 | Experience | Scroll-drawn timeline: education then roles, ending with "Next: Your team?". |
| 07 | Achievements | Pinned horizontal gallery with count-up numbers taken from the résumé. |
| 08 | Contact | Hopping headline, copyable email, LinkedIn, résumé, spinning "say hello" badge. Footer shows the CI run, commit and Lighthouse scores from `build.json`. |

## Extras

- **Terminal mode**: the `>_` button (or the `` ` `` key, or Ctrl/Cmd+K) opens a kubectl-flavoured shell over the résumé (`help`, `kubectl get pods -n career`, `helm list`, `git log`, `sudo hire faiz`…). Code: `src/components/Terminal.tsx`.
- **Machine-readable profile**, all generated from `src/lib/data.ts` at build time: `/resume.json` (JSON Resume), `/llms.txt` (for AI assistants), `/robots.txt`, `/sitemap.xml`, plus Person/ProfilePage JSON-LD in the page head.
- The canonical address defaults to `https://faizullah-shaik.github.io`; set `NEXT_PUBLIC_SITE_URL` to change it (for example after adding a custom domain).

- **Ask my résumé**: an AI chat backed by the Worker in `chat/` (Claude, grounded on `/llms.txt`). Hidden unless the site is built with `NEXT_PUBLIC_CHAT_URL`; setup in `chat/README.md`.
- **CI** (`.github/workflows/ci.yml`): typecheck, static export, Lighthouse budgets (`scripts/build-stamp.mjs --assert`) and a Worker bundle check on every PR.

## Colours

Linen and olive. All colours are tokens at the top of `src/app/globals.css`: `--paper` (page), `--card`, `--ink` (text),
`--olive` (highlights), `--fill`/`--on-fill` (buttons and active states). The Contact section flips to deep olive by re-scoping
the same tokens in `.contact`. Keep the page light: the hero video's white background only disappears on a light page,
and clothing lighter than the page takes on the page colour.

## Editing content

Change `src/lib/data.ts` only. For example, to add a GitHub link set `PROFILE.github` (and `github` on a project);
buttons appear automatically. Phone is hidden (`PROFILE.phone = null`).

## Rebuilding the hero video

```bash
pip install numpy          # once
python3 scripts/build-hero-assets.py ../intro-walk.mp4 ../Linkedin.jpg
```

Needs `ffmpeg` (`brew install ffmpeg`). The clip should show the character walking in on a plain white background with a static camera, then talking.
The script tracks the character, crops around the walk, and whitens the background. It finds where the voice starts and uses that as the loop point
(written to `src/lib/hero-timing.json`). The last 0.4 s cross-fades into that frame, so the walk-in plays once and the talking part loops without a jump.
It writes `public/hero/hero.mp4`, `hero.webm`, `hero-poster.jpg`, plus `public/portrait-bust.jpg` and `public/og.jpg`.

## Credits and licences

- Brand logos in `public/logos/`: [devicon](https://devicon.dev) (MIT, see `LICENSE-devicon.txt`) and
  [simple-icons](https://simpleicons.org) (CC0, see `LICENSE-simple-icons.md` and `DISCLAIMER-simple-icons.md`).
  Logos are trademarks of their owners and are used only to name the technologies.
- Fonts (self-hosted, SIL Open Font License): Inter Tight, Instrument Serif, JetBrains Mono, via Fontsource.
- Hero character generated with Google Flow (Veo) from the owner's own photo.
