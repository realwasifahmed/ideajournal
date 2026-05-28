# Design System — Idea Journal

**Philosophy:** *Simplest Effective Design*
- Every pixel must earn its place. No decoration without function.
- A non-technical user should never pause to understand what a button does.
- Elegance comes from restraint: consistent spacing, clear type hierarchy, and subtle color purpose.

**Influences:** Refactoring UI & Practical UI — specific values over abstract tokens, functional color, generous whitespace, and shadows that lift rather than darken.

---

## 1. Color Palette

**Rule:** No pure grays (`#999`, `#ccc`). All neutrals are desaturated cool tones. Every color has a job.

| Token | Hex | Usage |
|-------|-----|-------|
| **Background** | `#F8FAFC` | Page canvas. Never pure white. |
| **Surface** | `#FFFFFF` | Cards, modals, input backgrounds. |
| **Border** | `#E2E8F0` | Dividers, card borders, input borders. Lighter than background. |
| **Text Primary** | `#0F172A` | Headings, body text. Near-black with blue depth. |
| **Text Secondary** | `#475569` | Labels, descriptions, placeholders. |
| **Text Tertiary** | `#94A3B8` | Timestamps, disabled states, metadata keys. |
| **Brand** | `#4F46E5` | Primary actions, active states, links. |
| **Brand Hover** | `#4338CA` | Buttons pressed, links hovered. |
| **Brand Light** | `#EEF2FF` | Selected rows, light badges, focus rings. |
| **Success** | `#10B981` | Active status, positive feedback. |
| **Warning** | `#F59E0B` | Paused status, caution. |
| **Danger** | `#EF4444` | Destructive actions, dropped status (sparingly). |
| **Dropped** | `#64748B` | Dropped status — muted, not angry red. |

**Status Badge Colors**

| Status | Background | Text |
|--------|-----------|------|
| Active | `#ECFDF5` | `#047857` |
| Researching | `#EFF6FF` | `#1D4ED8` |
| Paused | `#FFFBEB` | `#B45309` |
| Dropped | `#F1F5F9` | `#475569` |

---

## 2. Typography

**Font Family:** `Inter`, system-ui, -apple-system, sans-serif  
**Base Size:** `14px` (not 16px — this is a tool, not a blog)  
**Line Height Body:** `1.5`  
**Line Height UI:** `1.375`  
**Line Height Heading:** `1.25`

| Style | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| Display | `24px` | 600 | 1.2 | -0.02em | Page titles ("Dashboard") |
| H1 | `20px` | 600 | 1.25 | -0.01em | Idea titles |
| H2 | `18px` | 600 | 1.3 | 0 | Section headers ("Updates") |
| H3 | `16px` | 600 | 1.375 | 0 | Card titles, update titles |
| Body | `14px` | 400 | 1.5 | 0 | Descriptions, content |
| UI | `14px` | 500 | 1.375 | 0 | Buttons, tabs, nav |
| Caption | `12px` | 500 | 1.4 | 0.01em | Badges, timestamps, labels |
| Small | `12px` | 400 | 1.4 | 0 | Helper text, metadata values |

**Rule:** Weights only use 400, 500, 600. Never 700. Semibold (600) is bold enough for this density.

---

## 3. Spacing Scale

**Base Unit:** `4px`

Use these values only. No arbitrary numbers.

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | `4px` | Tight icon padding, badge gaps |
| `space-2` | `8px` | Inline element gaps, icon + text |
| `space-3` | `12px` | Small internal padding |
| `space-4` | `16px` | Standard padding inside cards |
| `space-5` | `20px` | Form section gaps |
| `space-6` | `24px` | Card padding, modal padding |
| `space-8` | `32px` | Section separations |
| `space-10` | `40px` | Dashboard grid gaps |
| `space-12` | `48px` | Large section breaks |
| `space-16` | `64px` | Empty state padding |

**Rule:** If two elements are related, gap is `8px` or `12px`. If they are separate sections, gap is `24px` or `32px`.

---

## 4. Layout & Grid

**Max Content Width:** `1024px`  
**Dashboard Max Width:** `1200px`  
**Page Padding:** `24px` on desktop, `16px` on mobile.

**Grid:**
- Dashboard: CSS Grid, `1fr` on mobile, `repeat(2, 1fr)` on tablet, `repeat(3, 1fr)` on desktop. Gap: `24px`.
- Idea Detail: Single column, max-width `720px` for reading comfort.

**Breakpoints:**
- Mobile: `&lt; 640px`
- Tablet: `640px - 1024px`
- Desktop: `&gt; 1024px`

---

## 5. Elevation (Shadows)

**Rule:** Shadows are tinted with the brand color, not black. They lift; they don't cast darkness.

| Token | Value | Usage |
|-------|-------|-------|
| `shadow-sm` | `0 1px 2px 0 rgba(79, 70, 229, 0.05)` | Inputs, small buttons |
| `shadow-md` | `0 4px 6px -1px rgba(79, 70, 229, 0.07), 0 2px 4px -2px rgba(79, 70, 229, 0.04)` | Cards, dropdowns |
| `shadow-lg` | `0 10px 15px -3px rgba(79, 70, 229, 0.08), 0 4px 6px -4px rgba(79, 70, 229, 0.03)` | Modals, popovers |
| `shadow-none` | none | Flat sections, read-only |

**Hover Elevation:** On cards, transition from `shadow-sm` to `shadow-md` over `150ms ease-out`. Never animate shadows on mobile (performance).

---

## 6. Border Radius

**Rule:** Rounded enough to feel friendly, sharp enough to feel precise.

| Token | Value | Usage |
|-------|-------|-------|
| `radius-sm` | `4px` | Inputs, small buttons, badges |
| `radius-md` | `6px` | Cards, standard buttons, modals |
| `radius-lg` | `8px` | Large cards, cover images |
| `radius-full` | `999px` | User avatars only |

---

## 7. Components

### Button

**Primary**
- Background: `#4F46E5`
- Text: `#FFFFFF`, `14px`, weight `500`
- Padding: `8px 16px` (`space-2` x `space-4`)
- Radius: `6px`
- Shadow: `shadow-sm`
- Hover: Background `#4338CA`, `shadow-md`
- Active: Background `#3730A3`
- Focus: `ring-2 ring-indigo-500/20 ring-offset-2`

**Secondary**
- Background: `#FFFFFF`
- Text: `#0F172A`, `14px`, weight `500`
- Border: `1px solid #E2E8F0`
- Padding: `8px 16px`
- Hover: Background `#F8FAFC`, Border `#CBD5E1`

**Ghost**
- Background: transparent
- Text: `#475569`, `14px`, weight `500`
- Padding: `8px 12px`
- Hover: Background `#F1F5F9`

**Danger**
- Background: `#FEF2F2`
- Text: `#DC2626`, `14px`, weight `500`
- Hover: Background `#FEE2E2`

---

### Card (Idea Card)

- Background: `#FFFFFF`
- Border: `1px solid #E2E8F0`
- Radius: `6px`
- Shadow: `shadow-sm`
- Padding: `24px`
- Hover: `shadow-md`, `translateY(-1px)`, border `#CBD5E1`
- Transition: `all 150ms ease-out`

**Internal Structure:**
- Top row: Status badge (left), Category caption (right, tertiary color)
- Middle: Title (`18px`, semibold, primary color), 8px margin top
- Bottom: Last updated caption (`12px`, tertiary), Update count if &gt; 0
- Cover image (if exists): Full width inside card, `radius-lg`, `8px` bottom margin

---

### Input / Textarea

- Background: `#FFFFFF`
- Border: `1px solid #E2E8F0`
- Radius: `6px`
- Padding: `8px 12px`
- Text: `14px`, `#0F172A`
- Placeholder: `14px`, `#94A3B8`
- Focus: Border `#4F46E5`, `ring-2 ring-indigo-500/20`
- Error: Border `#EF4444`, `ring-2 ring-red-500/20`

---

### Badge

- Padding: `2px 8px` (vertical minimal, horizontal standard)
- Radius: `4px` (not full round — these are status labels, not pills)
- Font: `12px`, weight `500`
- No border. Background + text color only.

---

### Modal

- Overlay: `rgba(15, 23, 42, 0.4)` — dark but not black
- Surface: `#FFFFFF`
- Radius: `6px`
- Shadow: `shadow-lg`
- Padding: `24px`
- Max-width: `480px` (confirmation), `640px` (forms)
- Animation: `scale(0.96) opacity(0)` → `scale(1) opacity(1)` over `150ms`

---

### Timeline

**Vertical Line**
- Width: `2px`
- Color: `#E2E8F0`
- Position: absolute, left `24px`

**Timeline Card**
- Background: `#FFFFFF`
- Border: `1px solid #E2E8F0`
- Left border accent: `3px solid [status-color]` (Active=emerald, Researching=blue, etc.)
- Radius: `6px`
- Padding: `16px`
- Margin left: `48px` (clears the line)
- Shadow: `shadow-sm`

**Dot on Line**
- Size: `10px` circle
- Background: status color
- Border: `2px solid #FFFFFF`
- Positioned absolute on the line

**"Post Update" Button**
- Sits at top of timeline, full width within content area
- Ghost style with dashed border: `border: 1px dashed #CBD5E1`
- Hover: solid border `#94A3B8`, background `#F8FAFC`

---

## 8. Dashboard Specific Patterns

### Stats Bar

- Layout: Horizontal flex, `24px` gap
- No cards. Just text.
- Number: `24px`, weight `600`, color `#0F172A`
- Label: `12px`, weight `500`, color `#94A3B8`, uppercase, `0.05em` letter spacing
- Separator: `1px` vertical line, `#E2E8F0`, height `24px` (optional)

### Filter Tabs

- Background container: `#F1F5F9`, radius `6px`, padding `4px`
- Individual tab: `12px` font, weight `500`, padding `6px 12px`, radius `4px`
- Active tab: Background `#FFFFFF`, text `#0F172A`, `shadow-sm`
- Inactive tab: Background transparent, text `#64748B`
- Hover inactive: Background `#E2E8F0`

### Empty State

- Padding: `64px` vertical
- Icon: `48px`, color `#CBD5E1` (outline style, not filled)
- Title: `16px`, weight `500`, `#0F172A`, `16px` margin top
- Subtitle: `14px`, `#94A3B8`, `8px` margin top
- CTA: Primary button, `16px` margin top

---

## 9. Dark Mode

**Rule:** Do not just invert. Reduce contrast, lighten text, darken surfaces.

| Token | Light | Dark |
|-------|-------|------|
| Background | `#F8FAFC` | `#0F172A` |
| Surface | `#FFFFFF` | `#1E293B` |
| Border | `#E2E8F0` | `#334155` |
| Text Primary | `#0F172A` | `#F8FAFC` |
| Text Secondary | `#475569` | `#94A3B8` |
| Text Tertiary | `#94A3B8` | `#64748B` |
| Brand | `#4F46E5` | `#818CF8` |
| Brand Light | `#EEF2FF` | `rgba(129, 140, 248, 0.15)` |

**Dark Mode Adjustments:**
- Shadows are replaced by borders. `shadow-sm` becomes `border border-slate-700`.
- Status badge backgrounds drop to `10%` opacity of their color instead of solid tint.
- Images retain border radius but gain subtle `border: 1px solid #334155`.

---

## 10. Motion & Feedback

**Transitions:**
- Color/background: `150ms ease-out`
- Transform (lift): `150ms ease-out`
- Opacity (modals): `150ms ease-out`
- Height (accordion): `200ms ease-in-out`

**No animation on:**
- Page load (content should appear instantly)
- Search/filter results (instant feedback)

**Loading States:**
- Skeleton: `bg-slate-200` (light) / `bg-slate-700` (dark), pulse animation
- Button loading: Spinner `16px` inside button, text opacity `0`, disabled state

---

## 11. Iconography

**Library:** Lucide React (or Heroicons outline)
**Rule:** Only outline icons. Never filled. Never colored unless part of a status indicator.
**Size:**
- Inline with text: `16px`
- Buttons: `16px`, `8px` right margin if before text
- Empty states: `48px`
- Navigation: `20px`

---

## 12. Cover Images & Media

- Aspect ratio: `16:10` (not 16:9 — slightly taller feels more editorial)
- Radius: `8px` inside cards
- Object-fit: `cover`
- Empty state: Solid `#F1F5F9` background with a `24px` placeholder icon centered, color `#CBD5E1`

---

## Summary Checklist

Before shipping any UI, verify:
- [ ] No pure grays used anywhere (`#999` is banned)
- [ ] Shadows are tinted, not black
- [ ] Text hierarchy uses size and weight, not color alone
- [ ] Every interactive element has a visible focus state
- [ ] Cards lift on hover; they do not change color
- [ ] Spacing between unrelated sections is at least `24px`
- [ ] Badges use background tints, not borders
- [ ] Dark mode uses borders instead of shadows for elevation