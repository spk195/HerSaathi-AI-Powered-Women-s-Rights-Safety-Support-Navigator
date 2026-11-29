# HerSaathi Design System

**Version:** 1.0  
**Status:** Design foundation for the HerSaathi prototype  
**Product:** HerSaathi — Women's Rights, Safety & Support Navigator

## 1. Brand identity

HerSaathi is a women-centred rights, safety, information, and support-navigation platform. Its visual personality is empowering, trustworthy, compassionate, calm, dignified, inclusive, accessible, modern, and warm.

### Design principles
- **Dignity over fear:** never portray women as helpless.
- **Clarity over complexity:** accessible language and straightforward navigation.
- **Warmth over clinical appearance:** welcoming, reassuring design.
- **Trust over decoration:** verified information and transparent limitations.
- **Accessibility by default:** readable text, contrast, and responsive layouts.

Avoid generic SaaS styling, excessive pink, clinical portal styling, clutter, heavy shadows, excessive gradients, generic stock photography, and inconsistent page styles.

## 2. Colour tokens

### Primary brand
| Token | HEX | Usage |
|---|---|---|
| `brand-900` | `#48143D` | Headings, deep brand colour |
| `brand-700` | `#6F1D50` | Strong text, hover states |
| `brand-600` | `#902860` | Primary buttons, links |
| `brand-500` | `#A63A76` | Highlights |
| `brand-100` | `#F8D8E8` | Light brand surfaces |
| `brand-50` | `#FCECF3` | Very light blush |

### Backgrounds
| Token | HEX | Usage |
|---|---|---|
| `background-main` | `#FDF3EF` | Main application background |
| `background-soft` | `#FFF9F6` | Soft content sections |
| `background-card` | `#FFFCFA` | Cards and panels |
| `background-rose` | `#FCE9EF` | Highlighted sections |
| `background-peach` | `#F8E0D8` | Peach sections |
| `background-sand` | `#F5EBDD` | Neutral sections |
| `background-lavender` | `#F0E4F0` | Lavender surfaces |

### Botanical palette
| Token | HEX | Usage |
|---|---|---|
| `sage-700` | `#6F8054` | Dark sage accents |
| `sage-500` | `#8A9A68` | Botanical illustrations |
| `sage-300` | `#B8C6A0` | Light decorative leaves |
| `sage-100` | `#E6EBD9` | Sage card backgrounds |
| `sage-50` | `#F3F6EC` | Very light green surfaces |

### Accent palette
| Token | HEX | Usage |
|---|---|---|
| `rose-500` | `#C66B87` | Rose accents |
| `rose-100` | `#F8D8D8` | Soft rose surfaces |
| `peach-500` | `#D99572` | Peach accents |
| `peach-100` | `#F8E0D8` | Peach surfaces |
| `lavender-500` | `#B88EBC` | Lavender accents |
| `lavender-100` | `#F0E4F0` | Lavender surfaces |

### Text and borders
| Token | HEX | Usage |
|---|---|---|
| `text-primary` | `#241523` | Main body text |
| `text-heading` | `#48143D` | Headings |
| `text-secondary` | `#64545F` | Secondary text |
| `text-muted` | `#82747E` | Muted text |
| `text-inverse` | `#FFFFFF` | Text on dark backgrounds |
| `text-link` | `#902860` | Links |
| `border-default` | `#E8D5D8` | Standard borders |
| `border-soft` | `#F0E1E2` | Subtle borders |
| `border-brand` | `#D9A4BE` | Brand borders |

## 3. Typography

**Headings:** Lora (fallback Georgia, serif)  
**Body/UI:** Inter (fallback Arial, sans-serif)

| Element | Desktop/mobile size | Weight | Line height |
|---|---|---|---|
| H1 desktop | 56–64px | 600–700 | 1.08 |
| H1 mobile | 36–42px | 600–700 | 1.12 |
| H2 | 36–40px / 28–32px mobile | 600 | 1.2 |
| H3 | 24–28px | 600 | 1.25 |
| H4 | 20–22px | 600 | 1.3 |
| Card title | 20–22px | 600 | 1.3 |
| Large body | 18px | 400 | 1.65 |
| Body | 16px | 400 | 1.6 |
| Small body | 14px | 400 | 1.55 |
| Caption | 13px minimum | 400 | 1.5 |
| Navigation | 14–16px | 500 | 1.4 |
| Button | 15–16px | 600 | 1.4 |

Use serif for headings and brand expression, sans-serif for body and interface text. Do not use more than two font families. Avoid tiny text and excessive uppercase.

## 4. Buttons

### Primary
- Background: `#902860`; text: white; hover: `#6F1D50`
- Radius: 12px; height: 48–52px; horizontal padding: 20–24px
- Inter 15–16px, weight 600

### Secondary
- Background: transparent or `#FFFCFA`
- Border: 1px solid `#48143D`; text: `#48143D`
- Hover background: `#F8D8E8`; radius: 12px; height: 48–52px

### Text button
No background or border; text `#902860`; weight 600; optional arrow.

### Icon button
Minimum 40×40px; 12px radius; light brand background; icon 18–20px.

Buttons must have hover, active, focus, disabled, and loading states. Never show clickable controls that do nothing.

## 5. Cards

### Standard card
- Background: `#FFFCFA`
- Border: `1px solid #E8D5D8`
- Radius: 16px
- Padding: 24px desktop; 18–20px mobile
- Shadow: `0 2px 8px rgba(72, 20, 61, 0.04)`
- Hover shadow: `0 8px 24px rgba(72, 20, 61, 0.08)`
- Hover lift: approximately 2px
- Transition: 180ms

Keep card icon placement, title hierarchy, spacing, and CTA placement consistent.

### Four pillar card colours
| Pillar | Background | Border | Icon accent |
|---|---|---|---|
| Identify My Problem | `#FCECF3` | `#EBCBD9` | `#902860` |
| Know My Rights | `#F3F6EC` | `#DCE4D0` | `#6F8054` |
| Find My Support | `#FFF1E9` | `#F1D5C7` | `#D99572` |
| Protect Myself | `#FCEBED` | `#F0CED7` | `#C66B87` |

Use the same layout, padding, icon size, title hierarchy, and CTA placement across all four. Do not put decorative leaf illustrations inside these pillar cards.

### Featured modules: DigitalRaksha and ConsentClarity
- Background: `#FFFCFA`; border: `#E8D5D8`; radius: 20px; padding: 24–28px
- DigitalRaksha: sage accent, pale sage icon background `#E6EBD9`
- ConsentClarity: plum/lavender accent, lavender icon background `#F0E4F0`
- Use icon containers, serif titles, readable descriptions, and consistent arrow controls.

## 6. Spacing

Use an 8-point spacing rhythm (with 4px micro-spacing):

| Token | Value |
|---|---:|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-5` | 20px |
| `space-6` | 24px |
| `space-8` | 32px |
| `space-10` | 40px |
| `space-12` | 48px |
| `space-16` | 64px |
| `space-20` | 80px |
| `space-24` | 96px |

Desktop: content max-width 1200–1280px; section vertical padding 72–96px; grid gap 20–24px.  
Tablet: section padding 48–64px.  
Mobile: page side padding 20px; section padding 40–56px; card padding 18px; card gap 16px.

## 7. Border radius

| Token | Value | Usage |
|---|---:|---|
| `radius-sm` | 6px | Small labels |
| `radius-md` | 10px | Inputs |
| `radius-lg` | 12px | Buttons |
| `radius-xl` | 16px | Standard cards |
| `radius-2xl` | 20px | Featured cards |
| `radius-3xl` | 28px | Large panels |
| `radius-full` | 999px | Pills and circles |

## 8. Icon system

Use Lucide outline icons consistently, with stroke width approximately 1.8–2. Do not mix filled and outline styles randomly; avoid emoji for functional UI icons.

| Feature | Icon |
|---|---|
| Home | `house` |
| Identify My Problem | `search` |
| Know My Rights | `scale` |
| Find My Support | `users` |
| Protect Myself | `shield` |
| DigitalRaksha | `shield-check` |
| ConsentClarity | `file-text` |
| Privacy | `lock` |
| Search | `search` |
| Location | `map-pin` |
| Emergency | `alert-circle` |
| Support | `heart-handshake` |
| Cyber safety | `shield-alert` |
| Financial safety | `wallet` |
| Education | `graduation-cap` |
| Workplace | `briefcase-business` |
| Arrow | `arrow-right` |
| External source | `external-link` |
| Menu | `menu` |
| Close | `x` |
| Information | `info` |
| Success | `check-circle` |
| Warning | `alert-triangle` |

Sizes: 16px inline, 20px standard/navigation, 24px card, 28–32px featured. Pillar icon containers: 64×64px, circular, using the pillar's light background.

## 9. Navigation

Desktop navigation height approximately 76px, warm cream background, subtle bottom border, logo left, navigation centred, Privacy & Safety on right. Active link uses blush background, plum text, pill shape, and 10px vertical / 18px horizontal padding. Hover uses subtle blush and smooth transition.

Mobile navigation must be responsive, accessible, and keep Privacy & Safety accessible.

## 10. Hero

Preserve the approved hero visual direction:
- Warm cream/pink background and subtle gradient
- Subtle rising-sun effect
- Illustration representing women of different generations and experiences
- Restrained botanical accents
- Headline: **“You deserve to know. You deserve support.”**
- Supporting text, primary and secondary CTAs, and privacy message

Do not use interior/room photography or generic stock imagery. Do not add decorative leaves inside the four pillar cards. Keep the illustration from obstructing text and make the composition responsive.

Suggested gradient:

```css
linear-gradient(135deg, #FDF3EF 0%, #FCE9EF 45%, #F8E0D8 100%)
```

## 11. Section backgrounds

- Hero: warm cream with subtle gradient
- Four pillars: `#FFF9F6`
- Digital safety: soft blush/lavender with subtle organic wave
- How it works: warm ivory
- Trust/privacy: pale blush or sand
- Footer: soft sand

Use waves, organic shapes, botanical elements, and gradients sparingly. Decoration must not compete with content.

## 12. Inputs and forms

Inputs: 48–52px height, `#FFFCFA` background, `1px solid #E8D5D8` border, 10px radius, 12–16px padding, Inter 16px. Focus border `#902860` and a visible focus indicator. Search bars, filters, dropdowns, and fields must share this system.

## 13. Status components

| Status | Background | Text |
|---|---|---|
| Information | `#F0E4F0` | `#48143D` |
| Success | `#E6EBD9` | `#34462A` |
| Warning | `#F8E0D8` | `#6B352A` |
| Error | `#F8D8D8` | `#7A243B` |
| Neutral | `#F5EBDD` | `#64545F` |

Use text/icon in addition to colour to convey meaning.

## 14. Accessibility

Target WCAG 2.2 AA. Provide keyboard navigation, visible focus, semantic headings, accessible labels, screen-reader support, readable text and contrast, touch targets preferably at least 44×44px, responsive text, meaningful alt text, reduced-motion support, and clear form errors. Keep the interface usable for people who may be stressed, unfamiliar with technology, or using mobile devices. Avoid unnecessary disclosure of sensitive experiences.

## 15. Motion

Use subtle, purposeful motion: card hover lift around 2px, transitions 150–200ms with ease-out. Avoid excessive animation, bouncing, dramatic zoom, or distracting motion. Respect reduced-motion preferences.

## 16. CSS variables

```css
:root {
  --hs-brand-900: #48143D;
  --hs-brand-700: #6F1D50;
  --hs-brand-600: #902860;
  --hs-brand-500: #A63A76;
  --hs-brand-100: #F8D8E8;
  --hs-brand-50: #FCECF3;

  --hs-bg-main: #FDF3EF;
  --hs-bg-soft: #FFF9F6;
  --hs-bg-card: #FFFCFA;
  --hs-bg-rose: #FCE9EF;
  --hs-bg-peach: #F8E0D8;
  --hs-bg-sand: #F5EBDD;
  --hs-bg-lavender: #F0E4F0;

  --hs-sage-700: #6F8054;
  --hs-sage-500: #8A9A68;
  --hs-sage-300: #B8C6A0;
  --hs-sage-100: #E6EBD9;
  --hs-sage-50: #F3F6EC;

  --hs-rose-500: #C66B87;
  --hs-rose-100: #F8D8D8;
  --hs-peach-500: #D99572;
  --hs-peach-100: #F8E0D8;
  --hs-lavender-500: #B88EBC;
  --hs-lavender-100: #F0E4F0;

  --hs-text-primary: #241523;
  --hs-text-heading: #48143D;
  --hs-text-secondary: #64545F;
  --hs-text-muted: #82747E;
  --hs-text-inverse: #FFFFFF;
  --hs-text-link: #902860;

  --hs-border-default: #E8D5D8;
  --hs-border-soft: #F0E1E2;
  --hs-border-brand: #D9A4BE;

  --hs-font-heading: "Lora", Georgia, serif;
  --hs-font-body: "Inter", Arial, sans-serif;

  --hs-radius-sm: 6px;
  --hs-radius-md: 10px;
  --hs-radius-lg: 12px;
  --hs-radius-xl: 16px;
  --hs-radius-2xl: 20px;
  --hs-radius-3xl: 28px;
  --hs-radius-full: 999px;

  --hs-space-1: 4px;
  --hs-space-2: 8px;
  --hs-space-3: 12px;
  --hs-space-4: 16px;
  --hs-space-5: 20px;
  --hs-space-6: 24px;
  --hs-space-8: 32px;
  --hs-space-10: 40px;
  --hs-space-12: 48px;
  --hs-space-16: 64px;
  --hs-space-20: 80px;
  --hs-space-24: 96px;

  --hs-shadow-card: 0 2px 8px rgba(72, 20, 61, 0.04);
  --hs-shadow-hover: 0 8px 24px rgba(72, 20, 61, 0.08);
  --hs-transition-fast: 150ms ease-out;
  --hs-transition-standard: 200ms ease-out;
}
```

## 17. Responsive requirements

Review desktop, tablet, and mobile. Ensure no horizontal overflow; cards stack naturally; typography scales; navigation adapts; buttons are easy to tap; forms remain usable; the hero illustration stays balanced; and content remains readable.

## 18. Implementation guidance

Use reusable design tokens and components. Refactor existing components to use the design system where practical. Avoid unnecessary duplication and dependencies. Do not alter existing business logic, routes, or functionality. Do not add backend integrations or collect personal information as part of design-system implementation.

## 19. Quality checklist

Review the homepage, Identify My Problem, Know My Rights, Find My Support, Protect Myself, Privacy & Safety, DigitalRaksha, ConsentClarity, footer, navigation, cards, buttons, forms, and mobile layouts. The entire application should feel like one cohesive, polished, accessible HerSaathi product.
