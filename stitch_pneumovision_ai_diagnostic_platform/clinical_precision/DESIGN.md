---
name: Clinical Precision
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#45464d'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#006780'
  on-secondary: '#ffffff'
  secondary-container: '#76dcff'
  on-secondary-container: '#006077'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#0b1c30'
  on-tertiary-container: '#75859d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#b7eaff'
  secondary-fixed-dim: '#6cd3f7'
  on-secondary-fixed: '#001f28'
  on-secondary-fixed-variant: '#004e61'
  tertiary-fixed: '#d3e4fe'
  tertiary-fixed-dim: '#b7c8e1'
  on-tertiary-fixed: '#0b1c30'
  on-tertiary-fixed-variant: '#38485d'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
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
  margin-desktop: 40px
  max-width: 1440px
---

## Brand & Style

This design system is built on the pillars of **Clinical Precision** and **Human-Centric Clarity**. Designed for a high-stakes medical AI environment, the aesthetic prioritizes trust, speed of comprehension, and visual stability over decorative trends. 

The style is a refined **Corporate Modern** approach, drawing heavily from the functional minimalism of developer-centric tools like Vercel and the structured information density of modern financial dashboards. The UI must feel like a reliable diagnostic instrument: invisible when working correctly, yet authoritative when presenting critical data. We avoid all visual noise—no neon glows, no floating decorative elements, and no heavy transparency. Instead, we utilize generous whitespace and a strict 8px grid to ensure that every pixel serves a clinical purpose.

## Colors

The palette is intentionally restrained to maintain focus on medical imagery and data visualizations.

*   **Primary (Deep Navy - #0f172a):** Used for primary typography, navigation sidebars, and high-emphasis action buttons. It provides a grounded, authoritative foundation.
*   **Secondary (Clinical Cyan - #0891b2):** Reserved strictly for clinical focus areas, such as AI-detected anomalies, active selection states, or progress indicators.
*   **Neutral (Slate & Sky - #f8fafc):** A range of cool-toned grays used for background layering to prevent visual fatigue during long sessions. 
*   **Functional Colors:** Success (Emerald), Warning (Amber), and Critical (Rose) are used sparingly, following standard accessibility contrast ratios to ensure patient safety alerts are never missed.

## Typography

This design system utilizes **Inter** for all roles to leverage its exceptional legibility and systematic feel. 

Headlines use a tighter letter-spacing and semi-bold weights to appear established and clear. The body hierarchy is built on a 14px base—optimal for data-heavy SaaS environments where information density is required without sacrificing readability. Labels use a slightly heavier weight and increased tracking when in uppercase to distinguish metadata from content. 

Text color should predominantly be Slate-900 (#0f172a) for high contrast, with Slate-500 used for secondary supporting text.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. Dashboards use a fixed-width sidebar (240px) with a fluid content area that adheres to a 12-column grid system. 

*   **Spacing Rhythm:** All margins, padding, and gaps must be multiples of 8px (8, 16, 24, 32, 48, 64).
*   **Desktop:** 12 columns, 24px gutters, 40px outer margins. Content is capped at 1440px to maintain line-length readability.
*   **Tablet:** 8 columns, 16px gutters, 24px margins.
*   **Mobile:** 4 columns, 16px gutters, 16px margins. 

The focus of every screen should be singular. Complex views are broken down into logical "sections" or "cards" rather than one continuous stream of data, ensuring the clinician's eye is led to the most important metric or image immediately.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Low-Contrast Outlines** rather than dramatic shadows.

1.  **Level 0 (Background):** The base layer is #f8fafc (Sky-50).
2.  **Level 1 (Cards/Surface):** White (#ffffff) surfaces with a subtle 1px border (#e2e8f0). This is the primary container for data.
3.  **Level 2 (Popovers/Dropdowns):** White surfaces with a refined ambient shadow: `0px 4px 6px -1px rgba(0, 0, 0, 0.1), 0px 2px 4px -1px rgba(0, 0, 0, 0.06)`.

Avoid any "stacking" of shadows. If an element is elevated, its surrounding environment should remain flat to keep the interface grounded and professional.

## Shapes

The shape language is conservative and precise. 

A **Soft (4px - 8px)** roundedness is applied to all interactive elements and containers. 
*   **4px (Base):** Standard buttons, input fields, checkboxes, and small chips.
*   **8px (Large):** Main content cards and modal containers.

This slight rounding "humanizes" the technical nature of the AI platform without appearing playful or consumer-grade. Sharp corners (0px) are reserved for data table headers and divider lines to maintain a "grid" feel.

## Components

### Buttons
*   **Primary:** Deep Navy (#0f172a) background, white text. No gradients. 4px corner radius.
*   **Secondary:** White background, 1px border (#e2e8f0), Navy text.
*   **Clinical:** Cyan (#0891b2) background for actions specifically related to AI analysis.

### Input Fields
*   Minimalist style. 1px border (#cbd5e1), 4px radius. On focus, the border changes to Navy (#0f172a) with a subtle 2px light blue halo.

### Data Tables
*   The heart of the diagnostic UI. Use 12px uppercase labels for headers. Row height is a generous 48px or 56px to ensure touch-friendly interaction and legibility. Subtle zebra-striping (Sky-50) is used for long datasets.

### Medical Imaging Cards
*   Dark-themed containers for X-rays and CT scans to maximize image contrast. Labels and AI overlays use the Clinical Cyan for high visibility against grayscale images.

### Status Chips
*   Small, 4px rounded indicators. Use a light background tint with a darker text color (e.g., Light Green background with Dark Green text for "Normal" results).