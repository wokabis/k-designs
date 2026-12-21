---
name: design-e8-team
description: Design system extracted from E8 · Epoch8 (https://e8.team/#home). Use when building UI that should match this brand's visual identity.
triggers:
  - "E8 · Epoch8"
  - "e8-team"
  - "design like E8 · Epoch8"
  - "E8 · Epoch8風"
source: https://e8.team/#home
extractedAt: 2026-12-12T14:32:38.910Z
tags: ["light", "rounded", "accented", "monospace", "sans-serif"]
---
# Design System Inspired by E8 · Epoch8

> Auto-extracted from `https://e8.team/#home` on 2026-12-12

## 1. Visual Theme & Atmosphere

Friendly, approachable design with rounded shapes and generous whitespace.

The hero section leads with "We design and ship production AI systems." followed by "We build computer vision, AI assistants, analytics and search, and run
          them in production.".

**Key Characteristics:**
- Inter Variable as the heading font (custom web font loaded via @font-face)
- Inter Variable as the body font for all running text
- Heading weight 600, letter-spacing -0.704px
- Light/white background (#ffffff) as the primary canvas
- Primary accent `#e85c57` used for CTAs and brand highlights
- 3 shadow level(s) detected — tinted shadows
- Rounded corners (12px+) creating a friendly, approachable feel
- Tags: light, rounded, accented, monospace, sans-serif

## 2. Color Palette & Roles

### Primary
- **Primary Accent** (`#e85c57`) · `--color-primary`: Brand color, CTA backgrounds, link text, interactive highlights.
- **Secondary Accent** (`#1d9e75`) · `--color-secondary`: Secondary brand, hover states, complementary highlights.
- **Background** (`#ffffff`) · `--color-bg`: Page background, primary canvas.
- **Background Secondary** (`#221d1d`) · `--color-bg-secondary`: Cards, surfaces, alternating sections.

### Text
- **Text Primary** (`#221d1d`) · `--color-text`: Headings and body text.
- **Text Secondary** (`#666666`) · `--color-text-secondary`: Muted text, captions, placeholders.

### Borders & Surfaces
- **Border** (`#221d1d`) · `--color-border`: Dividers, outlines, input borders.

### Full Extracted Palette

| # | Hex | CSS Variable | Role | Area | Contrast |
|---|---|---|---|---|---|
| 1 | `#ffffff` | `--palette-1` | section | large | text-dark |
| 2 | `#221d1d` | `--palette-2` | section | large | text-light |
| 3 | `#faf7f2` | `--palette-3` | block | large | text-dark |
| 4 | `#e85c57` | `--palette-4` | button | medium | text-dark |
| 5 | `#e1f5ee` | `--palette-5` | badge | small | text-dark |
| 6 | `#41393a` | `--palette-6` | badge | small | text-light |
| 7 | `#0f6e56` | `--palette-7` | text-accent | small | text-light |
| 8 | `#1d9e75` | `--palette-8` | text-accent | small | text-light |
| 9 | `#9e9eff` | `--palette-9` | text-accent | small | text-dark |

## 3. Typography Rules

- **Heading Font:** `Inter Variable` (web font)
- **Body Font:** `Inter Variable` (web font)

### Type Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| H1 | Inter Variable | 35.2px | 600 | 40.48px | -0.704px |
| H2 | Inter Variable | 30.4px | 600 | 34.96px | -0.608px |
| H3 | Inter Variable | 18px | 600 | 20.7px | -0.36px |
| H4 | Inter Variable | 20px | 600 | 32px | -0.4px |
| Body | JetBrains Mono | 12px | 400 | 19.2px | 0.96px |
| Small | Inter Variable | 14px | 400 | 22.4px | normal |
| Code | Inter Variable | 14px | 400 | 22.4px | 1.12px |

### Type Scale

| Token | Size | Suggested Usage |
|---|---|---|
| Display | `35.2px` | headings |
| H1 | `30.4px` | headings |
| H2 | `22px` | headings |
| H3 | `20px` | headings |
| H4 | `18px` | headings |
| Body L | `16px` | body / supporting text |
| Body | `14px` | body / supporting text |
| Small | `13px` | body / supporting text |
| XS | `12px` | body / supporting text |

## 4. Component Stylings

### Primary Button

```css
.btn-primary {
  background: transparent;
  color: #6f6a64;
  border-radius: 0px;
  padding: 0px 0px;
  font-size: 14px;
  font-weight: 500;
  border: none;
  cursor: pointer;
}
```

### Filled Button

```css
.btn-filled {
  background: #e85c57;
  color: #ffffff;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
}
```

### Ghost Button

```css
.btn-ghost {
  background: transparent;
  color: #221d1d;
  border-radius: 0px;
  padding: 1px 6px;
  font-size: 22px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

### Ghost Button 2

```css
.btn-ghost-2 {
  background: transparent;
  color: #f7f4f1;
  border-radius: 0px;
  padding: 0px 0px;
  font-size: 16px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

### Outline Button

```css
.btn-outline {
  background: transparent;
  color: #f7f4f1;
  border-radius: 8px;
  padding: 12px 20px;
  font-size: 16px;
  font-weight: 500;
  border: 0.533333px solid rgb(65, 57, 58);
  cursor: pointer;
}
```

### Ghost Button 3

```css
.btn-ghost-3 {
  background: transparent;
  color: #1d9e75;
  border-radius: 0px;
  padding: 0px 0px;
  font-size: 14px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

### Card

```css
.card {
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
}
```

## 5. Layout Principles

- **Base spacing unit:** `32px` — use multiples (64px, 96px, 128px, etc.)

### Spacing Scale (extracted from real elements)

| Token | Value | Role |
|---|---|---|
| spacing-1 | `32px` | card |
| spacing-2 | `20px` | element |
| spacing-3 | `24px` | card |
| spacing-4 | `2px` | element |
| spacing-5 | `8px` | element |
| spacing-6 | `12px` | element |
| spacing-7 | `16px` | element |
| spacing-8 | `1px` | element |

### Border Radius Scale

| Token | Value | Element |
|---|---|---|
| radius-button | `12px` | button |
| radius-button | `8px` | button |
| radius-subtle | `4px` | subtle |
| radius-card | `50px` | card |
| radius-subtle | `2px` | subtle |

## 6. Depth & Elevation

| Level | Shadow | Usage |
|---|---|---|
| Low | `rgba(0, 0, 0, 0.1) 0px 1px 3px 0px` | Cards, subtle elevation |
| Deep | `rgba(0, 0, 0, 0.25) 0px 8px 30px 0px` | Hero sections, deep layers |
| High | `rgba(0, 0, 0, 0.12) 0px 8px 24px 0px` | Modals, floating elements |


## 7. Do's and Don'ts

### Do
- Use `#ffffff` as the primary background color
- Use `Inter Variable` for all headings and `Inter Variable` for body text
- Use `#e85c57` as the single dominant accent/CTA color
- Maintain `32px` as the base spacing unit — all gaps should be multiples
- Use rounded corners (`12px`+) consistently for all interactive elements
- Apply the shadow system for elevation — use the extracted shadow values
- Use weight 600 for headings to match the brand's typographic voice

### Don't
- Don't use colors outside the extracted palette without justification
- Don't substitute Inter Variable/Inter Variable with generic alternatives
- Don't use irregular spacing — stick to 32px grid
- Don't use dark/black backgrounds — this is a light-themed design
- Don't use sharp corners — they feel hostile in this rounded design language
- Don't use pure black (#000000) for text — use `#221d1d` instead
- Don't add decorative elements not present in the original design — no badges, ribbons, banners, or ornaments unless the source site uses them
- Don't invent UI patterns the source site doesn't have — if the original has no NEW badge, don't add one just because a red is in the palette

## 8. Responsive Behavior

| Breakpoint | Width | Notes |
|---|---|---|
| Mobile | < 640px | Single column, stack sections, reduce font sizes ~80% |
| Tablet | 640–1024px | 2-column where appropriate, maintain spacing ratios |
| Desktop | 1024–1440px | Full layout as designed |
| Wide | > 1440px | Max-width container, center content |

- Touch targets: minimum 44×44px on mobile
- Maintain 32px base unit across breakpoints — only scale multipliers

## 9. Agent Prompt Guide

### Quick Color Reference

```
Background:  #ffffff
Text:        #221d1d
Accent:      #e85c57
Secondary:   #1d9e75
Border:      #221d1d
```

### Example Prompts

1. "Build a hero section with a `#ffffff` background, `Inter Variable` heading in `#221d1d`, and a `#e85c57` CTA button with 8px radius."
2. "Create a pricing card using background `#221d1d`, border `#221d1d`, `Inter Variable` for text, and 96px padding."
3. "Design a navigation bar — `#ffffff` background, `#221d1d` links, `#e85c57` for active state."
4. "Build a feature grid with 3 columns, 96px gap, each card using the card component style."
5. "Create a footer with `#221d1d` background, `#ffffff` text, and 64px padding."

### Iteration Guide

1. Start with layout structure (sections, grid, spacing)
2. Apply colors from the palette — background first, then text, then accents
3. Set typography — font families, sizes from the type scale, weights
4. Add components — buttons, cards, inputs using the specs above
5. Apply border-radius consistently across all elements
6. Add shadows for depth — use the extracted shadow values, not defaults
7. Check responsive behavior — test mobile and tablet layouts
8. Final pass — verify all colors match, spacing is consistent, fonts are correct

## 10. CSS Custom Properties

> 179 custom properties extracted from `:root` / `html` stylesheets.

### Color Variables

| Variable | Value |
|---|---|
| `--shadow-sm` | `0 1px 3px rgba(0, 0, 0, .1)` |
| `--shadow-md` | `0 4px 12px rgba(0, 0, 0, .08)` |
| `--shadow-lg` | `0 8px 24px rgba(0, 0, 0, .12)` |
| `--color-bg` | `#FFFFFF` |
| `--color-bg-muted` | `#FAF7F2` |
| `--color-bg-subtle` | `rgba(34, 29, 29, .04)` |
| `--color-overlay` | `rgba(27, 23, 23, .45)` |
| `--color-text` | `#221D1D` |
| `--color-text-strong` | `#1B1717` |
| `--color-text-muted` | `#6F6A64` |
| `--color-text-subtle` | `#A39C95` |
| `--color-border` | `#E7E2DD` |
| `--color-border-strong` | `#CFC8C0` |
| `--color-divider` | `#B8AFA9` |
| `--color-code-bg` | `#F4F0EA` |
| `--color-primary` | `#E85C57` |
| `--color-primary-hover` | `#D24840` |
| `--color-primary-ink` | `#B23A35` |
| `--color-secondary` | `#1D9E75` |
| `--color-secondary-hover` | `#178C68` |
| `--color-secondary-ink` | `#0F6E56` |
| `--color-dark` | `#221D1D` |
| `--color-dark-hover` | `#2A2424` |
| `--color-on-primary` | `#FFFFFF` |
| `--color-on-dark` | `#ffffff` |
| `--color-success` | `#16a34a` |
| `--color-danger` | `#dc2626` |
| `--color-primary-soft` | `#FAECE7` |
| `--color-primary-border` | `#F2C7C2` |
| `--color-secondary-soft` | `#E1F5EE` |
| ... | *(37 more)* |

### Spacing Variables

| Variable | Value |
|---|---|
| `--letter-tight` | `-.02em` |
| `--letter-normal` | `0` |
| `--letter-wide` | `.08em` |
| `--radius-sm` | `4px` |
| `--radius-md` | `8px` |
| `--radius-lg` | `12px` |
| `--radius-pill` | `999px` |
| `--container-wide` | `1280px` |
| `--container-padding-x` | `24px` |
| `--space-1` | `.25rem` |
| `--space-2` | `.5rem` |
| `--space-3` | `.75rem` |
| `--space-4` | `1rem` |
| `--space-5` | `1.25rem` |
| `--space-6` | `1.5rem` |
| `--space-7` | `1.75rem` |
| `--space-8` | `2rem` |
| `--space-9` | `2.25rem` |
| `--space-10` | `2.5rem` |
| `--space-12` | `3rem` |
| ... | *(30 more)* |

### Typography Variables

| Variable | Value |
|---|---|
| `--font-family-base` | `"Inter Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` |
| `--font-weight-regular` | `400` |
| `--font-weight-medium` | `500` |
| `--font-weight-semibold` | `600` |
| `--font-weight-bold` | `700` |
| `--font-weight-heavy` | `800` |
| `--font-mono` | `"JetBrains Mono", "SFMono-Regular", Consolas, Menlo, monospace` |
| `--font-size-xs` | `.75rem` |
| `--font-size-sm` | `.875rem` |
| `--font-size-base` | `1rem` |
| `--font-size-lg` | `1.125rem` |
| `--font-size-xl` | `1.25rem` |
| `--font-size-2xl` | `1.5rem` |
| `--line-height-tight` | `1.15` |
| `--line-height-base` | `1.6` |
| `--line-height-relaxed` | `1.75` |
| `--color-code-text` | `var(--color-text)` |
| `--heading-weight` | `var(--font-weight-semibold)` |
| `--heading-strong-weight` | `var(--font-weight-bold)` |
| `--spine-node-font-size` | `var(--font-size-sm)` |
| ... | *(2 more)* |

### Other Variables

| Variable | Value |
|---|---|
| `--ease-standard` | `cubic-bezier(.4, 0, .2, 1)` |
| `--dur-fast` | `.15s` |
| `--dur-med` | `.3s` |
| `--dur-slow` | `.6s` |
| `--color-code-inline-bg` | `var(--color-bg-muted)` |
| `--color-code-inline-border` | `var(--color-border)` |
| `--color-accent` | `var(--color-secondary)` |
| `--heading-1-size` | `clamp(2.4rem, 4vw, 3.2rem)` |
| `--heading-2-size` | `clamp(1.9rem, 3vw, 2.4rem)` |
| `--heading-3-size` | `clamp(1.4rem, 2vw, 1.8rem)` |
| `--heading-line-tight` | `var(--line-height-tight)` |
| `--heading-line-normal` | `var(--line-height-base)` |
| `--heading-letter` | `var(--letter-tight)` |
| `--heading-color` | `var(--color-text-strong)` |
| `--hero-padding-x` | `var(--space-4)` |
| ... | *(25 more)* |
