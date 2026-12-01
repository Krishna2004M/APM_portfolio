# Portfolio redesign plan

Date: 1 December 2026

## 1. What the audit of the current site found

| Issue | Why it matters |
|---|---|
| Name, role and pitch appear only after ~1.5 screens of scroll-driven animation; the first frame is mostly empty sky | Recruiters skim for ~30 s. Who you are has to be readable in under 1 s |
| Projects live inside a page-turning notebook (pinned, ~10,500 px home page) | Best work is hidden behind an interaction; no scanning |
| Two visual languages: soft sky + italic serif (home, about) vs. hard uppercase editorial grid (work, case study) | Reads as two sites stitched together |
| Custom cursor, dot-scatter wordmark, constellation, notebook | Several "signature" moments competing; each delays content |
| Strong proof (Airlearn, Emoline live, Clearance live, Nibbler top ~2%, patent, paper) is spread across pages | Proof should be the first thing after the headline |

## 2. Research synthesis (from the three reference studies)

- **Framer.com**: one sans family, tight negative tracking on large display text (≈ −0.045em, weight 500), one accent used only for links and states, sections that read in ~3 s (eyebrow → one-line headline → one visual → 2–3 bullets), product shown as live UI panels with real numbers.
- **Awwwards portfolios**: oversized editorial type with a mono "index" layer (location, local time, status), masked line reveals, project index list with hover preview, one pinned case-study moment, footer as a final statement. Professional sites repeat *one* signature move; gimmicky ones add preloaders, cursor replacement and scroll-jacking.
- **GSAP**: free now and best for imperative timelines. For this site, `motion` covers every need (masked line reveal, `useScroll` pinned stepper, `layoutId`), so no GSAP and no extra bundle.
- **Magic UI / 21st.dev / MotionSites**: Number Ticker, Blur Fade, Bento Grid, Dock, Marquee, Spotlight card, Border Beam. Pitfall list: effect stacking, purple gradients, fabricated metrics, infinite loops everywhere, character-by-character headlines.
- **React Bits Animated List**: staggered pop-in rows + a highlight ring that glides between rows (`layoutId`), keyboard support, edge fade mask → used for the experience timeline.
- **ThreeUI Animated Top Dock**: proximity-spring nav (distance → smoothstep → spring → width/translate), static on touch and reduced motion → used for the site nav.
- **Aceternity Paper Plane Globe**: compose a note → it folds into a plane and flies an arc to a destination → used (light SVG version, no three.js) for the contact section, and it keeps the paper-plane motif from the old site.

## 3. Design direction: "Release notes"

A product manager's portfolio should read like a well-run product: clear status, versioned work, evidence next to every claim.

- **Palette**: warm paper `#F6F5F1` / ink `#121212` (dark: `#0E0F11` / `#ECECE8`). One accent, cobalt `#2F54EB` (dark `#7C9BFF`), for links, focus and the one highlighted word. A "live" green is used only for status dots.
- **Type**: Geist for everything (display at weight 500, tracking −0.045em), Geist Mono for the index layer (dates, numbers, labels), Newsreader italic for one emphasised word per headline (continuity with the old brand, used sparingly).
- **Grid**: 12 columns, max 1200 px, 1 px hairlines instead of shadows, 12 px radius on cards.
- **Motion budget**: hero lines reveal in ≤ 0.9 s; scroll entrances 0.5–0.6 s, 16 px, once; hovers 150–250 ms; one pinned scrub moment per page (desktop only); ≤ 2 continuous loops per viewport. Only `transform` / `opacity` (small blur on entrance). Everything has a reduced-motion final state.

## 4. Information architecture

Home (`/`):
1. **Dock nav**: Work · Emoline · Experience · About · Contact, plus CV and theme toggle. Proximity spring on desktop pointer; static capsule on touch.
2. **Hero**: index bar (Bangalore · local time · open to APM roles), headline, one-paragraph pitch, CTAs (See the work / Download CV / copy email), and a "Now shipping" status panel built as live UI.
3. **Proof strip**: real numbers with tickers: 2 products live, ~150 of 7,000+ selected, 91.5 % accuracy, 1 provisional patent.
4. **Selected work**: bento grid (Emoline large with phone screens, Clearance, SuperKalam, TalentXO) with a spotlight hover, plus an index list for research work.
5. **Emoline, step by step**: the single pinned scroll moment: Problem → Hypothesis → Scope → Launch → Measure, phone screen swaps per step.
6. **How I work**: four principles.
7. **Experience**: animated list with a gliding highlight and detail panel.
8. **Toolkit**: one slow marquee, edge-faded, pauses on hover/off-screen.
9. **Contact**: paper-plane note (writes a mailto), large email, links.

`/case-study`: the Emoline deep dive (TL;DR, sticky contents, ten sections).

Update, 2 Dec 2026: the separate `/work` and `/about` pages were removed because every section on them repeated the home page. Both URLs now redirect to the matching home section (`/#work`, `/#experience`). Each fact appears once per page: the hero previews (status panel = live work, "Before this" = earlier roles), the sections below hold the detail.

## 5. Build → use → audit

- Build in Next.js 16 / React 19 / Tailwind 4 / `motion` (no new dependencies).
- Run locally; check every page at 375 / 768 / 1280 / 1440 px, light and dark, keyboard only, reduced motion.
- Audit with Lighthouse-style checks (contrast, CLS, LCP element), `next build`, and a separate audit agent.
