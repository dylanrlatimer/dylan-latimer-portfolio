# Card Kit — Authoring Guide

Portable UI mock cards for portfolio case studies. All card code lives under `src/card-kit/` and must be copy-pasteable between codebases.

The kit supports two exhibit types:

| Kind     | Shell       | Used on                       | Props                         |
| -------- | ----------- | ----------------------------- | ----------------------------- |
| **3D**   | `Shell3D`   | Feature detail timelines      | `animateIn`, `borderUnlocked` |
| **Mini** | `ShellFlat` | Homepage feature teasers | `animateIn`                   |

Both kinds share primitives, icons, themes, `mockData.ts`, and the same import rules. Only the shell and config differ.

Equivox 3D cards and homepage teasers live in card-kit. Use `src/card-kit/` as the source of truth for all card work.

## Quick notes for setup

**Bootstrapping card-kit in a source codebase (first time)**

Copy from portfolio → source app:

- `src/card-kit/` (the whole folder, or at minimum `core/`, `primitives/`, `themes/`, `projects/`, `dev/`, `manifest.ts`, `README.md`)
- `src/app/dev/card-kit/` (the two route files — index + `[project]/[card]`)
- Wire `@/card-kit` in tsconfig paths if needed (portfolio already has this)
- ESLint `no-restricted-imports` on `card-kit/**` if you want the same guardrails

Run dev, hit `/dev/card-kit`. Should work immediately.

**Building a new 3D card (in source app)**

1. Copy a similar card folder into `card-kit/cards/{project}/{CardName}/`
2. Edit away, register in `manifest.ts` with `kind: '3d'`
3. Preview at `/dev/card-kit/{project}/{card-id}` — tweak `config.ts` until it looks right
4. Done = preview looks good with both toggles on/off, no overflow

**Building a new mini card (in source app)**

1. Copy a similar mini card folder (or a related 3D card's sections/mockData)
2. Create `{Name}CardMini.tsx` using `ShellFlat` + `miniConfig.ts`
3. Register in `manifest.ts` with `kind: 'mini'` and optional `featureSlug`
4. Preview at `/dev/card-kit/{project}/{card-id}` — toggle `animateIn`
5. Done = content fits the frame at mobile / tablet / desktop, entrance animates correctly

**Bringing it back to portfolio**

Copy **only** what changed:

| What            | Where in portfolio                                           |
| --------------- | ------------------------------------------------------------ |
| The card folder | `src/card-kit/cards/{project}/{CardName}/`                   |
| New icons       | `src/card-kit/icons/{project}/`                              |
| New primitives  | `src/card-kit/primitives/`                                   |
| Theme tweaks    | `src/card-kit/themes/{project}.css` or `equivox-layouts.css` |
| Manifest entry  | add a line in `src/card-kit/manifest.ts`                     |

Then in portfolio:

1. Preview again at `/dev/card-kit/...` (sanity check)
2. **3D cards:** import in the relevant feature page timeline (`Card:` slot)
3. **Mini cards:** import in the homepage Equivox teaser slot (or other host preview)
4. Don't copy feature pages, timeline components, or hooks from the source app — those stay host-specific

**What never crosses the boundary**

- `src/features/` anything
- `src/app/` routes (except the dev preview routes, which are copy-once infrastructure)
- Real app components, API calls, auth, etc.

The card is self-contained. If it only imports from `card-kit/` + react, you're good.

## Folder structure

```
card-kit/
├── core/
│   ├── contract.ts              # Card3DProps, CardMiniProps, configs
│   ├── shell/
│   │   ├── Shell3D.tsx          # Perspective, scale, gold border
│   │   ├── ShellFlat.tsx        # Aspect-ratio frame, entrance animation
│   │   ├── useBorderAngle.ts
│   │   └── useMiniLogicalFit.ts # Width-fill zoom for 3D-derived mini cards
│   └── styles/
│       ├── kit-root.css
│       ├── kit-primitives.css     # .card, .kit-miniature-frame, buttons, …
│       └── kit-mini-entrance.css  # assemble-in keyframes for mini cards
├── primitives/                    # GhostLines, MockAvatar, MockInput, ThreadlineCurve, …
├── themes/                        # Per-project palette + layout shells
├── icons/                         # Per-project SVG icons
├── projects/
│   └── shells.tsx                 # EquivoxShell3D, EquivoxShellFlat, AkubaShell3D, …
├── cards/
│   └── {project}/{CardName}/
│       ├── {Name}Card3D.tsx       # timeline exhibit (optional)
│       ├── {Name}CardMini.tsx     # landing teaser (optional)
│       ├── {Name}Card3D.module.css
│       ├── {Name}CardMini.module.css
│       ├── config.ts              # 3D geometry (Shell3D)
│       ├── miniConfig.ts          # flat frame tuning (ShellFlat)
│       ├── mockData.ts
│       └── {Name}Sections.tsx     # optional — shared between 3D and mini
├── manifest.ts
└── dev/                           # Preview harness (development only)
```

A card folder may contain a 3D card, a mini card, or both. They are sibling files, not a single component with a variant prop.

### When to share a folder vs use separate folders

| Situation                                                    | Folder strategy                                                        |
| ------------------------------------------------------------ | ---------------------------------------------------------------------- |
| Mini is a scaled-down version of a 3D card, sharing sections | Same folder — e.g. `ProposalSupport/` has both `Card3D` and `CardMini` |
| Mini is a composite teaser (feed + stock panel)              | Separate folder — e.g. `TimelineFeedTeaser/`                           |
| Mini has no 3D counterpart                                   | Separate folder named for what it depicts                              |

## Hard rules

1. **No imports outside `card-kit/`** except `react` / `react-dom`.
2. **No `next/image`, `next/link`, or app/feature imports.** Use `<img>` for images.
3. **Geometry lives in config files** — never inline shell tuning in JSX.
   - 3D: `config.ts` (`pageWidth`, `desktopScale`, `rotateTransform`, …)
   - Mini: `miniConfig.ts` (`aspectRatio`, `maxWidth`, `entranceDelay`, …)
4. **Use project shell wrappers** (`EquivoxShell3D`, `EquivoxShellFlat`, …) so cards don't repeat `theme`.
5. **Decorative only** — hardcoded data, `aria-hidden` on faux controls, `type="button"` on mock buttons.
6. **Register new cards** in `manifest.ts` with the correct `kind`.

## Contracts

### Shared host prop

```ts
export type CardKitHostProps = {
  animateIn?: boolean;
};
```

### 3D cards (`Card3DProps`)

```ts
export type Card3DProps = CardKitHostProps & {
  borderUnlocked?: boolean;
};
```

Used by timeline rows. `borderUnlocked` drives the gold border reveal as the progress rail unlocks each section.

### Mini cards (`CardMiniProps`)

```ts
export type CardMiniProps = CardKitHostProps;
```

Used by project landing feature card links. No `borderUnlocked` — flat cards have no gold border.

`ShellFlat` sets `data-animate-in` on its `.cardKitRoot` when `animateIn={true}`. Ghost lines and entrance animations key off this attribute. Host pages pass `animateIn={visible}` from scroll/intersection state — do not set `data-animate-in` on a parent wrapper.

## Card templates

### 3D card

```tsx
'use client';

import type { Card3DProps } from '../../../core/contract';
import { DemoShell3D } from '../../../projects/shells';
import { config } from './config';
import styles from './MyCard3D.module.css';

export default function MyCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  return (
    <DemoShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.content}>{/* mock UI */}</div>
    </DemoShell3D>
  );
}
```

### Mini card

```tsx
'use client';

import type { CardMiniProps } from '../../../core/contract';
import { DemoShellFlat } from '../../../projects/shells';
import { miniConfig } from './miniConfig';
import styles from './MyCardMini.module.css';

export default function MyCardMini({ animateIn = true }: CardMiniProps) {
  return (
    <DemoShellFlat {...miniConfig} animateIn={animateIn}>
      <div className={styles.content}>{/* mock UI */}</div>
    </DemoShellFlat>
  );
}
```

## Shells

### `Shell3D` — timeline exhibits

- CSS scale wrapper with responsive breakpoints (desktop / tablet / mobile)
- Perspective `rotateTransform` on desktop (disabled ≤1024px)
- Gold gradient border with `borderUnlocked` reveal + shimmer
- `ResizeObserver` for dynamic content height
- Optional `fitPageWidthBelow` for wide cards

### `ShellFlat` — landing teasers

- Fixed aspect-ratio frame (default 4:3, max 536×402px) via `.kit-miniature-frame`
- `animateIn` → sets `data-animate-in` on root for entrance + ghost-line animations
- No perspective, no gold border, no scale wrapper
- Mobile (≤575px): frame grows with content instead of fixed aspect ratio

Card-specific fit strategies stay in the card when the shell default isn't enough:

| Strategy                        | When                                               | Example                             |
| ------------------------------- | -------------------------------------------------- | ----------------------------------- |
| Clip inside frame               | Default — content authored at frame size           | Proposal, Discussion, Chart teasers |
| `useMiniLogicalFit`             | Mini is a **uniformly scaled** 3D sibling          | `ProposalSupport` → future `*CardMini` |
| CSS `zoom` / `transform: scale` | Dense content needs shrink-to-fit, no 3D sibling   | Timeline feed teaser                |
| `ResizeObserver` + `zoom`       | Complex multi-panel layout authored at frame width | Admin teaser                        |

Do not force these into `ShellFlat`. Extract reusable fit logic to `core/shell/` only when a second card needs it.

## Mini from 3D — implementation notes (read this first)

**Reference workflow:** scale a 3D sibling with `useMiniLogicalFit` + shared `{Name}Sections.tsx` + `{Name}Card3D.module.css`. See skeleton below.

When a mini card is a teaser for an existing 3D card, the goal is **visual parity** — same sections, same proportions, same UI elements — just smaller inside the flat frame. Do **not** hand-author a separate “compact” layout.

### What to reuse (always)

| Asset              | Source                                                                        |
| ------------------ | ----------------------------------------------------------------------------- |
| Section components | `{Name}Sections.tsx` — import the same mocks the 3D card uses                 |
| Layout CSS         | `{Name}Card3D.module.css` — import on the scaled canvas (see overrides below) |
| Mock data          | `mockData.ts`                                                                 |
| Logical width      | `config.pageWidth` → `MINI_LOGICAL_PAGE_WIDTH` in `miniConfig.ts`             |

**Do not** drop buttons, links, or rows to “fit” the frame. **Do not** rewrite seller/product/card sizes for mini. **Do not** create `{Name}CardMiniSections.tsx` unless the mini genuinely shows different content than the 3D card.

### Fit model — uniform zoom, slight scale-down when tall

```
scaleX = (shellInnerWidth  − 2 × MINI_FRAME_PADDING_PX) / config.pageWidth
scaleY = (shellInnerHeight − 2 × MINI_FRAME_PADDING_PX) / measuredContentHeight
zoom   = min(scaleX, scaleY)
```

Width-fill when content is short. When the 3D stack is taller than the frame, `scaleY` wins — content scales down a few percent, fits with natural dead space at the bottom, and side slack stays small (usually only a few px).

Do not fight this with `padding-bottom` on `.content` (invisible under clip) or aggressive compact layouts.

| Approach | Result |
| -------- | ------ |
| ✅ **`useMiniLogicalFit`** | Slight uniform scale-down when needed; bottom breathing room without clip hacks. |
| ❌ Width-only zoom | Bottom clips or prices hug the frame edge. |
| ❌ Hand-tuned compact layout | Breaks parity with the 3D card. |

### Padding

Frame inset: **`MINI_FRAME_PADDING_PX`** on `.scaleRoot` (16px). Pass the same value to `useMiniLogicalFit({ paddingPx })`.

Override 3D padding with **`.scaleRoot .content`** longhands (`padding-inline: 0`). Bare `.content` loses to the 3D module at equal specificity.

If the 3D `.content` uses `background: var(--kit-color-bg)`, set `.scaleRoot` to the same token and `.scaleRoot .content { background: transparent }` — otherwise you get a cream rectangle floating inside a white padded frame.

### File checklist (`{Name}CardMini`)

```
{Name}CardMini.tsx          # ShellFlat + useMiniLogicalFit + shared sections
{Name}CardMini.module.css   # .scaleRoot padding, .content spacing overrides only
miniConfig.ts               # MINI_LOGICAL_PAGE_WIDTH, MINI_FRAME_PADDING_PX, frame size
```

`{Name}CardMini.tsx` skeleton:

```tsx
const { shellRef, canvasRef } = useMiniLogicalFit({
  logicalPageWidth: MINI_LOGICAL_PAGE_WIDTH,
  paddingPx: MINI_FRAME_PADDING_PX,
});

<AkubaShellFlat {...miniConfig} animateIn={animateIn}>
  <div ref={shellRef} className={styles.scaleRoot} style={{ '--mini-frame-padding': `${MINI_FRAME_PADDING_PX}px` }}>
    <div ref={canvasRef} style={{ width: MINI_LOGICAL_PAGE_WIDTH }}>
      <div className={`${card3dStyles.content} ${styles.content}`}>{/* same section mocks as Card3D */}</div>
    </div>
  </div>
</AkubaShellFlat>;
```

### Verification (before calling it done)

Preview at `/dev/card-kit/{project}/{card-id}` and on the landing page miniature slot.

- [ ] Same sections and controls as the 3D card (nothing removed for “space”)
- [ ] Proportions match the 3D card at a glance (card aspect ratios, type scale, spacing rhythm)
- [ ] **No side letterboxing** inside the frame
- [ ] **~16px** uniform inset from frame border to content (tune `MINI_FRAME_PADDING_PX` if needed)
- [ ] Bottom of content (e.g. product prices) is **not clipped** — fix via mini vertical spacing, not height-cap zoom
- [ ] `animateIn` toggle works

### When this pattern does _not_ apply

Use a different fit strategy (see table above) when:

- The mini has **no 3D sibling** (e.g. composite feed + sidebar teaser)
- Content is authored at **frame width** already (Equivox admin-style panels) — measure and zoom the surface, don’t import a 760px logical canvas
- The layout is a single screen designed for the miniature frame, not a downscaled page mock

## Sharing content between 3D and mini

Three tiers of reuse:

1. **Always share:** `mockData.ts`, icons, primitives (`GhostLines`, `MockAvatar`)
2. **Share when obvious:** section components in `{Name}Sections.tsx` — import from both `Card3D` and `CardMini`
3. **Mini overrides only:** `{Name}CardMini.module.css` — frame padding, tighter vertical spacing, zero horizontal `padding-inline`. For 3D-derived minis, **import** `{Name}Card3D.module.css` on the scaled canvas and override in the mini module; do not fork duplicate layout rules.

```tsx
// {Name}CardMini.tsx — 3D sections + 3D CSS, mini-specific fit shell
<div className={`${card3dStyles.content} ${styles.content}`}>
  <FeaturedSellersSectionMock />
  <FeaturedProductsSectionMock />
</div>
```

For minis **without** a 3D sibling, keep layout CSS entirely in `{Name}CardMini.module.css` (see Proposals teaser pattern below).

## Pick your pattern (3D cards)

Copy the card that matches your UI shape. Full registry: `manifest.ts`.

| Pattern                               | Reference card                   | Notes                                       |
| ------------------------------------- | -------------------------------- | ------------------------------------------- |
| Simple single-surface card            | `HoldingsProofOfOwnership`       | `.card` + `.btn` primitives                 |
| Card with external integration chrome | `HoldingsPlaid`                  | Plain `<img>`, not `next/image`             |
| Animated scrolling exhibit            | `TimelinePosts`                  | `ResizeObserver`, `prefers-reduced-motion`  |
| Live-ticking data widget              | `CompanyRealtime`                | `setInterval` animation                     |
| Wide multi-section page               | `CompanyPage`                    | `*Sections.tsx`, `fitPageWidthBelow`        |
| Compact panel / list                  | `CompanyStockPanel`              | Smaller geometry                            |
| Multi-card layout (phase bar + grid)  | `ProposalSupport`                | Also a good mini card reference             |
| Form-heavy card                       | `ProposalDrafting`, `AuthSignUp` | `mockData.ts` + inputs                      |
| Discussion post shell                 | `DiscussionPolling`              | `mockPostCard card` + `equivox-layouts.css` |
| Nested thread tree                    | `DiscussionThreads`              | `ThreadlineCurve`, `ResizeObserver` eraser  |
| Settings / admin two-column           | `AuthSettings`, `AuthAdmin`      | Sidebar + content card                      |

## Pick your pattern (mini cards)

| Pattern                         | Reference                             | Notes                                                      |
| ------------------------------- | ------------------------------------- | ---------------------------------------------------------- |
| **Scaled-down 3D sibling**      | `ProposalSupport` → `ProposalsTeaser` | `useMiniLogicalFit` + shared sections/CSS                  |
| Single-screen UI                | `DiscussionsTeaser`                   | Post + thread tree                                         |
| SVG chart exhibit               | `MarketDataTeaser`                    | Chart reveal mask animation                                |
| External modal chrome           | `HoldingsTeaser` (Plaid)              | `<img>` for logos                                          |
| Composite layout                | `TimelineFeedTeaser`                  | Feed + stock panel, card-local zoom                        |
| Complex admin panel             | `AuthAdminTeaser`                     | Content at frame width, `ResizeObserver` zoom              |

Homepage Equivox teasers live in `card-kit/cards/equivox/*Teaser/`.

## Styling conventions

### Tokens

All styling uses `--kit-*` tokens scoped under `.cardKitRoot[data-theme='…']`. Do not use `--eqv1-*` or other legacy prefixes.

Mini frame tokens (per theme):

```css
--kit-miniature-aspect: 4 / 3;
--kit-miniature-max-width: 536px;
--kit-miniature-max-height: 402px;
```

Akuba may use different values — set them in `themes/akuba.css`.

Mini shell radius: use `border-radius: var(--kit-mini-shell-radius, var(--kit-radius-xl))` on `.cardWrapper` (do **not** define `--kit-mini-shell-radius` on `.cardKitRoot` — that blocks host overrides). When embedding frameless minis inside a sharp host frame (e.g. homepage `.featureFrame`), set `--kit-mini-shell-radius: 0` on the host.

### Module CSS

- Use `--kit-*` tokens from `themes/{project}.css` in card module CSS.
- Never import another card's `.module.css` (except during migration cleanup).

### `.card` vs `.kit-surface-card`

- **`.card`** — neutral mock surface. Use for discussion posts, settings panels, most in-shell UI.
- **`.kit-surface-card`** — deep elevated surface. Use for miniature-style chrome inside flat frames.

Discussion posts use `mockPostCard card` — **not** `kit-surface-card`.

### Kit primitives

Scoped under `.cardKitRoot` via `kit-primitives.css`:

- Frame: `.kit-miniature-frame`
- Surfaces: `.card`, `.card-alt`, `.kit-surface-card`
- Buttons: `.btn`, `.btnNeutral`, `.btnHollow`, `.btnGradient`, `.btnStandardIcon`
- Text: `.gradientTextLink`, `.kit-gradient-text`

`GhostLines` animates when an ancestor has `data-animate-in="true"`. `ShellFlat` sets this from the `animateIn` prop.

### Discussion / post layout classes

From `themes/equivox-layouts.css` (loaded by both shells):

- Post shell: `.mockPostCard`, `.mockHeaderRow`, `.mockPostActions`
- Threads: `.equivoxThreadList`, `.equivoxThreadWrapper`, `.equivoxReplyGroup`
- Composer: `.kit-start-thread-pill`

### Complex cards

Split large cards into `{Name}Sections.tsx`. Keep `mockData.ts` for all hardcoded content. The main card file should compose sections and pass config to the shell.

### Animation / measurement

Keep exhibit logic in the card component when needed:

- `ResizeObserver` for thread-line erasers
- `prefers-reduced-motion` for scroll loops
- `setInterval` for live ticks
- `useMiniLogicalFit` for 3D-derived mini cards (width-fill zoom)
- `ResizeObserver` + `zoom` for admin-style panels authored at frame width

## Manifest

Each entry includes a `kind`:

```ts
{ id: 'proposal-support', kind: '3d', label: 'Proposals — Support', component: ProposalSupportCard3D }
{ id: 'proposals-teaser', kind: 'mini', featureSlug: 'proposals', label: 'Proposals Teaser', component: ProposalsTeaserCardMini }
```

`featureSlug` links a mini card to a project feature slug for host wiring. Optional but recommended for landing page cards.

## Preview

Index: `/dev/card-kit` — individual cards: `/dev/card-kit/{project}/{card-id}`.

- **3D cards:** toggle `animateIn` and `borderUnlocked`
- **Mini cards:** toggle `animateIn` only

Development only — returns 404 in production.

## Done checklist

### All cards

- [ ] All imports resolve within `card-kit/`
- [ ] Card registered in `manifest.ts` with correct `kind`
- [ ] No `next/image` usage
- [ ] No horizontal overflow at mobile / tablet / desktop
- [ ] Hardcoded mock data only, faux controls are `aria-hidden`

### 3D cards

- [ ] `config.ts` geometry verified in preview
- [ ] `animateIn` / `borderUnlocked` toggles behave correctly
- [ ] Post/discussion cards use `.card`, not `.kit-surface-card`, unless intentional

### Mini cards

- [ ] `miniConfig.ts` frame verified in preview
- [ ] `animateIn` toggle triggers entrance + ghost-line animations
- [ ] Content fits frame (or card-local fit strategy documented)
- [ ] **3D-derived mini:** see [Mini from 3D — implementation notes](#mini-from-3d--implementation-notes-read-this-first) checklist
- [ ] `featureSlug` set in manifest when used on a landing page

## See also

- `INTEGRATION.md` — wiring cards into portfolio feature pages
- `docs/conclusions/3d-card-kit-workflow.md` — original architecture rationale (historical)
