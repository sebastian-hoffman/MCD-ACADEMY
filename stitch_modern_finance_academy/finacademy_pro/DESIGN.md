---
name: FinAcademy Pro
colors:
  surface: '#031427'
  surface-dim: '#031427'
  surface-bright: '#2a3a4f'
  surface-container-lowest: '#000f21'
  surface-container-low: '#0b1c30'
  surface-container: '#102034'
  surface-container-high: '#1b2b3f'
  surface-container-highest: '#26364a'
  on-surface: '#d3e4fe'
  on-surface-variant: '#c5c6cd'
  inverse-surface: '#d3e4fe'
  inverse-on-surface: '#213145'
  outline: '#8f9097'
  outline-variant: '#44474d'
  surface-tint: '#b9c7e4'
  primary: '#b9c7e4'
  on-primary: '#233148'
  primary-container: '#0a192f'
  on-primary-container: '#74829d'
  inverse-primary: '#515f78'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#e7bf99'
  on-tertiary: '#432b10'
  tertiary-container: '#281400'
  on-tertiary-container: '#9d7b5a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#b9c7e4'
  on-primary-fixed: '#0d1c32'
  on-primary-fixed-variant: '#39475f'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffdcbd'
  tertiary-fixed-dim: '#e7bf99'
  on-tertiary-fixed: '#2b1701'
  on-tertiary-fixed-variant: '#5d4124'
  background: '#031427'
  on-background: '#d3e4fe'
  surface-variant: '#26364a'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Montserrat
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
  headline-sm:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style
The design system embodies a "Tech-Forward Institutional" aesthetic. It balances the gravitas of traditional finance with the agility of a modern fintech platform. The core personality is authoritative yet accessible, using deep immersive backgrounds to create a focused learning environment.

The visual style is a hybrid of **Modern Corporate** and **Glassmorphism**. High-density information is organized through clear hierarchies, while interactive elements utilize frosted-glass effects and subtle glow states to signify their "digital-first" nature. The emotional response should be one of confidence, precision, and clarity.

## Colors
The palette is anchored by "Deep Navy," which serves as the primary canvas for the entire experience, ensuring high visual comfort during long study sessions. 

- **Primary (Navy):** Used for deep backgrounds and structural elements.
- **Secondary (Success Green):** Reserved exclusively for action-oriented elements, progress indicators, and "Financial Growth" signals.
- **Neutrals (Slate Grays):** Utilized for secondary text and borders to maintain a soft contrast against the navy background.
- **Glass Effects:** Semi-transparent layers are used for cards to create depth without cluttering the UI with heavy solid colors.

## Typography
The typography system uses a dual-font approach to differentiate between brand storytelling and functional learning. 

**Montserrat** is used for headlines to provide a bold, geometric, and confident presence. Its wide stance suggests stability. 

**Hanken Grotesk** is the workhorse for all body copy and interface labels. It was chosen for its high legibility in data-dense environments and its modern, sharp terminals which feel more "fintech" than traditional neo-grotesques. 

Large display type should use tighter letter-spacing to maintain impact, while labels should be slightly tracked out for better readability at small scales.

## Layout & Spacing
This design system utilizes a **12-column fluid grid** for desktop, collapsing to a **4-column grid** for mobile devices. 

The spacing rhythm is built on an **8px linear scale**. Layouts should prioritize generous vertical "breathing room" (stack-lg) between major sections to prevent the dark UI from feeling claustrophobic. 

Content cards should be grouped using "stack-sm" for related data and "stack-md" for distinct interactive modules. Inner padding for cards must always be at least 24px (3 units) to maintain a premium, spacious feel.

## Elevation & Depth
Depth is expressed through **Glassmorphism and Tonal layering** rather than traditional heavy shadows.

- **Level 0 (Background):** The Deep Navy base (#0A192F).
- **Level 1 (Cards):** Subtle semi-transparent surfaces with a `backdrop-filter: blur(12px)`. These surfaces should have a 1px border of `rgba(255, 255, 255, 0.1)` to define their edges against the dark background.
- **Level 2 (Modals/Popovers):** Increased opacity and a soft, wide-spread shadow (0px 20px 40px rgba(0,0,0,0.4)) to lift the element clearly above the content.

Interactive elements (like hover states) should utilize a subtle "Inner Glow" using the Success Green at very low opacity to simulate light emitting from the screen.

## Shapes
The shape language is defined by **Extra Large Roundedness**. Following the "2xl" requirement, main UI containers and cards utilize a 1rem (16px) base radius, while large sections or hero image containers can scale up to 1.5rem (24px).

This softness is intentional; it offsets the "coldness" of the dark navy and technical data, making the academy feel more welcoming and modern. Small elements like checkboxes or utility tags should maintain a smaller 4px radius to ensure they feel precise.

## Components

### Buttons
- **Primary:** Solid Success Green (#10B981) with Navy text. High contrast, used for the main CTA.
- **Secondary:** Outlined with 1.5px Success Green, transparent background. Transitions to a soft green glow on hover.
- **Ghost:** No background or border, Slate gray text, used for less prominent actions.

### Cards (Learning Modules)
Cards are the primary vehicle for content. They must use the glassmorphism treatment: 
- `background: rgba(255, 255, 255, 0.03)`
- `border: 1px solid rgba(255, 255, 255, 0.08)`
- Top-heavy layout: High-quality financial photography at the top with a subtle gradient overlay to ensure text legibility.

### Input Fields
Inputs should be dark-themed with a "Navy-900" background and a 1px border. On focus, the border transitions to Success Green with a subtle 4px outer glow of the same color.

### Progress Indicators
Linear bars using the Success Green for the "filled" state and a semi-transparent Navy for the "unfilled" track. This reinforces the "growth" metaphor central to the academy.