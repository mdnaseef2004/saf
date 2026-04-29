---
name: Academic Excellence
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#40493d'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f1'
  outline: '#707a6c'
  outline-variant: '#bfcaba'
  surface-tint: '#1b6d24'
  primary: '#0d631b'
  on-primary: '#ffffff'
  primary-container: '#2e7d32'
  on-primary-container: '#cbffc2'
  inverse-primary: '#88d982'
  secondary: '#2a6b2c'
  on-secondary: '#ffffff'
  secondary-container: '#acf4a4'
  on-secondary-container: '#307231'
  tertiary: '#4d5950'
  on-tertiary: '#ffffff'
  tertiary-container: '#657167'
  on-tertiary-container: '#e8f5e9'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a3f69c'
  primary-fixed-dim: '#88d982'
  on-primary-fixed: '#002204'
  on-primary-fixed-variant: '#005312'
  secondary-fixed: '#acf4a4'
  secondary-fixed-dim: '#91d78a'
  on-secondary-fixed: '#002203'
  on-secondary-fixed-variant: '#0c5216'
  tertiary-fixed: '#d9e6da'
  tertiary-fixed-dim: '#bdcabe'
  on-tertiary-fixed: '#131e17'
  on-tertiary-fixed-variant: '#3e4a41'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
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
  label-bold:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.01em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style

The brand identity for this design system is rooted in the concepts of growth, transparency, and structural support. It is designed for a scholarship platform that serves as a bridge between academic potential and institutional funding. The personality is authoritative yet accessible, focusing on "institutional warmth"—the feeling of a secure, well-funded foundation that cares about individual success.

The design style is **Corporate / Modern** with a strong leaning toward **Minimalism**. By prioritizing extreme legibility, generous whitespace, and a restricted color palette, the UI removes cognitive load for students and administrators. The interface avoids unnecessary decorative elements, instead using precise alignment and subtle depth to guide the user through complex application workflows.

## Colors

The palette is anchored by "Foundation Green," a deep, scholarly emerald that symbolizes growth and stability. This is supported by a range of functional greys and whites to maintain a "paper-like" feel, appropriate for academic documentation.

- **Primary (#2E7D32):** Used for primary actions, progress indicators, and branding moments.
- **Secondary (#1B5E20):** A deeper shade for hover states and high-contrast typography.
- **Tertiary (#E8F5E9):** A soft tint used for success backgrounds, active menu states, and highlighting.
- **Neutral (#F5F5F5):** The primary canvas color, used to reduce glare and differentiate sections from pure white (#FFFFFF) cards.

## Typography

The system utilizes **Inter** for all text to leverage its exceptional readability in digital forms and data tables. 

The scale is built on a tight ratio to ensure that even dense information (like scholarship criteria) feels organized. Use `headline-xl` sparingly for landing hero sections. `headline-lg` and `md` should define card titles and section headers. `body-sm` is reserved for table data and form helper text. Tighten letter-spacing on larger headings to maintain a modern, "locked-in" appearance.

## Layout & Spacing

This design system employs a **Fixed Grid** model for desktop, centered on a 1200px container with a 12-column structure. 

The rhythm is strictly based on a 4px baseline. Use `lg (24px)` for standard padding inside cards and `xl (40px)` for vertical section spacing. This "spacious" approach is intentional; by increasing the margins around form fields and text blocks, we reduce the user's anxiety during the application process. Content should be grouped logically using varying white-space depths rather than excessive divider lines.

## Elevation & Depth

To maintain a minimalist aesthetic while defining hierarchy, the system uses **Ambient Shadows** and **Tonal Layers**. 

The background should remain `Neutral (#F5F5F5)`, while interactive elements like cards and modals are pure `White (#FFFFFF)`. 
- **Low Elevation:** Used for cards. A soft, blurred shadow (0px 2px 12px rgba(0,0,0,0.05)) gives a "lifted paper" effect.
- **High Elevation:** Reserved for dropdowns and modals. Use a deeper shadow with more spread (0px 8px 24px rgba(0,0,0,0.08)).
- **Interactive Depth:** On hover, cards should slightly increase their shadow spread and move -2px on the Y-axis to provide tactile feedback.

## Shapes

The shape language is **Soft**. It uses a conservative 0.25rem (4px) base radius. This creates a crisp, professional look that feels slightly more contemporary than sharp corners but avoids the "playfulness" of highly rounded pills. 

Larger containers like cards use `rounded-lg` (8px) to soften the overall layout. Form inputs and buttons maintain the base 4px radius to feel precise and "form-filling" ready.

## Components

### Buttons
- **Primary:** Solid #2E7D32 with white text. High-contrast and clear.
- **Secondary:** Outlined with a 1px border of #2E7D32. Used for "Save Draft" or "Previous" actions.
- **Ghost:** No border, green text. Used for low-priority actions in tables.

### Cards
Cards are the primary container. They must have a white background, the `low-elevation` shadow, and 24px internal padding. Do not use borders on cards; let the shadow define the edge against the light grey background.

### Multi-Step Form Elements
Use a vertical or horizontal stepper with "Foundation Green" for completed steps, a green ring for the active step, and light grey for upcoming steps. Each step should be housed in a single card to focus the user's attention.

### Progress Bars
Progress bars should be thin (8px height) with a rounded-full track. The track background should be Tertiary (#E8F5E9) and the fill should be Primary (#2E7D32).

### Data Tables
Tables should be minimalist. Use `body-sm` for data. Remove vertical borders; use only 1px light grey horizontal dividers. The header row should have a subtle #F5F5F5 background with `label-bold` typography for column titles.

### Chips
For application status (e.g., "Pending", "Approved"), use chips with a 50% opacity background of the status color (Green for approved, Amber for pending) and a dark version of that color for the text.