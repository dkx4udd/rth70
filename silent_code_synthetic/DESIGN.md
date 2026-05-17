---
name: Silent Code Synthetic
colors:
  surface: '#101417'
  surface-dim: '#101417'
  surface-bright: '#36393e'
  surface-container-lowest: '#0b0f12'
  surface-container-low: '#181c20'
  surface-container: '#1c2024'
  surface-container-high: '#272a2e'
  surface-container-highest: '#323539'
  on-surface: '#e0e2e8'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e0e2e8'
  inverse-on-surface: '#2d3135'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#c8c6c7'
  on-secondary: '#313031'
  secondary-container: '#4a494a'
  on-secondary-container: '#bab8b9'
  tertiary: '#f7f5f9'
  on-tertiary: '#2f3033'
  tertiary-container: '#dad9dd'
  on-tertiary-container: '#5e5e62'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#e5e2e3'
  secondary-fixed-dim: '#c8c6c7'
  on-secondary-fixed: '#1c1b1c'
  on-secondary-fixed-variant: '#474647'
  tertiary-fixed: '#e3e2e6'
  tertiary-fixed-dim: '#c7c6ca'
  on-tertiary-fixed: '#1a1b1e'
  on-tertiary-fixed-variant: '#46474a'
  background: '#101417'
  on-background: '#e0e2e8'
  surface-variant: '#323539'
typography:
  display-lg:
    fontFamily: JetBrains Mono
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: JetBrains Mono
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-md:
    fontFamily: JetBrains Mono
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.1em
  code-data:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.4'
    letterSpacing: '0'
spacing:
  unit: 4px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  container-max: 1440px
---

## Brand & Style

The design system is a high-fidelity interface built for the cold, rhythmic precision of techno music. It targets an audience that appreciates the intersection of mechanical engineering and synthetic soundscapes. The brand personality is clinical, immersive, and uncompromisingly modern.

The visual style is a hybrid of **Modern Minimalism** and **Technological Brutalism**. It utilizes a "Total Dark" aesthetic where depth is defined not by light, but by the absence of shadow and the presence of luminescent glow. Interfaces should feel like a specialized piece of hardware—a digital rack unit or a console found in an underground facility. Visual hierarchy is established through extreme contrast between deep-space backgrounds and razor-sharp, glowing typography.

## Colors

The palette is rooted in the "Void" palette—a range of almost-black grays that provide a foundation for monochromatic light. 

- **Primary (Electric Cyan):** Used exclusively for high-priority interactive states, key data visualizations, and "active" status indicators. It should carry a subtle 2px Gaussian blur to simulate a glow effect.
- **Secondary (Obsidian):** The primary background color. It is a true, deep matte black used to ground the interface.
- **Tertiary (Graphite):** Used for container layering and panel separation to provide subtle structural depth.
- **Accent/Alert (Static White):** Pure white is reserved for primary headlines and essential data points to ensure maximum legibility against the dark background.

## Typography

Typography in this design system functions as a functional data readout. The mix of **JetBrains Mono** for structural headers and **Inter** for body content creates a balance between industrial utility and modern readability.

- **Display Text:** Large-scale headlines should use tight letter spacing to feel dense and impactful.
- **Monospaced Accents:** Use monospaced labels for metadata, timestamps, and secondary navigation to reinforce the "code" narrative.
- **Glow Effects:** Primary headlines can occasionally utilize a `text-shadow` in the Primary color (0px 0px 8px) to signify active sections or "now playing" titles.

## Layout & Spacing

The layout philosophy follows a **Fixed-Fluid Hybrid**. Content is contained within a 12-column grid on desktop, but margins are generous to allow the dark background to "breathe," evoking a sense of vast, empty space.

- **Rhythm:** All spacing is based on a 4px base unit to ensure mechanical precision. 
- **Grid:** Use thin (1px) borders in Tertiary color to define grid lanes instead of traditional gutters where a more industrial look is required.
- **Mobile:** Reflow content into a single column with a focus on verticality. Horizontal swiping is reserved for album carousels or waveform seeking.

## Elevation & Depth

This design system avoids traditional drop shadows. Depth is achieved through **Tonal Layering** and **Luminescent Borders**.

- **Level 0 (Base):** Obsidian (#0A0A0B) for the main application background.
- **Level 1 (Panel):** Graphite (#1A1B1E) with a 1px solid border (#2A2B2E).
- **Level 2 (Interactive):** Surfaces that respond to hover or focus should gain a Primary color inner-stroke or a subtle outer glow.
- **Glassmorphism:** Use only for transient elements (modals, overlays) with a high-strength blur (20px+) and very low opacity (10%) white tint to simulate a heavy glass terminal screen.

## Shapes

The shape language is strictly **Sharp (0)**. To maintain the cold, mechanical feel, avoid all rounded corners unless representing organic audio waves or circular hardware knobs. 

- **Hard Edges:** Every button, card, and input field must have 90-degree corners. 
- **Diagonal Cuts:** For a more aggressive look, use 45-degree clipped corners (chamfers) on primary action buttons or decorative frame elements.

## Components

- **Buttons:** Primary buttons are transparent with a 1px Primary color border and Primary text. On hover, the button fills with Primary color and text flips to Secondary (Black).
- **Inputs:** Input fields are underlined only, using a 1px Gray-800 line that turns into a glowing Primary color line when focused.
- **Waveforms:** The central component of the system. Visualized as a 1px high-density line graph in Primary color, with a faint vertical "scanline" tracking progress.
- **Chips/Status:** Small, sharp-edged rectangles with monospaced text. Use Primary color for "Live" or "Active" states.
- **Cards:** Cards do not use background fills; they are defined by a 1px border on all sides or just the top and bottom to create a "list-frame" look.
- **Data Readouts:** Use small monospaced labels above values to give the impression of a hardware diagnostic tool.