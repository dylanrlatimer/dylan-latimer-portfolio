# Card Kit — Portfolio Integration

How to wire card-kit cards into portfolio feature pages. Integration happens in `src/features/{project}/` — never inside card-kit.

## Importing cards

```tsx
import ProposalSupportCard3D from '@/card-kit/cards/equivox/ProposalSupport/ProposalSupportCard3D';
import ProposalsTeaserCardMini from '@/card-kit/cards/equivox/ProposalsTeaser/ProposalsTeaserCardMini';
```

## Two integration surfaces

| Card kind                 | Where it goes              | Host component        |
| ------------------------- | -------------------------- | --------------------- |
| **3D** (`kind: '3d'`)     | Feature detail timelines   | Timeline `Card:` slot |
| **Mini** (`kind: 'mini'`) | Homepage feature previews  | Teaser slot + `animateIn` prop |

Both receive `animateIn` from the host's scroll/intersection visibility state.

Project landing pages (`/equivox/v1`, `/akuba`) use a text-based system index — not mini card slots.

---

## 3D cards — timeline integration

Cards must accept `Card3DProps`:

```ts
type Card3DProps = {
  animateIn?: boolean;
  borderUnlocked?: boolean;
};
```

Wire into timeline sections:

```tsx
const sections: TimelineSection[] = [
  {
    id: 'example',
    title: 'Example',
    Card: ProposalSupportCard3D,
    reverse: false,
    triggerThreshold: 0.45,
    triggerRootMargin: '0px 0px -10% 0px',
    content: <p>…</p>,
  },
];
```

`TimelineRow` passes props from scroll state:

- `animateIn={cardVisible}` — card entered viewport
- `borderUnlocked={isUnlocked}` — progress rail dot reached this section

Cards are wrapped in `EquivoxV1CardSpotlight` (ambient glow) and marked `inert` for accessibility.

---

## Mini cards — homepage teaser integration

Cards must accept `CardMiniProps`:

```ts
type CardMiniProps = {
  animateIn?: boolean;
};
```

Wire into the homepage Equivox featured section (or any teaser slot):

```tsx
import ProposalsTeaserCardMini from '@/card-kit/cards/equivox/ProposalsTeaser/ProposalsTeaserCardMini';
import EquivoxV1CardSpotlight from '@/features/equivox/components/v1/feature-page/EquivoxV1CardSpotlight';
import { useRevealVisible } from '@/common/reveal';

function TeaserSlot({ Card }: { Card: ComponentType<CardMiniProps> }) {
  const { ref, visible } = useRevealVisible({ threshold: 0 });

  return (
    <div ref={ref} inert>
      <EquivoxV1CardSpotlight>
        <Card animateIn={visible} />
      </EquivoxV1CardSpotlight>
    </div>
  );
}
```

**Pass `animateIn` as a prop** — do not rely on a parent wrapper alone. `ShellFlat` sets `data-animate-in` on its own root when `animateIn={true}`, which drives frame entrance and ghost-line animations inside the card.

### Teaser slot CSS

Host CSS can reference kit frame tokens:

```css
.featureFrame {
  width: var(--kit-miniature-max-width, 536px);
  max-width: 100%;
}
```

Set `--kit-miniature-max-width` in the project theme file (`themes/equivox.css`). Host CSS should not use legacy `--eqv1-miniature-*` vars.

### Manifest helper (optional)

Mini cards can declare a `featureSlug` in `manifest.ts`. A helper can resolve slug → component:

```ts
import { getCardKitMiniByFeatureSlug } from '@/card-kit/manifest';

const entry = getCardKitMiniByFeatureSlug('equivox', 'proposals');
```

Use explicit imports in host pages if you prefer — the helper is optional sugar.

---

## Safe to edit

| Location                          | Safe?                                 |
| --------------------------------- | ------------------------------------- |
| `card-kit/cards/**/config.ts`     | ✅ 3D geometry tuning                 |
| `card-kit/cards/**/miniConfig.ts` | ✅ Mini frame tuning                  |
| `card-kit/primitives/`            | ✅ When adding shared mock atoms      |
| `card-kit/icons/{project}/`       | ✅ Project icons                      |
| `card-kit/themes/{project}.css`   | ✅ Project palette + miniature tokens |
| `card-kit/cards/**/*.tsx` body    | ⚠️ Only during initial authoring      |
| `card-kit/core/`                  | ❌ Unless fixing kit infrastructure   |

---

## Config reference

### 3D geometry (`config.ts`)

| Field               | Purpose                                                        |
| ------------------- | -------------------------------------------------------------- |
| `pageWidth`         | Logical mock UI width before CSS scale                         |
| `frameHeight`       | Initial height hint; shell measures content and overrides      |
| `desktopScale`      | Scale factor on desktop                                        |
| `rotateTransform`   | 3D rotation on desktop (disabled ≤1024px)                      |
| `fitPageWidthBelow` | Shrink logical width when container is narrower than this (px) |

### Mini frame (`miniConfig.ts`)

| Field           | Purpose                    | Default   |
| --------------- | -------------------------- | --------- |
| `aspectRatio`   | Frame aspect ratio         | `'4 / 3'` |
| `maxWidth`      | Max frame width (px)       | `536`     |
| `maxHeight`     | Max frame height (px)      | `402`     |
| `entranceDelay` | Stagger entrance animation | `'none'`  |

**3D-derived minis** also export from `miniConfig.ts`:

| Constant                  | Purpose                                                        |
| ------------------------- | -------------------------------------------------------------- |
| `MINI_LOGICAL_PAGE_WIDTH` | Same as `config.pageWidth` — logical canvas before zoom        |
| `MINI_FRAME_PADDING_PX`   | Uniform inset between frame border and content (start at `16`) |

Use `useMiniLogicalFit` with both constants when the mini is a scaled-down 3D sibling. Full workflow: **README → [Mini from 3D — implementation notes](README.md#mini-from-3d--implementation-notes-read-this-first)**.

Per-theme defaults can also live in `themes/{project}.css` as `--kit-miniature-*` tokens.

---

## Transplant checklist (source → portfolio)

1. Copy `card-kit/cards/{project}/{CardName}/`
2. Copy any new `primitives/`, `icons/{project}/`, or `themes/{project}.css`
3. Register card in `manifest.ts` with correct `kind` (and `featureSlug` for minis)
4. Preview at `/dev/card-kit/{project}/{card}`
5. Wire into `features/{project}/`:
   - 3D → feature page timeline
   - Mini → homepage teaser slot (or other host preview)

---

## Preview route

Development only: `/dev/card-kit` — returns 404 in production.

- 3D cards: test `animateIn` + `borderUnlocked` toggles
- Mini cards: test `animateIn` toggle only

---

## Legacy mini-cards (completed)

The former `src/features/mini-cards/` folder has been removed. Homepage Equivox teasers now live in `card-kit/cards/equivox/*Teaser/`.
