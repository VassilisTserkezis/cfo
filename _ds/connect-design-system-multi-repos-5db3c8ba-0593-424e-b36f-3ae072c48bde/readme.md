# CONNECT Design System

The design system for **CONNECT** and **CONNECT for Organizations** — the unified identity, account, and access‑management experience built by **Atypon** (a Wiley company) for the scholarly‑publishing ecosystem.

CONNECT is "one account for all your research." A researcher signs up once and moves seamlessly across every participating publisher platform (Wiley Online Library, Sage, CABI, and others), carrying personal and institutional access with them. **CONNECT for Organizations** is the co‑branded administrative side, where librarians and organization admins manage members, institutional access (IP ranges / SSO), and connected platforms.

This project is the reusable foundation behind those products: real brand assets, design tokens lifted verbatim from the product code, reusable React UI primitives, and full‑screen UI‑kit recreations.

---

## Sources

Everything here is derived from the ground‑truth materials provided — not reconstructed from memory. If you have access, consult these directly:

- **`connect-components/`** — the shared component library used across the CONNECT ecosystem (React + `styled-components`, atomic‑design structure: `atoms/`, `molecules/`, `organisms/`). GitHub: `atypon/connect-components`. Storybook: `atypon.github.io/connect-components`.
- **`iam-fe-master/`** — the CONNECT identity/account front end (React + MUI). The current product theme, palette, typography, and screens live here (`src/theming/`, `src/features/`). This is the primary source of truth for current values.
- **`app-themes-master/`** — shared theme package (`themeConnect`, brand/ecosystem/grey/alert color palettes, grid + shadow). GitHub: `Atypon-OpenSource/app-themes`.
- **Uploaded brand assets** — the CONNECT wordmark + cube mark (default/grey/invert/monochrome), the CONNECT for Organizations lockup (`cfo-*`), and organization co‑brand logos (`Logo-var-*`: Wiley, CABI, Gateway, MAG, Sage, SCUP, and square variants).

Where `iam-fe` (current MUI product) and `app-themes` (older shared themes) disagree, **iam-fe wins** — its `ColorPalette.ts` and `typography.ts` are the live values used in this system.

---

## Content fundamentals

How CONNECT writes.

- **Voice:** clear, calm, and reassuring — this is an account/security product, so copy prioritizes trust and plain guidance over marketing flair. Example hero: *"One account for all your research."* Example body: *"Read, discover, organize and publish research articles with one account. Move seamlessly across all the publisher platforms and services that you need."*
- **Person:** speaks to the user as **"you" / "your"** ("Manage your profile", "your research", "your account"). Section and feature names are written in the product's own voice ("My profile", "My library", "My devices").
- **Casing:** **Sentence case** everywhere — headings, buttons, labels, menu items ("Sign‑in & security", "Institutional access", "Manage security", "View all platforms"). Not Title Case. Product names keep their casing: **CONNECT** is usually set in the logo; in running text the app UI uses "Connect".
- **Tone words:** the splash frames the product with four one‑word pillars — **Secure · Innovative · Ubiquitous · Streamlined**.
- **Buttons & CTAs:** short, verb‑first — "Get started", "Sign in", "Continue", "Edit", "Add IP range", "View all platforms". No trailing punctuation.
- **Labels & helper text:** terse and literal. Errors are direct and actionable ("Enter your password to continue", "The code you entered is incorrect"), never cute.
- **Emoji:** **never.** The brand does not use emoji in UI or copy.
- **Terminology:** researcher‑ and library‑centric — institutions, affiliations, platforms & services, consents, passkeys, ORCID, SSO, IP ranges, seats.

---

## Visual foundations

- **Palette.** A confident **blue** core — primary `#006DCC` (actions, links, primary buttons), darkening to `#00589E` on hover, with a light cyan secondary `#48BEE7`. Neutrals run a warm‑grey ramp from `#202020` (text) to `#FBFBFB` (page wash). Semantic colors are used sparingly for alerts. See `tokens/colors.css`.
- **The ecosystem palette.** CONNECT's signature is a **multi‑color 3D cube** built from an eight‑hue ecosystem palette (green `#36B260`, lime `#8DD439`, yellow `#FFBD26`, orange `#FE8F1F`, red `#F35143`, pink `#F474AE`, blue `#48BEE7`, teal `#2781A1`). These same hues, in soft tints, become the **per‑section dashboard accents** — each account card has a colored top border (profile = pink, security = sky, activity = amber, institutional = orange, sites = green, privacy = mint, personalization = steel).
- **Type.** **Montserrat** is the entire UI typeface (variable, 100–900; the workhorse weight is **500 / medium**). **Roboto Slab** is available as a serif accent but rarely used. The scale runs hero 64 → enormous 48 → big 32 → huge 24 → large 18 → medium 16 → default 14 → small 14/400 → xSmall 12. Headings are 700; body/UI is 500; secondary body is 400.
- **Backgrounds.** Mostly clean white and a near‑white grey wash (`#FBFBFB`) for section bands and footers. The one signature texture is **`DarkDeco.svg`** — a deep‑blue decorative panel used full‑bleed behind the splash hero and behind auth screens. No gradients as fills, no photography in chrome, no noise/grain.
- **Cards.** The signature dashboard card: white surface, a **4px colored top border**, **24px‑rounded bottom corners** (square top), and a very soft shadow (`0 5px 12px rgba(203,203,203,.05), 0 2px 2px rgba(194,194,194,.15)`). Auth cards are 8px‑radius all around with generous padding (48/40/64). Simple panels are 8px radius.
- **Corners & borders.** Radii: **4px** (buttons, inputs), **8px** (default), **24px** (dashboard card bottoms), pill for badges/toggles. Borders are hairline `#E2E2E2` (cloud); input borders are `#878787` (medium), darkening to `#202020` on focus.
- **Elevation.** Two shadows only — a whisper‑soft card shadow and a slightly stronger drop shadow for menus/dialogs. Elevation is minimal; the system leans on borders and color accents, not heavy shadow.
- **Motion.** Restrained. `all .2s–.3s ease` transitions on color, background, and border. Tab underline slides; toggle thumb translates; skeletons shimmer (1.4s). No bounces, no springy easing, no large entrance animations.
- **Interaction states.** Hover **darkens** (primary → primary‑dark; links → primary‑dark) or applies a subtle `#F0F0F0` fill on neutral/ghost controls. Focus is a **2px `#005FCC` outline** with 1px offset (consistent across buttons, inputs, menu items). Disabled drops to ~50% opacity. No shrink/scale press states.
- **Transparency & blur.** Essentially none — surfaces are opaque. The dark‑deco panel is the only decorative layer.
- **Imagery vibe.** Where imagery appears it's cool‑toned and clean (blues/whites); the brand's "color" comes from the ecosystem cube and the section accents rather than photography.

---

## Iconography

- **Icon system: real per-icon SVG (mirrors MUI `@mui/icons-material`).** The CONNECT product imports each icon as an individual component from `@mui/icons-material` and passes it into a local `Icon` wrapper (`<Icon component={BadgeTwoToneIcon} size={32} />`). This design system mirrors that with an **`Icon`** component that renders the same glyphs as **real inlined 24×24 SVG paths** — no webfont, no ligature names. Look one up by `name`:
  ```jsx
  <Icon name="verified_user" variant="twotone" size={40} />  {/* illustrative */}
  <Icon name="search" size={20} muted />                     {/* inline UI */}
  ```
  **TwoTone** is used only for large illustrative icons (splash workflow, dashboard card headers), rendered as a translucent silhouette under crisp detail — exactly as MUI's TwoTone variants read. Smaller inline UI icons (search, close, edit, arrow_forward…) use plain/outlined variants. Default color is `greyMedium` (`greyMuted` with `muted`); accents use the primary/secondary blues. Registry covers the icons iam-fe actually uses; pass raw `paths` for anything not yet in it.
- **Custom SVG icons.** The codebases also ship hand‑built SVG icon components (`iam-fe/src/assets/{actions,navigation,customIcon,logos}`, `connect-components/src/atoms/icons`) for brand‑ and domain‑specific marks (institution, IP, passkey, ORCID, ereader, provider logos). Provider logos (Google, ORCID) are rendered inline where needed in the UI kits.
- **Brand marks are assets, never redrawn.** The CONNECT logo and cube are inlined verbatim from the supplied SVGs by the `Logo` component; org co‑brand marks live in `assets/logos/` and are referenced directly.
- **Emoji / unicode as icons:** never used.

---

## What's in here

### Foundations — `tokens/`
- `colors.css` — brand blues, neutrals, semantic pairs, the ecosystem palette, dashboard deco accents, and semantic aliases.
- `typography.css` — families, weights, and the full type scale.
- `spacing.css` — 4px spacing scale, radii, shadows, breakpoints, motion.
- `fonts.css` — `@font-face` for Montserrat + Roboto Slab (self‑hosted in `assets/fonts/`).
- `styles.css` (root) — the single entry point consumers link; `@import`s the above.

### Components (`components/`) — 19 primitives, namespace `window.CONNECTDesignSystem_5db3c8`
- **forms/** — `Button`, `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`, `SearchInput`
- **feedback/** — `Alert`, `Badge`, `Loader`, `Skeleton`
- **navigation/** — `Link`, `Tabs`, `Pagination`
- **surfaces/** — `Card`, `Avatar`
- **brand/** — `Logo`, `Icon`

Each component directory has a `.jsx` implementation, a `.d.ts` props contract, a `.prompt.md` usage note, and a `@dsCard` HTML specimen.

### UI kits (`ui_kits/`)
- **connect/** — the CONNECT account portal: marketing **splash** → **sign‑in** flow → account **dashboard** (the signature colored‑card view). Interactive click‑through.
- **connect-for-organizations/** — the co‑branded **admin console**: SSO/co‑brand **login** → **overview**, **members** table, **access & IP ranges**, and **platforms**.

### Guidelines (`guidelines/`)
Foundation specimen cards (colors, type, spacing, brand) that populate the Design System tab.

### Assets (`assets/`)
- `logos/` — CONNECT wordmark + cube (all tones), `cfo-*` lockups, and `org-*` co‑brand marks.
- `fonts/` — Montserrat + Roboto Slab woff2.
- `backgrounds/dark-deco.svg` — the splash/auth decorative panel.
- `images/`, `misc/` — avatar, mail, coming‑soon, loader.
- `logo.svg` — the default CONNECT lockup (project mark).

---

## Using it

Consumers link one file:
```html
<link rel="stylesheet" href="styles.css">
```
…and read components from the compiled bundle:
```js
const { Button, Card, Input, Logo, Icon } = window.CONNECTDesignSystem_5db3c8
```

---

## Caveats / substitutions
- **Fonts:** Montserrat and Roboto Slab are the real self‑hosted product fonts (copied from `iam-fe/public/fonts`).
- **Icons:** delivered as real inlined 24×24 SVG paths by the `Icon` component — the same glyphs the product imports per-icon from `@mui/icons-material`, not a webfont. The registry covers the icons iam-fe uses today; domain-specific custom SVGs (institution, passkey, IP, ereader) can be added from `iam-fe/src/assets` as needed via the `paths` prop. add specific ones from `iam-fe/src/assets` if a screen needs them.
