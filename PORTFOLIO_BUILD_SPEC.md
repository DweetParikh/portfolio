# Dweet Parikh — Portfolio Website Build Spec ("Notebook Blueprint")

You are building my personal portfolio from an approved, finished design. This file is the single source of truth: **layout, copy, colours, sizes, positions, animation timings and interactions are all final.** Build it exactly as written. Where a detail is not specified, pick the simplest option that keeps the "notebook page lying on graph paper" feel.

All assets are already prepared in the `public/` folder that ships next to this file (see §3). Copy that folder into the project root as-is.

---

## 0. How to work

Build in phases and **stop after each phase to show me** what you did (a short summary plus how to run it):

1. **Scaffold:** project setup, fonts, theme tokens, light/dark toggle (with the moon icons), graph-paper background, notebook sheet.
2. **Static page:** every section in §6 with final copy, logos and images. No animations yet.
3. **Motion and interactions:** everything in §7 (DP logo loop, code typewriter, hover cards, photo piles, lightbox, sticker gun, confetti, runner and so on).
4. **Margin decorations:** handwritten notes, the Projects brace, Stack logo stickers and the 23 emoji stickers (§8).
5. **Polish:** responsive behaviour, accessibility, reduced motion, SEO and the final checklist (§10–§13).

---

## 1. Tech stack

- **Next.js (latest, App Router) + TypeScript + React Server Components.** Only interactive bits are client components.
- **Tailwind CSS v4.** Define all colours as CSS variables (§4) and expose them through `@theme`. Arbitrary values are fine for the one-off positions in §8.
- **next-themes** with `attribute="class"`, `defaultTheme="system"`, `enableSystem` and `disableTransitionOnChange={false}`. The theme class goes on `<html>`. There must be no flash of the wrong theme on load.
- **Fonts via `next/font/google`:**

  | Font | Weights | CSS variable | Use |
  |---|---|---|---|
  | Geist | 400/500/600/700 | `--font-sans` | body and headings |
  | Geist Mono | 400/500 | `--font-mono` | labels, tags, code, dates |
  | Caveat | 500/700 | `--font-hand` | red/blue pen margin notes |
  | Gochi Hand | 400 | `--font-marker` | sticker and marker labels, the Winner! sticker |

- **Animations:** plain CSS keyframes and transitions plus small React state. **No animation library is needed.** Use `requestAnimationFrame` or `setInterval` only for the code typewriter (§7.2).
- **Images:** use `next/image` for content images. Decorative stickers can be plain `<img>` tags with `alt=""` and `aria-hidden`.
- **Video:** native `<video>` elements.
- **Content:** all text and data live in `src/content/site.ts` (typed). Components only render data.
- **Deploy:** Vercel, fully static.

## 2. File structure

```
src/
  app/
    layout.tsx            fonts, ThemeProvider, metadata, theme-color
    page.tsx              assembles sections in order
    globals.css           tokens (§4), keyframes (§7), utilities
    opengraph-image.tsx
  content/site.ts         every string, link, list, snippet, media item
  components/
    PaperBackground.tsx   graph paper + sticker-gun click layer (§7.9)
    Sheet.tsx             860px notebook column
    Nav.tsx  DpLogo.tsx  ThemeToggle.tsx
    MeasureBar.tsx  Hatch.tsx
    Hero.tsx  CodeBanner.tsx  WinnerSticker.tsx  ProofCard.tsx  Confetti.tsx
    InfoGrid.tsx  TechWord.tsx (logo hover pop)
    Bio.tsx  Projects.tsx  Stack.tsx  Experience.tsx  Education.tsx
    OffTheClock.tsx  PhotoPile.tsx  StickyNote.tsx
    Lightbox.tsx          (one global viewer, opened through a context)
    Footer.tsx  RunnerTrack.tsx
    MarginNote.tsx  EmojiSticker.tsx  LogoSticker.tsx  ProjectsBrace.tsx
```

## 3. Assets (already in `public/`)

```
public/images/dweet.jpg               profile photo (crop: object-position center 30%)
public/images/winners-marked.jpg      Fall School winners screenshot, my name circled
public/logos/baska.png                Baska app icon
public/logos/fundra.jpg               Fundra glass "F" icon (on black)
public/logos/solana-developers.jpg    Solana School experience logo
public/logos/100xdevs.jpg             100xDevs experience logo
public/tech/{rust,anchor,typescript,solana,react,next,node,bun,sql,webrtc}.png   tech logos (white bg)
public/emoji/*.png                    25 transparent emoji (23 stickers + fullmoon/newmoon)
public/media/vfx/lokt.mp4 (+ lokt-poster.jpg)   4s square LOKT animation, muted loop
public/media/vfx/lokt-lavender.jpg, lokt-graphite.jpg, perfume-chrome.jpg, perfume-black.jpg
public/media/memecoin/wallet.jpg (handle already blurred), pnl-chart.jpg, pnl-list.jpg
public/media/concert/circus-maximus.jpg, big-screen.jpg
public/media/concert/crowd-clip.mp4 (+ crowd-clip-poster.jpg)   portrait 720×1280, muted, ~16s
```

The emoji file names are: `technologist nerd goat fire pizza beer laptop moneywings moneybag medal runner anger skull devil rickshaw lifter moneymouth slot guitar ticket motorcycle lotus racecar fullmoon newmoon`.

## 4. Design tokens

Define these on `:root` / `.light` and on `.dark`. **Every colour in the UI comes from these tokens**, except the fixed "marker" colours listed below the table.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#F5F4EF` | `#0F0F0D` | page background under the grid |
| `--grid` | `#E3E1D8` | `#1E1D1A` | graph-paper lines |
| `--sheet` | `#FBFAF6` | `#151513` | notebook column background |
| `--ink` | `#161616` | `#F2F0E8` | text, strong borders |
| `--ink2` | `#333333` | `#D6D3C9` | body copy |
| `--muted` | `#555555` | `#A6A296` | meta lines |
| `--faint` | `#6F6B5E` | `#8E8A7E` | numbers, line numbers, measure bar |
| `--rule` | `#D9D6CC` | `#2C2B27` | section borders |
| `--rule2` | `#CFCBBF` | `#3A3833` | sheet edges, measure line |
| `--hatch` | `#E2DED3` | `#23221E` | hatched divider strips |
| `--hatch2` | `#ECE9E0` | `#1C1B18` | hero banner hatching |
| `--tag` | `#BDB8A9` | `#45423B` | tag chip borders, dashed underlines |
| `--accent` | `#2F5BFF` | `#8EA6FF` | blue pen notes, link hover, "Remote ●" |
| `--red` | `#E0482F` | `#FF8466` | red pen notes, code keywords |
| `--check` | `#128A45` | `#4ADE80` | code strings, "✓ Finished" |
| `--edge` | `#161616` | `#FFFFFF` | emoji sticker outline (**black in light, white in dark**) |

**Fixed marker colours** stay the same in both themes, with text on them always `#111111`:
- yellow `#FFE14D`
- mint `#6EF09A`
- orange `#FFB35C`
- blue `#7FC8FF`
- pink `#FF9BCB`
- coral `#FF5A4E`

**Transitions:** theme switches crossfade `background-color` and `color` over 150ms.

**Type scale:**
- h1: 44px, weight 700, letter-spacing −0.03em.
- h2: 34px, weight 700, letter-spacing −0.02em.
- Body: 16–19px with line-height 1.55–1.65.
- Tags: mono 12–13px.

## 5. Global layout

- **Body / graph paper:** `background-color: var(--paper)` plus two 1px `linear-gradient` grids in `var(--grid)`, with `background-size: 28px 28px` and `background-position: center top`.
- **Sheet:** a centred column, `max-width: 860px`, with:
  - `background: var(--sheet)`
  - `border-left` and `border-right` of `1px solid var(--rule2)`
  - `box-shadow: 0 0 0 8px var(--paper)`, a plain gap so the grid doesn't touch the sheet
  - `position: relative; z-index: 2`

  All sections sit inside the sheet with 24px horizontal padding and are separated by `1px solid var(--rule)` borders.
- **Hatch strip:** a 36px-tall full-width strip with `repeating-linear-gradient(135deg, transparent 0 9px, var(--hatch) 9px 10px)` and a bottom border in `--rule`.
- **Margin decorations** (§8) are absolutely positioned outside the sheet, relative to their section, and hidden below **1400px** viewport width.
- **Section order:**
  1. Nav
  2. Measure bar
  3. Hero
  4. Info grid
  5. Hatch
  6. Bio
  7. Hatch
  8. Projects
  9. Stack
  10. Experience
  11. Education
  12. Off the clock
  13. Footer

## 6. Sections, top to bottom (final copy)

### 6.1 Nav
- **Layout:** padding 22px 24px, bottom border `--rule`. Not sticky; it scrolls with the page.
- **Left:** the animated **DP logo** (§7.1), linking to `#top`, with `aria-label="Dweet Parikh, home"`.
- **Right:** links in Geist 15px/500 with no underline: **Projects** (`#projects`) · **Stack** (`#stack`) · **Experience** (`#experience`) · **Education** (`#education`) · **GitHub ↗** (https://github.com/dweetparikh).
- **Theme toggle:** last item on the right; see §7.11.

### 6.2 Measure bar
- One row in mono 12px, coloured `--faint`, padding 10px 24px: `|←` then a flexible 1px `--rule2` line, then `860`, then another line, then `→|`.
- Decorative only: `aria-hidden`.

### 6.3 Hero (`header`, `position: relative`, padding 40px 24px 0)
- **Code banner:** 220px tall, with a 1px `--rule` border and `.hatch` using `--hatch2`. Padding is `22px 100px 0 166px`, so the code card sits between the photo and the sticker, top-aligned and centred horizontally. The **code card** typewriter is in §7.2.
- **Winner sticker:** absolute at `right: 2px; top: 14px; z-index: 20` (§7.4).
- **Hero row:** overlaps the banner with `margin-top: -60px`, padding-left 24px, `align-items: flex-end`, gap 24px.
  - **Photo:** 140×140 circle, `2px solid var(--ink)` border, `object-fit: cover`, `object-position: center 30%`, alt "Dweet Parikh".
  - **h1:** "Dweet Parikh".
  - **Subtitle:** "Solana Program Engineer." in mono 15px, coloured `--muted`.

### 6.4 Info grid
- **Layout:** margin-top 32px, top and bottom borders, two columns (one on mobile) with a `--rule` divider between them. Mono 14px.
- Each row is a 28×28 square box (1.5px `--ink` border) holding a glyph, followed by the text:
  - `</>`: **Rust · Anchor · TypeScript · Full-stack**
    - Each word is a `TechWord` (§7.6) with a 1.5px dashed `--tag` underline and `white-space: nowrap`.
    - The words sit in an `inline-flex` row with `column-gap: 10px`, and the `·` dots are coloured `--faint`.
    - **Full-stack**'s pop shows 5 logos: React, Next.js, Node.js, Bun, SQL.
  - `◎`: **Mumbai, India · remote or on-site**
  - `@`: **dweet.parikh16@gmail.com** (mailto)
  - Three bordered chips (1.5px `--ink`, padding 5px 10px):
    - **X** → https://x.com/DweetParikh
    - **GitHub** → https://github.com/dweetparikh
    - **LinkedIn** → https://www.linkedin.com/in/dweetparikh/

### 6.5 Bio (`#bio`, padding 32px 24px, gap 16px)
- **Header row:** mono 12px, coloured `--muted`, space-between. Left: `~/dweet/BIO.md`. Right: `last edited: just now`.
- **h2:** **Gm, I'm Dweet**
- **Paragraphs:** three, at 19px with line-height 1.65:
  1. I'm a Solana developer who speaks fluent Rust, Anchor and TypeScript, and mostly polite English to the borrow checker. I spent fifteen months at 100xDevs building DEXs and crypto payment gateways, then seven weeks at Solana School discovering that every problem is a PDA if you squint hard enough.
  2. I came out **[Top 5]** with Fundra, a crowdfunding app that locks your money in escrow until the backers vote — trust issues, but make it on-chain. It got a live demo on the Solana Developers X account, which I'm choosing to count as being on TV.
  3. Now I'm looking for a role writing programs, not tutorials — remote or on-site, as long as there's a terminal. Will debug for chai; will write tests for better chai.
- **[Top 5]** is a `<button>` styled as yellow highlighter text: `#FFE14D` background, `#111111` text, 0 4px padding, a 2px dashed `#111111` bottom border and `cursor: zoom-in`.
  - **Hover or focus:** shows the **ProofCard** (§7.3) below it, at `top: calc(100% + 14px); left: -60px`.
  - **Click:** opens the lightbox on the winners image, without confetti.

### 6.6 Projects (`#projects`, `position: relative`)
- **h2:** "Projects" with a superscript `(3)` in 14px, coloured `--muted`.
- **Project rows:** three `article` rows, each with a top border and 24px padding. Each row is a flex row (gap 20px) with a logo tile on the left and a content column. The content column has:
  - A title row (space-between): h3 at 21px/600 plus an optional badge, with links on the right.
  - The description at 16px, coloured `--ink2`.
  - A tag row: mono 12px chips with a 1px `--tag` border and 3px 8px padding. Chips that have a logo are `TechWord`s (§7.6).
- **Links on the right of each title** (in a flex row, gap 16px):
  - **`▶ watch demo`**: mono 13px, `#FFE14D` background, `#111111` text and border, 3px 8px padding. Opens in a new tab.
  - **`code ↗`**: mono 13px, underlined.

**Order matters: Baska, then Fundra, then BundleFi.**

| | Baska | Fundra | BundleFi |
|---|---|---|---|
| Logo tile | `/logos/baska.png`, 64×64, radius 16, 1px `--ink` border | 64×64 tile, **black background in both themes**, radius 16, 1px border, with `/logos/fundra.jpg` inside at 56×56 `contain` | none (text starts at the left edge) |
| Badge | `HACKATHON` (orange `#FFB35C`, mono 11px, 1px `#111111` border) | `WINNER` (mint `#6EF09A`) | none |
| Description | Tokenized-stock mutual funds for everyday investors who know SIPs and FDs but not crypto. | Milestone-gated crowdfunding in any SPL token. PDA-held vault, weighted votes per tranche, refunds anyone can trigger, Metaplex Core receipts. | On-chain mutual funds: baskets of tokenized stocks, share tokens at NAV, in-kind redemption and a keeper bot for prices and rebalancing. |
| Tags | Rust · Anchor · Solana · TypeScript · Next.js | Rust · Anchor · Metaplex Core · React | Anchor · TypeScript · Next.js |
| watch demo | https://www.youtube.com/watch?v=7YmxOpETxBA&t=13s | https://x.com/DweetParikh/status/2112207826697515373 | none |
| code ↗ | https://github.com/dweetparikh (TODO: real repo) | same TODO | same TODO |

- **Projects brace:** a hand-drawn `}` in the right margin spanning all three rows (§8.2).

### 6.7 Stack (`#stack`, `position: relative`)
- **h2:** "Stack", with **on-chain + full-stack** beside it in mono 14px/400, coloured `--muted`. The h2 is `display: flex; align-items: center; gap: 12px`.
- **Rows:** five rows, each a `grid-template-columns: minmax(0,220px) minmax(0,1fr)` grid with a top border and a vertical `--rule` divider.
  - **Label cell:** padding 16px 24px, 15px text, with the number in mono, coloured `--faint`.
  - **Chips:** mono 13px, padding 4px 8px, 1px `--tag` border.
  - **No hover logos in this section.**

| # | Label | Chips |
|---|---|---|
| 01 | On-chain | Rust, Anchor, Pinocchio, Token-2022, Transfer Hooks |
| 02 | Solana tooling | Metaplex Core, Codama, Geyser, LiteSVM |
| 03 | Frontend | TypeScript, React, Next.js, DOM, Styling React apps |
| 04 | Backend | Node.js, Bun, Cloudflare Workers, HTTP servers, WebSockets, WebRTC |
| 05 | Databases | SQL, NoSQL, ORMs |

- **Margin logos:** 10 taped logo stickers sit in the margins on both sides (§8.3).

### 6.8 Experience (`#experience`, `position: relative`)
- **h2:** "Experience"
- **Entries:** each has a top border, padding 22px 24px and gap 8px, laid out as:
  - **Header row:** a 44×44 logo (radius 10, 1px `--ink` border, `cover`) and a 20px bold title on the left; the location in 14px `--accent` with "●" on the right.
  - **Meta line:** 15px, coloured `--muted`.
  - **Summary (optional):** 15px, coloured `--ink2`.
  - **Bullets:** 16px, line-height 1.55, padding-left 38px.
  - **Tags:** a row indented 18px, using `TechWord` where a logo exists.

**1. Solana School · Fall Class** (logo `/logos/solana-developers.jpg`, location **Remote, India ●**)
- Meta: Fellow · **Top 5 & Demo Day winner** │ 08.2026 – 10.2026. The highlighted part is on mint `#6EF09A` with `#111111` text and 0 4px padding.
- Summary: Selected for a 7-week hands-on program on building and shipping on Solana.
- Bullets:
  - Built a strong grasp of Solana architecture, PDAs and Anchor program development, including vault and escrow patterns.
  - Worked with Token-2022, transfer hooks, native Rust, Pinocchio and compute-unit optimization for efficient programs.
  - Explored Metaplex, Codama, IDLs, client generation and Geyser-based indexing with real-time data streams.
- Tags: Anchor, Token-2022, Pinocchio, Metaplex, Codama, Geyser

**2. 100xDevs · Web3 Cohort** (logo `/logos/100xdevs.jpg`, location **Remote, India ●**)
- Meta: Fellow │ 08.2024 – 11.2025
- Bullets:
  - Completed the 100xDevs Web3 Cohort with hands-on full-stack and blockchain development.
  - Built real-time applications, crypto payment gateways and decentralized exchanges (DEXs).
  - Sharpened Rust, smart contracts and token standards including ERC-20 and ERC-721.
- Tags: Rust, Smart Contracts, ERC-20, ERC-721, Node.js, React

### 6.9 Education (`#education`, `position: relative`)
- **h2:** "Education"
- **One entry,** styled like Experience. In place of a logo it has a 44×44 rounded box with a graduation-cap SVG (1.6px stroke, `currentColor`).
- **Title:** **Bachelor of Computer Applications** · location **Mumbai, India ●**
- **Meta:** Smt. P. D. Hinduja Trust's K.P.B. Hinduja College of Commerce (YCMOU) │ 2023 – 2026

### 6.10 Off the clock (`#off-the-clock`, `position: relative`, padding-bottom 48px)
- **Heading row:** h2 **Off the clock**, with **the non-Rust parts of me** beside it in Caveat 24px, coloured `--red`, rotated −3°.
- **Grid:** `repeat(auto-fit, minmax(230px, 1fr))`, gap `34px 26px`, padding `0 24px`. **Order:**
  - **Row 1:** VFX & animation · Memecoin trading · Travis Scott · live
  - **Row 2:** Video editing · Social media
- **Photo cards** (VFX, Memecoin, Travis Scott) have **no background**. Each is a column with:
  - A **marker label**: Gochi Hand 26px on a marker colour, with `#111111` text, 0 10px padding and a −1.5° rotation.
  - **Copy:** 14px, coloured `--ink2`.
  - **Hint:** Caveat 19px, coloured `--muted`: "hover to fan out · click to open ↓".
  - A **PhotoPile** (§7.7).
- **Sticky notes** (Video editing, Social media):
  - Coloured background, `#111111` text, padding 18px, min-height 150px, `box-shadow: 3px 4px 0 rgba(0,0,0,.14)`.
  - Gochi Hand 25px title, 14px body, `align-self: start` so they don't stretch.

| Card | Colour | Rotation | Text | Extra |
|---|---|---|---|---|
| VFX & animation | label `#7FC8FF` | — | Keyframes before code frames. | pile of 5 |
| Memecoin trading | label `#FFB35C` | — | Receipts, not vibes. Read the contract first. Always. | pile of 3 |
| Travis Scott · live | label `#FFE14D` | — | Hip hop on loop ♪ | ticket strip (below) + pile of 3 |
| Video editing | note `#FF9BCB` | 1.4° | I cut my own demo videos. | — |
| Social media | note `#6EF09A` | −0.8° | Ran marketing. Now I post the builds. | — |

- **Ticket strip** (Travis card): mono 11px, letter-spacing .06em, with 1.5px dashed `--ink` top and bottom borders and 5px 0 padding. Text: `ADMIT ONE · CIRCUS MAXIMUS · 19.11.2025 · [CITY]` (TODO: city).
- **Side-questing note:** a red pen note in the left margin, centred on the section (§8.1).

### 6.11 Footer (padding 48px 24px 64px, column, left-aligned, gap 16px, `position: relative`)
1. **Red-pen note:** Caveat 32px, line-height 1.2, coloured `--red`, rotated −2°, max-width 520px.
   - Text: "Looking for a role where I'm writing programs, remote or on-site — please **(reach me)** if this page doesn't say enough"
   - "reach me" is circled: a 2px `--red` border, `border-radius: 50%` and 0 8px padding.
2. **Arrow:** a hand-drawn SVG, 80×54, with a 2.5px `--red` stroke and round caps, indented 120px:
   - Curve: `M6 6 C28 10 52 18 60 44`
   - Arrowhead: `M49 37 L60 47 L68 33`
3. **Email:** **dweet.parikh16@gmail.com** as a mailto link at `clamp(28px,4vw,40px)`, weight 700, on yellow `#FFE14D` with `#111111` text and 4px 12px padding.
4. **RunnerTrack** (§7.10).

---

## 7. Motion and interactions

**Every animation must respect `prefers-reduced-motion: reduce`** (the fallback for each is noted below).

### 7.1 DP logo, a 7s infinite loop (CSS only)
**Element:** an `<a>` of 46×34, `position: relative; overflow: hidden`, mono 500, containing:
- a yellow highlight span (`#FFE14D`, inset `8px 4px 6px 4px`);
- an SVG 46×34 with the path `M1 1 H45 V33 H1 Z`, `pathLength=100`, stroke `currentColor` at 2px;
- three absolutely centred text states: `DP` (15px), `cargo build▌` (14px, with a blinking `▌`) and `✓ Finished DP` (14px, with the `✓` in `--check`, bold);
- an `::after` pseudo-element with a `2px solid var(--ink)` border.

**Keyframes:**
```css
.dp{animation:dpW 7s ease-in-out infinite}
@keyframes dpW{0%,47%{width:46px}51%,84%{width:150px}88%,100%{width:46px}}
.dp-ink{stroke-dasharray:100;animation:dpInk 7s cubic-bezier(.6,.1,.3,1) infinite}
@keyframes dpInk{0%{stroke-dashoffset:100}12%,94%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}
.dp-svg{animation:dpSvg 7s linear infinite}  @keyframes dpSvg{0%,45%{opacity:1}46%,88%{opacity:0}89%,100%{opacity:1}}
.dp::after{animation:dpBox 7s linear infinite} @keyframes dpBox{0%,45%{opacity:0}46%,88%{opacity:1}89%,100%{opacity:0}}
.dp-hl{animation:dpHl 7s ease-out infinite}
@keyframes dpHl{0%,18%{clip-path:inset(0 100% 0 0)}28%,36%{clip-path:inset(0 0 0 0)}44%,100%{clip-path:inset(0 0 0 100%)}}
@keyframes dpIdle{0%,11%{opacity:0}15%{opacity:1;color:var(--ink)}20%,38%{opacity:1;color:#111}44%{opacity:1;color:var(--ink)}47%,88%{opacity:0}91%,96%{opacity:1;color:var(--ink)}100%{opacity:0}}
@keyframes dpBuild{0%,49%{opacity:0}51%,66%{opacity:1}68%,100%{opacity:0}}
@keyframes dpDone{0%,68%{opacity:0}70%,85%{opacity:1}87%,100%{opacity:0}}
```

**The sequence:**
1. A pen draws the square and "DP" fades in.
2. A yellow highlighter swipes in, then wipes out.
3. The box widens and `cargo build▌` types.
4. `✓ Finished DP` appears.
5. The box shrinks and the pen erases the square.

The SVG square is swapped for the CSS border while the box is wide, so the stroke never stretches.

**Reduced motion:** static "DP" in a drawn square.

### 7.2 Code banner typewriter (client component)
**The card:**
- `--sheet` background, `1.5px solid var(--ink)` border, `box-shadow: 5px 5px 0 var(--ink)`, rotated −1°.
- **Title bar:** padding 7px 14px, bottom border, mono 12px, coloured `--muted`. It shows three 10px circles (two outlined, the third filled `#FFE14D`), then `src/<file>`, and on the right, coloured `--faint`, the counter `n / 6`.
- **Code area:** mono 15px, line-height 24px, fixed height 120px (5 lines), width 470px (max 100%), padding `12px 16px 14px 14px`.
- **Line numbers:** a 2.2em column, coloured `--faint`.
- **Cursor:** a blinking 0.55em×1.1em `--ink` block at the typing position (blink 1s, steps(1)).

**Syntax colours:**

| Kind | Style |
|---|---|
| keyword `fn let mut loop match while` | `--red`, weight 500 |
| function call `\w+(?=\()` | `--accent` |
| macro `\w+!` | `--accent`, weight 500 |
| string | `--check` |
| number / `u64::MAX` | `--red` |
| comment | `--faint`, italic |

**Snippets** (exact text, in order; they loop forever):
```rust
// 1  ownership.rs
fn main() {
    let love = "Solana";
    let me = love; // moved
    println!("I don't own anything anymore.");
}
// 2  debugging.rs
fn main() {
    loop { code(); debug();
        panic!("Why is this not working?"); }
}
// 3  solana_dev.rs
fn main() {
    let (balance, bugs) = (0, u64::MAX);
    println!("{bugs} bugs, {balance} SOL");
}
// 4  main.rs   ← the page loads on this one, already fully typed
fn main() {
    let career = "Solana Developer";
    loop { learn(); build(); ship(); debug(); }
}
// 5  chaos.rs
fn main() { match my_life() {
    Ok(_) => println!("Shipped!"),
    Err(_) => panic!("Works on my machine"),
} }
// 6  balance.rs
fn main() {
    let mut balance = 0;
    while balance == 0 { build_on_solana(); }
}
```

**Timing:**
- The page starts on snippet 4, fully typed, and holds.
- Each tick is **55ms**.
- **Type:** +1 character per tick, with newlines counted as 1 character.
- **Hold:** 70 ticks (≈3.9s).
- **Erase:** −2 characters per tick.
- Then move to the next snippet and type again.
- Untyped lines still show their line numbers.

**Accessibility:** the code area is `aria-hidden`. A visually hidden sentence describes it: "fn main() loops through learn, build, ship and debug: a rotating set of joke Rust snippets."

**Reduced motion:** no typing; switch whole snippets every 5s.

### 7.3 ProofCard (winners screenshot preview)
**Card:**
- Absolute, `z-index: 30`, width 440px (max 86vw).
- `--sheet` background, `1.5px solid var(--ink)` border, padding `10px 10px 8px`, `box-shadow: 6px 6px 0 rgba(0,0,0,.18)`.
- A yellow tape strip at the top: 90×22, `rgba(255,225,77,.85)`, rotated −4°.

**Content:**
- `/images/winners-marked.jpg`
- A caption row: "Solana Fall School · winners" in mono 11px, coloured `--muted`, and "that's me! ↑ · click to open" in Caveat 22px, coloured `--red`.

**Behaviour:**
- Hidden by default (`opacity: 0; visibility: hidden; translateY(8px) rotate(-1.5deg)`).
- On hover or `:focus-within` of its trigger, it fades in to `translateY(0) rotate(-1.5deg)` over 180–220ms.
- Under the Winner sticker it sits at `top: 134px; right: 0`.

### 7.4 Winner sticker and confetti
**Sticker:**
- A `<button>`, 124px circle, coral `#FF5A4E` background, `2px solid #111111` border, `box-shadow: 3px 3px 0 #111111`, rotated 12°.
- Gochi Hand 20px, line-height 1.05, `#111111` text: "Fall School / 2026 / WINNER!".
- `aria-label="Fall School 2026 winner. Open the winners announcement"`.

**Hover or focus:** shows the ProofCard.

**Click:**
1. A confetti burst: 14 particles from the sticker centre, cycling **medal / fire / moneywings** emoji at sizes 30–40px. They're spread evenly around a circle with ±0.2rad jitter, a distance of 110–190px and a spin of −200…200°.
2. The lightbox opens on the winners image after **700ms**.
3. The confetti is removed at 1000ms.

```css
@keyframes burst{0%{opacity:1;transform:translate(0,0) scale(.3) rotate(0)}70%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1) rotate(var(--r))}}
/* 950ms cubic-bezier(.15,.7,.3,1), stagger 12ms per particle */
```

**Reduced motion:** no confetti; open the lightbox immediately.

### 7.5 Lightbox (one global viewer)
**Layout:**
- A fixed, full-screen `role="dialog"` with `aria-modal`, z-index 200, padding 24px.
- **Backdrop:** a full-cover `<button aria-label="Close viewer">` with `rgba(15,15,13,.88)` and `cursor: zoom-out`.
- **Frame:** a `figure`, width `min(900px, 100%)`, max-height `calc(100vh - 48px)`, `#FBFAF6` background, `1px solid #111` border, padding `10px 10px 8px`, `box-shadow: 8px 10px 0 rgba(0,0,0,.35)`, with a 110×26 yellow tape strip on top.

**Media:**
- Images use `object-fit: contain` and `max-height: calc(100vh - 160px)` on a `#111` background.
- Videos get `controls autoplay playsinline` (with sound available).

**Caption row:**
- **Left:** the caption in Caveat 24px `#E0482F`, with "← → to browse · esc to close" under it in mono 11px `#555`.
- **Right:** `←` button · `"<Group> · n / N"` (mono 13px) · `→` button · a yellow **✕ close** button. All buttons are at least 44×40.

**Numbering is per group:** ←/→ cycle within the current group only and wrap around.

**Keyboard:**
- Focus moves to the dialog on open.
- **ArrowLeft/Right:** browse, ignored while a `<video>` element has focus.
- **Escape:** closes.
- On close, return focus to the trigger.

**Items** (the group is the label shown in the counter):

| Group | # | Media | Caption | Alt |
|---|---|---|---|---|
| VFX | 1 | video `/media/vfx/lokt.mp4` (poster `lokt-poster.jpg`) | LOKT — wear it, track it | LOKT product animation: a purple wearable crypto device spinning in 3D |
| VFX | 2 | `/media/vfx/lokt-lavender.jpg` | LOKT render · lavender | 3D render of the LOKT device in lavender |
| VFX | 3 | `/media/vfx/lokt-graphite.jpg` | LOKT render · graphite | 3D render of the LOKT device in graphite |
| VFX | 4 | `/media/vfx/perfume-chrome.jpg` | Perfume bottle · chrome cap | 3D render of a dark glass perfume bottle with a chrome cap |
| VFX | 5 | `/media/vfx/perfume-black.jpg` | Perfume bottle · black cap | 3D render of the perfume bottle with a black cap |
| Memecoin | 1 | `/media/memecoin/wallet.jpg` | Wallet · +205.98% | Wallet balance of $657.21, up $442.42 (+205.98%) |
| Memecoin | 2 | `/media/memecoin/pnl-chart.jpg` | Realized PnL | Realized PnL chart for SOL trades over time |
| Memecoin | 3 | `/media/memecoin/pnl-list.jpg` | Top trades by PnL | Top trades by PnL, best +$151.4 (+167.8%) |
| Travis Scott | 1 | `/media/concert/circus-maximus.jpg` | Circus Maximus | Crowd filming the Circus Maximus screen in red light |
| Travis Scott | 2 | `/media/concert/big-screen.jpg` | Travis Scott on the big screen | Travis Scott on the big screen in blue light above the crowd |
| Travis Scott | 3 | video `/media/concert/crowd-clip.mp4` (poster) | Live from the crowd | Clip from the Travis Scott show: the stage in smoke and lights |
| Fall School | 1 | `/images/winners-marked.jpg` | Solana Fall School · winners | Solana Fall School winners announcement, with Fundra (Dweet Parikh) circled |

### 7.6 TechWord: logo pop on hover
**Wrapper:** a `position: relative; cursor: default` span containing a `.lg-pop`.

**The pop card:**
- Absolute, centred above (`bottom: calc(100% + 12px)`), with 8px padding and gap.
- White `#FFFFFF` background in both themes, `1.5px solid var(--ink)` border, `box-shadow: 3px 3px 0 rgba(0,0,0,.18)`, z-index 60.
- A yellow tape `::before` strip (34×14, rotated 4°).
- Logos are 44×44 `contain`.
- **Animation:** hidden by default with `translate(-50%,6px) rotate(-3deg)`. On hover it fades to `translate(-50%,0) rotate(-3deg)` over 160–200ms.
- **Accessibility:** `aria-hidden` (decorative).

**Where it applies:**
- The 4 words in the Info grid (Full-stack shows 5 logos).
- **Every Project and Experience tag whose name has a logo:** Rust, Anchor, TypeScript, Solana, React, Next.js, Node.js, Bun, WebRTC, SQL.
- **Not** in the Stack section.

### 7.7 PhotoPile: stacked taped photos that fan out on hover
**Container:** `position: relative`, `tabindex=0`, with an `aria-label` such as "VFX and animation work. Hover or focus to fan the photos out.". Heights: VFX 270px, Memecoin 250px, Travis 210px.

**Each item:**
- A `figure`, absolute at `left: 50%; top: 22px`, `margin-left: -(w+12)/2`.
- `#FBFAF6` frame (paper-white in both themes), `1px solid #161616` border, 6px padding, `box-shadow: 4px 5px 0 rgba(0,0,0,.18)`, `transform-origin: 50% 90%`.
- A 60×20 tape strip at `top: -11px; left: 34%`, rotated −4°, in one of the marker colours at 90% alpha.
- `z-index` equal to its index + 1, and a `transition-delay` of `index*35ms`.
- **Stacked state:** `translate(var(--sx),var(--sy)) rotate(var(--sr))`.
- **Hover / `:focus-within`:** `translate(var(--x),var(--y)) rotate(var(--r)) scale(1.06)` over 420ms `cubic-bezier(.2,.8,.2,1)`. The parent card gets `z-index: 20` while hovered so the fanned photos overlap their neighbours.
- **Click target:** each item wraps its media in a `<button aria-label="Open …">` (`cursor: zoom-in`) that opens the lightbox at that item.
- **Videos inside piles** autoplay `muted loop playsinline`. The **concert clip** is portrait, so crop it in the pile with `aspect-ratio: 16/9; object-fit: cover; object-position: center 55%`.

**Values** (width w in px; sx/sy/sr = stacked; x/y/r = fanned):

| Pile | Item | w | sx | sy | sr | x | y | r | tape | caption |
|---|---|---|---|---|---|---|---|---|---|---|
| VFX | lokt.mp4 | 170 | −5 | 2 | −4° | −108 | 16 | −14° | yellow | `LOKT ▶` |
| VFX | lokt-lavender | 145 | 10 | −4 | 5° | −54 | 4 | −7° | pink | |
| VFX | lokt-graphite | 130 | −12 | 10 | −7° | 0 | −8 | 0° | mint | |
| VFX | perfume-chrome | 185 | 12 | 40 | 6° | 54 | 4 | 7° | blue | |
| VFX | perfume-black | 185 | 0 | 32 | −2° | 108 | 16 | 14° | orange | `lookdev` |
| Memecoin | wallet | 210 | −8 | 4 | −5° | −84 | 4 | −9° | yellow | |
| Memecoin | pnl-chart | 235 | 10 | 56 | 4° | 0 | −8 | 0° | blue | |
| Memecoin | pnl-list | 115 | 2 | 0 | −2° | 84 | 4 | 9° | pink | |
| Travis | circus-maximus | 210 | −10 | 6 | −5° | −84 | 4 | −9° | yellow | |
| Travis | big-screen | 210 | 12 | −2 | 4° | 0 | −8 | 0° | blue | |
| Travis | crowd-clip.mp4 | 210 | 0 | 14 | −1.5° | 84 | 4 | 9° | orange | `live ▶` |

Captions are mono 11px, coloured `#555`, with `padding-top: 5px`. **Reduced motion:** no transition.

### 7.8 Emoji stickers (margins)
**Style:** plain `<img>` with a die-cut outline that follows the theme:
```css
.emo{transform:rotate(var(--rot));transition:transform 220ms cubic-bezier(.2,.8,.2,1);
 filter:drop-shadow(1.5px 0 0 var(--edge)) drop-shadow(-1.5px 0 0 var(--edge)) drop-shadow(0 1.5px 0 var(--edge)) drop-shadow(0 -1.5px 0 var(--edge)) drop-shadow(2px 3px 0 rgba(0,0,0,.16))}
.emo:hover{transform:rotate(calc(var(--rot) * -1)) scale(1.15)}
```
Placements are in §8.4.

### 7.9 Sticker gun (click the empty paper)
**Layers:**
- `PaperBackground` renders a full-page `<button class="gun">` behind the sheet (`position: absolute; inset: 0; z-index: 0; background: transparent; cursor: copy`), with `aria-label="Slap a random emoji sticker onto the page margin"`.
- Above it, a `pointer-events: none` layer (z-index 1) renders the stickers.
- The sheet is z-index 2, so clicks on the sheet never trigger the gun.

**On click:**
- Pick a random emoji from the 23 sticker emoji.
- Place it at the click point (`nativeEvent.offsetX/Y`, centred, 62×62) with a random rotation of −22…22°.
- Keep only the latest **40**.
- If the click came from the keyboard (offset 0,0), place it at a random spot in the left margin.

**Animation:**
```css
.slap{animation:slap 380ms cubic-bezier(.2,1.6,.4,1) both}
@keyframes slap{0%{opacity:0;transform:rotate(calc(var(--rot) - 25deg)) scale(1.9)}60%{opacity:1;transform:rotate(var(--rot)) scale(.9)}100%{transform:rotate(var(--rot)) scale(1)}}
```
Stickers use the same `--edge` outline as `.emo`.

**Reset button:** while stickers exist, a fixed button sits at `left: 20px; bottom: 20px` (z 150): **"↺ peel off N stickers"** ("1 sticker" when singular). It uses Caveat 24px on yellow, `1.5px solid #111`, `box-shadow: 3px 3px 0 #111`, rotated −2°, min-height 44px. Clicking it clears all stickers.

**Hint note:** see §8.1.

### 7.10 RunnerTrack (footer)
**Track:** a block below the email: margin-top 34px, full width, height 78px, a 2px dashed `--tag` bottom border, `overflow: hidden`, `aria-hidden`. Inside:
- `lotus.png` (50×50) sitting at `left: 64%; bottom: 2px`.
- Above the lotus, "rest mode ↓" in Caveat 20px, coloured `--muted`, rotated −3°.
- `runner.png` (54×54) in a wrapper:
```css
.run{animation:run 8s linear infinite} @keyframes run{0%{left:-70px}100%{left:calc(100% + 20px)}}
.run-bob{animation:bob 380ms ease-in-out infinite alternate} @keyframes bob{to{transform:translateY(-5px)}}
```
The runner (z 2) passes in front of the lotus (z 1).

**Reduced motion:** the runner stands still at `left: 20%`.

### 7.11 Theme toggle (moons)
**Button:** 44×44, `1.5px solid var(--ink)` border, transparent background, `aria-label` "Switch to dark mode" or "Switch to light mode".

**Icon:** two stacked 28×28 images with `backface-visibility: hidden` and a 120px perspective:
- **Light mode:** `fullmoon.png` (yellow face) visible.
- **Dark mode:** `newmoon.png` (dark face) visible.

**Switching:** the visible face goes from `rotateY(180deg)` to `0deg` over 420ms `cubic-bezier(.2,.8,.2,1)` with an opacity crossfade, like flipping a card. Guard against a hydration mismatch with a mounted flag.

## 8. Margin decorations (hidden below 1400px)

All of these are absolutely positioned **relative to their section**:
- **Left side:** `right: calc(100% + Npx)`.
- **Right side:** `left: calc(100% + Npx)`.

All are decorative (`aria-hidden`) except where noted.

### 8.1 Handwritten notes
| Where | Side | Position | Text | Style |
|---|---|---|---|---|
| Sheet (frame-relative) | right | `right: -278px; top: 292px; width: 250px` | ← that's me,<br>rust brain, TS hands | Caveat 33px, `--accent`, −5° |
| Sheet | left | `left: -238px; top: 712px; width: 210px` | the honest<br>version → | Caveat 33px, `--red`, −4° |
| Sheet | left | `right: calc(100% + 64px); top: 492px; width: 210px` | psst… click the empty<br>paper for stickers | Caveat 26px, `--red`, −6° (no arrow) |
| Projects | right | `left: calc(100% + 80px); top: calc(50% + 36px); translateY(-50%) rotate(-4deg); width: 200px` | code's open,<br>go poke around | Caveat 35px, `--accent` |
| Off the clock | left | `right: calc(100% + 10px); top: 50%; translateY(-50%)` | side questing: / **MAX** + double underline + loopy arrow | see below |

**Side questing note:**
- **Layout:** a column with `align-items: flex-end`, coloured `--red`.
- **Label block:** rotated −7°, centred, with `margin-right: 46px`:
  - "side questing:" in Caveat 32px.
  - "MAX" in Caveat 56px/700.
  - A 106×15 double-underline SVG (viewBox 0 0 86 12, stroke 2.6): `M3 5 C20 2 40 8 58 4 S80 3 83 5` and `M8 10 C26 7 48 11 78 8`.
- **Arrow:** an SVG at 136×92 (viewBox 0 0 112 76, stroke 2.4, round):
  - Loop: `M4 58 C14 30 34 70 42 44 C48 22 66 24 62 42 C58 58 40 50 52 34 C64 20 84 34 104 38`
  - Head: `M92 28 L105 38 L91 47`

### 8.2 Projects brace
- An SVG at `left: calc(100% + 16px); top: 92px; height: calc(100% - 108px); width: 52px`, with viewBox `0 0 40 400`, `preserveAspectRatio="none"`, `vector-effect: non-scaling-stroke`, stroke `--accent` at 3.2px, round caps.
- Path: `M3 3 C21 4 19 22 19 62 L19 168 C19 190 25 197 37 200 C25 203 19 210 19 232 L19 338 C19 378 21 396 3 397`

### 8.3 Stack logo stickers (taped cards)
**Card:** white `#FFFFFF`, padding 6px, `1.5px solid #161616` border, `box-shadow: 3px 3px 0 rgba(0,0,0,.16)`. A 30×13 tape strip sits at the top centre, rotated by −rot/2. The logo is `contain`.

| Logo | Side | Offset | Top | Size | Rot | Tape |
|---|---|---|---|---|---|---|
| rust | L | 150 | 36 | 62 | −8° | yellow |
| anchor | L | 48 | 118 | 54 | 6° | blue |
| typescript | L | 128 | 212 | 50 | −4° | pink |
| bun | L | 40 | 282 | 58 | 9° | mint |
| sql | L | 150 | 350 | 66 | −3° | orange |
| solana | R | 56 | 24 | 50 | 7° | pink |
| react | R | 150 | 96 | 58 | −6° | yellow |
| next | R | 42 | 186 | 54 | −10° | mint |
| node | R | 136 | 262 | 66 | 5° | blue |
| webrtc | R | 54 | 340 | 50 | −7° | orange |

### 8.4 Emoji stickers (23, `.emo`, z-index 5)
Each row gives: emoji, side, offset in px from the sheet edge, top in px within the section, size in px and rotation.

| Section | Emoji | Side | Offset | Top | Size | Rot |
|---|---|---|---|---|---|---|
| Hero | technologist | L | 72 | 20 | 74 | −8° |
| Hero | nerd | L | 175 | 210 | 58 | 10° |
| Hero | **goat** | R | 150 | −6 | 68 | 6° |
| Bio | fire | L | 82 | 250 | 56 | −6° |
| Bio | pizza | R | 74 | 30 | 66 | 12° |
| Bio | beer | R | 172 | 230 | 62 | −9° |
| Projects | laptop | L | 84 | 40 | 72 | −5° |
| Projects | moneywings | L | 172 | 230 | 66 | 9° |
| Projects | moneybag | L | 76 | 420 | 64 | −11° |
| Experience | medal | L | 92 | 60 | 68 | 7° |
| Experience | runner | L | 172 | 340 | 66 | −4° |
| Experience | anger | R | 84 | 110 | 52 | 14° |
| Experience | skull | R | 172 | 300 | 58 | −10° |
| Experience | devil | R | 92 | 500 | 58 | 8° |
| Education | lifter | L | 142 | −4 | 68 | 5° |
| Education | rickshaw | R | 92 | 6 | 74 | −6° |
| Off the clock | moneymouth | L | 152 | 24 | 60 | −7° |
| Off the clock | slot | L | 96 | 560 | 68 | 6° |
| Off the clock | guitar | R | 80 | 34 | 76 | −14° |
| Off the clock | ticket | R | 170 | 260 | 72 | 8° |
| Off the clock | motorcycle | R | 74 | 470 | 74 | −5° |
| Footer | lotus | L | 110 | 30 | 72 | 4° |
| Footer | racecar | R | 88 | 56 | 78 | −6° |

**The goat's position is final. Do not move it.**

## 9. Light / dark mode
- **Switching:** both themes come purely from the §4 tokens.
- **Same in both themes:**
  - The marker colours, with dark text on them.
  - The white logo and pop cards.
  - The paper-white photo frames.
  - The black Fundra tile.
- **Emoji outlines:** they switch automatically through `--edge`.
- **Meta tags:** add `theme-color` for both schemes: light `#F5F4EF`, dark `#0F0F0D`.

## 10. Responsive
- **≥1400px:** the full layout with all margin decorations.
- **<1400px:** hide every margin decoration (notes, brace, logo stickers, emoji). The sticker gun still works on whatever paper is visible.
- **<760px:**
  - The code banner gets `height: auto; padding: 20px 12px 76px`, and the code area scrolls horizontally if needed.
  - The Info grid becomes one column.
  - Stack rows stack with the label above the chips.
  - The hero photo shrinks to 112px with a −48px overlap.
  - The h1 becomes 36px.
  - The Off the clock grid becomes 1–2 columns.
  - The ProofCard max-width is 86vw.
- **No horizontal page scroll at 360px.**

## 11. Accessibility
- **Landmarks:** `header`, `nav`, `main`, `section` (with `aria-labelledby` pointing at its h2) and `footer`. Add a "Skip to content" link.
- **Interactive elements:** every one is a real `<a>` or `<button>` with a visible focus style (2px `--accent` outline).
- **Hover-only reveals** (ProofCard, PhotoPile, TechWord) also open on `:focus-within`.
- **Lightbox:** focus is trapped in the dialog while it's open and returned to the trigger on close.
- **Contrast:** all text meets WCAG AA in both themes.
- **External links:** `target="_blank" rel="noopener noreferrer"` plus a visually hidden "(opens in new tab)".
- **Reduced motion:** a full reduced-motion path as specified in each §7 item.

## 12. SEO
- **Title:** "Dweet Parikh — Solana Program Engineer"
- **Description:** "Solana developer writing Rust, Anchor and TypeScript. Top 5 and Demo Day winner at Solana Fall School 2026 with Fundra."
- **Social cards:** Open Graph and Twitter tags, with `twitter:creator` = `@DweetParikh`.
- **`opengraph-image.tsx`:** a 1200×630 image of the graph-paper background with:
  - "Dweet Parikh" in large Geist.
  - "Solana Program Engineer." in mono.
  - A yellow highlighter strip behind "Top 5 · Solana Fall School 2026".
- **Crawling:** `robots.txt` and `sitemap.xml` through the App Router conventions.

## 13. Acceptance checklist
At the end, report each item as pass or fail:
- [ ] Sections appear in the §5 order, and the copy matches this file word for word
- [ ] DP logo: the 7s loop runs smoothly, and the border never stretches while the box is wide
- [ ] Code banner: starts on `main.rs`, cycles all 6 snippets at 55ms/char, holds ≈3.9s, and the card size never changes
- [ ] Winner sticker: hover shows the proof card; click shows confetti, then the lightbox at 700ms
- [ ] "Top 5": hover shows the proof card; click opens the lightbox (no confetti)
- [ ] Lightbox: per-group counter, ←/→ wrap within the group, Esc closes, focus is trapped and restored
- [ ] Photo piles fan out on hover and focus, each item opens in the lightbox, and the concert clip is cropped 16:9 in the pile
- [ ] Logo pops work on the Info line, Projects tags and Experience tags, and **not** in Stack
- [ ] Sticker gun: clicking the paper slaps a random emoji, keeps the latest 40, and the reset button clears them
- [ ] Theme toggle flips full moon ↔ new moon, with no theme flash on reload
- [ ] Emoji outlines are black in light mode and white in dark mode; the goat is exactly where §8.4 says
- [ ] The runner loops across the footer track past the lotus
- [ ] All margin decorations hide below 1400px, and there's no horizontal scroll at 360px
- [ ] `prefers-reduced-motion` disables all motion as specified
- [ ] Lighthouse scores of 95 or more on all four categories, and `pnpm build` passes with no type or lint errors

## 14. TODOs for me (list these at the end)
- Replace the three `code ↗` links with real repo URLs.
- Fill in the concert city in the ticket strip (`[CITY]`).
- Confirm Baska's tech tags (currently Rust, Anchor, Solana, TypeScript, Next.js).
- Add a BundleFi demo link if one exists.
- **Emoji licensing:** the emoji images are Apple's artwork, which Apple doesn't license for website use. Before going live, swap `public/emoji/*` for an open set (Google Noto Emoji, Twemoji or OpenMoji) using the same file names.
