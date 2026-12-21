---
name: design-cashia-com
description: Design system extracted from Cashia (https://www.cashia.com/). Use when building UI that should match this brand's visual identity.
triggers:
  - "Cashia"
  - "cashia-com"
  - "design like Cashia"
  - "Cashia風"
source: https://www.cashia.com/
extractedAt: 2026-12-12T14:54:59.552Z
tags: ["dark", "rounded", "colorful", "sans-serif"]
---
# Design System Inspired by Cashia

> Auto-extracted from `https://www.cashia.com/` on 2026-12-12

## 1. Visual Theme & Atmosphere

High-contrast dark mode with vivid accents — feels modern, technical, and focused.

The hero section leads with "Reserve Your Stika!" followed by "A Stika is your unique name on Cashia — one @handle to identify yourself, send and receive money. No".

**Key Characteristics:**
- metropolis as the heading font (custom web font loaded via @font-face)
- metropolis as the body font for all running text
- Heading weight 700, letter-spacing -0.96px
- Dark background (#121212) as the primary canvas
- Primary accent `#00a4d4` used for CTAs and brand highlights
- 3 shadow level(s) detected — tinted shadows
- Rounded corners (8px+) creating a friendly, approachable feel
- Tags: dark, rounded, colorful, sans-serif

## 2. Color Palette & Roles

### Primary
- **Primary Accent** (`#00a4d4`) · `--color-primary`: Brand color, CTA backgrounds, link text, interactive highlights.
- **Secondary Accent** (`#0cbfeb`) · `--color-secondary`: Secondary brand, hover states, complementary highlights.
- **Background** (`#121212`) · `--color-bg`: Page background, primary canvas.
- **Background Secondary** (`#f24171`) · `--color-bg-secondary`: Cards, surfaces, alternating sections.

### Text
- **Text Primary** (`#fcfcfc`) · `--color-text`: Headings and body text.
- **Text Secondary** (`#999999`) · `--color-text-secondary`: Muted text, captions, placeholders.

### Borders & Surfaces
- **Border** (`#fcfcfc`) · `--color-border`: Dividers, outlines, input borders.

### Full Extracted Palette

| # | Hex | CSS Variable | Role | Area | Contrast |
|---|---|---|---|---|---|
| 1 | `#121212` | `--palette-1` | block | large | text-light |
| 2 | `#f24171` | `--palette-2` | text-accent | large | text-light |
| 3 | `#dc1f5c` | `--palette-3` | block | medium | text-light |
| 4 | `#00a4d4` | `--palette-4` | block | medium | text-light |
| 5 | `#0cbfeb` | `--palette-5` | button | medium | text-dark |
| 6 | `#a63fff` | `--palette-6` | text-accent | medium | text-light |
| 7 | `#ffffff` | `--palette-7` | button | small | text-dark |
| 8 | `#ffe4e9` | `--palette-8` | badge | small | text-dark |
| 9 | `#3d3d3d` | `--palette-9` | badge | small | text-light |
| 10 | `#e55b88` | `--palette-10` | text-accent | small | text-dark |

## 3. Typography Rules

- **Heading Font:** `metropolis` (web font)
- **Body Font:** `metropolis` (web font)

### Type Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| H1 | metropolis | 32px | 700 | 40px | -0.96px |
| H2 | metropolis | 32px | 700 | 40px | -0.96px |
| H3 | Metropolis | 20px | 700 | 28px | -0.2px |
| Body | metropolis | 16px | 700 | 20px | -0.2px |
| Small | metropolis | 14px | 600 | 18px | normal |

### Type Scale

| Token | Size | Suggested Usage |
|---|---|---|
| Display | `130px` | headings |
| H1 | `32px` | headings |
| H2 | `24px` | headings |
| H3 | `22px` | headings |
| H4 | `20px` | headings |
| Body L | `16px` | body / supporting text |
| Body | `14px` | body / supporting text |
| Small | `12px` | body / supporting text |
| XS | `11px` | body / supporting text |

## 4. Component Stylings

### Primary Button

```css
.btn-primary {
  background: #f24171;
  color: #fcfcfc;
  border-radius: 4px;
  padding: 12px 12px;
  font-size: 16px;
  font-weight: 600;
  border: none;
  cursor: pointer;
}
```

### Ghost Button

```css
.btn-ghost {
  background: transparent;
  color: #fcfcfc;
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
  color: #fcfcfc;
  border-radius: 8px;
  padding: 8px 8px;
  font-size: 16px;
  font-weight: 400;
  border: 0.533333px solid rgb(255, 241, 243);
  cursor: pointer;
}
```

### Pill Button

```css
.btn-pill {
  background: #ffffff;
  color: #f24171;
  border-radius: 17895700px;
  padding: 3.84px 13.44px;
  font-size: 32px;
  font-weight: 700;
  border: none;
  cursor: pointer;
}
```

### Filled Button

```css
.btn-filled {
  background: #f24171;
  color: #fcfcfc;
  border-radius: 6px;
  padding: 12px 12px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
}
```

### Filled Button 2

```css
.btn-filled-2 {
  background: #f24171;
  color: #fcfcfc;
  border-radius: 22px;
  padding: 0px 0px;
  font-size: 16px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

### Card

```css
.card {
  background: #000000;
  border-radius: 8px;
  padding: 8px;
}
```

## 5. Layout Principles

- **Base spacing unit:** `8px` — use multiples (16px, 24px, 32px, etc.)

### Spacing Scale (extracted from real elements)

| Token | Value | Role |
|---|---|---|
| spacing-1 | `8px` | element |
| spacing-2 | `12px` | element |
| spacing-3 | `20px` | element |
| spacing-4 | `4px` | element |
| spacing-5 | `40px` | card |
| spacing-6 | `16px` | element |
| spacing-7 | `24px` | card |
| spacing-8 | `60px` | section |

### Border Radius Scale

| Token | Value | Element |
|---|---|---|
| radius-button | `8px` | button |
| radius-card | `16px` | card |
| radius-card | `24px` | card |
| radius-subtle | `4px` | subtle |
| radius-button | `6px` | button |
| radius-card | `22px` | card |

## 6. Depth & Elevation

| Level | Shadow | Usage |
|---|---|---|
| Low | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0...` | Cards, subtle elevation |
| Low | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0...` | Cards, subtle elevation |
| Low | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0...` | Cards, subtle elevation |


## 7. Do's and Don'ts

### Do
- Use `#121212` as the primary background color
- Use `metropolis` for all headings and `metropolis` for body text
- Use `#00a4d4` as the single dominant accent/CTA color
- Maintain `8px` as the base spacing unit — all gaps should be multiples
- Keep the overall feel dark — use dark surfaces throughout
- Use rounded corners (`8px`+) consistently for all interactive elements
- Embrace bold color combinations — playful energy is the point
- Apply the shadow system for elevation — use the extracted shadow values
- Use weight 700 for headings to match the brand's typographic voice

### Don't
- Don't use colors outside the extracted palette without justification
- Don't substitute metropolis/metropolis with generic alternatives
- Don't use irregular spacing — stick to 8px grid
- Don't introduce bright white surfaces — they break the dark palette
- Don't use sharp corners — they feel hostile in this rounded design language
- Don't use pure black (#000000) for text — use `#fcfcfc` instead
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
- Maintain 8px base unit across breakpoints — only scale multipliers

## 9. Agent Prompt Guide

### Quick Color Reference

```
Background:  #121212
Text:        #fcfcfc
Accent:      #00a4d4
Secondary:   #0cbfeb
Border:      #fcfcfc
```

### Example Prompts

1. "Build a hero section with a `#121212` background, `metropolis` heading in `#fcfcfc`, and a `#00a4d4` CTA button with 4px radius."
2. "Create a pricing card using background `#f24171`, border `#fcfcfc`, `metropolis` for text, and 24px padding."
3. "Design a navigation bar — `#121212` background, `#fcfcfc` links, `#00a4d4` for active state."
4. "Build a feature grid with 3 columns, 24px gap, each card using the card component style."
5. "Create a footer with `#f24171` background, `#fcfcfc` text, and 16px padding."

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

> 95 custom properties extracted from `:root` / `html` stylesheets.

### Color Variables

| Variable | Value |
|---|---|
| `--PhoneInput-color--focus` | `#03b2cb` |
| `--PhoneInputCountryFlag-borderColor` | `#00000080` |
| `--PhoneInputCountryFlag-backgroundColor--loading` | `#0000001a` |
| `--ramp-smooth-red-1` | `#fff1f3` |
| `--ramp-smooth-red-2` | `#ffe4e9` |
| `--ramp-smooth-red-3` | `#fdced8` |
| `--ramp-smooth-red-4` | `#fca5b9` |
| `--ramp-smooth-red-5` | `#f97394` |
| `--ramp-smooth-red-6` | `#f24171` |
| `--ramp-smooth-red-7` | `#dc1f5c` |
| `--ramp-smooth-red-8` | `#bc144e` |
| `--ramp-smooth-red-9` | `#9d1448` |
| `--ramp-smooth-red-10` | `#871444` |
| `--ramp-smooth-red-11` | `#4b0620` |
| `--ramp-blue-1` | `#f0fbff` |
| `--ramp-blue-2` | `#e0f5fe` |
| `--ramp-blue-3` | `#b9eefe` |
| `--ramp-blue-4` | `#7ce2fd` |
| `--ramp-blue-5` | `#36d4fa` |
| `--ramp-blue-6` | `#0cbfeb` |
| `--ramp-blue-7` | `#00a4d4` |
| `--ramp-blue-8` | `#017ba3` |
| `--ramp-blue-9` | `#066886` |
| `--ramp-blue-10` | `#0b556f` |
| `--ramp-blue-11` | `#07374a` |
| `--ramp-black-1` | `#fcfcfc` |
| `--ramp-black-2` | `#e7e7e7` |
| `--ramp-black-3` | `#d1d1d1` |
| `--ramp-black-4` | `#b0b0b0` |
| `--ramp-black-5` | `#888` |
| ... | *(50 more)* |

### Spacing Variables

| Variable | Value |
|---|---|
| `--PhoneInputInternationalIconPhone-opacity` | `.8` |
| `--PhoneInputInternationalIconGlobe-opacity` | `.65` |
| `--PhoneInputCountrySelect-marginRight` | `.35em` |
| `--PhoneInputCountrySelectArrow-width` | `.3em` |
| `--PhoneInputCountrySelectArrow-borderWidth` | `1px` |
| `--PhoneInputCountrySelectArrow-opacity` | `.45` |
| `--PhoneInputCountryFlag-aspectRatio` | `1.5` |
| `--PhoneInputCountryFlag-height` | `1em` |
| `--PhoneInputCountryFlag-borderWidth` | `1px` |

### Other Variables

| Variable | Value |
|---|---|
| `--PhoneInputCountrySelectArrow-marginLeft` | `var(--PhoneInputCountrySelect-marginRight)` |
| `--PhoneInputCountrySelectArrow-color` | `currentColor` |
| `--PhoneInputCountrySelectArrow-color--focus` | `var(--PhoneInput-color--focus)` |
| `--PhoneInputCountrySelectArrow-transform` | `rotate(45deg)` |
| `--PhoneInputCountryFlag-borderColor--focus` | `var(--PhoneInput-color--focus)` |
| `--lightningcss-light` | `initial` |
