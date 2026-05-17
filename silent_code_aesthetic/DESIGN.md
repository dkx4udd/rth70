---
name: Silent Code Aesthetic
colors:
  surface: '#101419'
  surface-dim: '#101419'
  surface-bright: '#363940'
  surface-container-lowest: '#0b0e14'
  surface-container-low: '#181c22'
  surface-container: '#1c2026'
  surface-container-high: '#262a31'
  surface-container-highest: '#31353c'
  on-surface: '#e0e2eb'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e0e2eb'
  inverse-on-surface: '#2d3137'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#b9c7e4'
  on-secondary: '#233148'
  secondary-container: '#3c4962'
  on-secondary-container: '#abb9d6'
  tertiary: '#dcfcff'
  on-tertiary: '#00363b'
  tertiary-container: '#80e9f4'
  on-tertiary-container: '#006971'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#d6e3ff'
  secondary-fixed-dim: '#b9c7e4'
  on-secondary-fixed: '#0d1c32'
  on-secondary-fixed-variant: '#39475f'
  tertiary-fixed: '#8af2fd'
  tertiary-fixed-dim: '#6cd6e0'
  on-tertiary-fixed: '#002022'
  on-tertiary-fixed-variant: '#004f55'
  background: '#101419'
  on-background: '#e0e2eb'
  surface-variant: '#31353c'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.2em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  container-max: 1440px
---

## Brand & Style

The design system is engineered for the atmospheric and industrial world of RTH70. It evokes a "Cold Digital" personality—one that feels both surgically precise and deeply immersive. The target audience consists of techno enthusiasts and audiophiles who value a technical, high-performance interface that mirrors the artist's sonic landscape.

The visual direction is a hybrid of **Glassmorphism** and **Modern Industrialism**. It utilizes translucent, frosted surfaces to suggest depth and atmospheric "mist," contrasted against sharp, high-contrast typography and glowing neon accents that simulate the pulse of hardware circuitry. The emotional response should be one of focused immersion, echoing the isolation and energy of a dark warehouse rave.

## Colors

This design system is strictly **dark mode by default**. The palette is derived from deep-sea obsidians and digital cyans to recreate the "Into Silent Code" aesthetic.

- **Primary (#00F0FF):** A vibrant, glowing cyan used for interactive states, key highlights, and data visualization. It represents the "code" and the light within the dark.
- **Secondary (#0A192F):** A deep, desaturated navy used for surface layers and glass containers to provide a sense of atmospheric depth.
- **Tertiary (#008F99):** A muted teal used for secondary interactive elements and decorative glows to prevent visual fatigue.
- **Neutral (#020408):** A near-black foundation that provides maximum contrast for the cyan accents.

All colors must maintain high accessibility standards against the dark background, utilizing the primary cyan primarily for critical information and calls to action.

## Typography

The typography strategy focuses on a hierarchy of "Human vs. Machine." 

- **Human Elements:** Headlines and body copy use **Inter**. It is clean, legible, and modern. Headlines should be set with tight tracking and heavy weights to create a sense of structural impact.
- **Machine Elements:** Meta-data, timestamps, and technical specs use **JetBrains Mono**. This monospaced font reinforces the "code" theme and the technical nature of techno production.

Use all-caps with generous letter spacing for labels to create an industrial, utilitarian feel. Headlines should be used sparingly but at large scales to dominate the visual field.

## Layout & Spacing

The layout philosophy is a **Fixed Precision Grid**. Given the technical theme, elements should feel mathematically placed rather than organic.

- **Grid:** A 12-column grid on desktop with 24px gutters. Content is strictly aligned to the grid to maintain an industrial, structured appearance.
- **Rhythm:** An 8px base unit governs all padding and margins. Use larger spacing increments (32px, 48px, 64px) to create the "atmospheric" whitespace characteristic of the album art.
- **Mobile:** Transition to a 4-column grid. Margins compress to 16px, and vertical spacing is reduced to maintain density on smaller screens.

## Elevation & Depth

Hierarchy is established through **optical translucency** rather than traditional shadows.

1.  **The Void (Level 0):** The base background layer in Pitch Black (#020408).
2.  **Atmospheric Glass (Level 1):** Semi-transparent surfaces (Secondary Color at 40% opacity) with a `24px` backdrop blur. These surfaces should have a thin, 1px border at 20% white to define their edges.
3.  **Active Pulse (Level 2):** Elements that are interactive or "hot" feature a 1px border in Primary Cyan (#00F0FF) with a subtle outer glow (`0 0 12px rgba(0, 240, 255, 0.4)`).

Avoid standard drop shadows; instead, use inner glows and backdrop filters to create a feeling of looking through a digital lens.

## Shapes

The shape language is primarily **Soft Industrial**. 

- **Corner Radius:** A default radius of `0.25rem` (4px) is used for buttons and input fields to keep them sharp and technical without being aggressive. 
- **Large Containers:** Cards and modal containers can use `0.5rem` (8px) to provide a subtle structural frame for the glassmorphism effects.
- **Data Points:** Small indicators, such as status lights or toggle pips, should be sharp (0px) or perfectly circular to mimic hardware LEDs.

## Components

### Buttons
- **Primary:** Filled Primary Cyan with black text for maximum contrast. No border.
- **Secondary:** Ghost style with 1px Cyan border. On hover, the border gains a glow effect and the background fills at 10% opacity.
- **Tertiary:** Monospaced label with an underline that expands on hover.

### Cards
- Utilizes the "Atmospheric Glass" elevation style. Borders should be crisp. Content inside should be padded by at least 24px to allow the background blur to be perceived.

### Input Fields
- Dark backgrounds with 1px desaturated teal borders. 
- Placeholder text must be monospaced (JetBrains Mono) at 50% opacity. 
- On focus, the border turns Primary Cyan with a subtle pulse animation.

### Chips & Tags
- Rectangular with 2px radius. 
- Monospaced text. 
- Backgrounds should be highly transparent (10-15%) with a high-contrast label color.

### Technical Elements
- **Waveform Displays:** Use Primary Cyan for active frequency data.
- **Status Indicators:** Small square LEDs that glow when active, mimicking synthesizer hardware.