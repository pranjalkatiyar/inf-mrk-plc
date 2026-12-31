---
name: 'Remix of Auralis Saas Landing Page'
description: 'Migrated visual design tokens and aesthetic guidelines deterministically extracted from legacy Hatter project.'
title: 'Remix of Auralis Saas Landing Page'
version: 1.0.0
generated: true
colors:
  primary: '#ffffff'
  on-primary: '#000000'
  primary-hover: '#d9d9d9'
  secondary: '#10b981'
  accent: '#3b82f6'
  neutral: '#0f172a'
  surface: '#ffffff'
  on-surface: '#0f172a'
  on-surface-variant: '#475569'
  surface-dim: '#f8fafc'
  surface-container: '#f1f5f9'
  background: '#ffffff'
  text-primary: '#0f172a'
  text-secondary: '#475569'
  text-muted: '#94a3b8'
  border: '#e2e8f0'
  outline: '#e2e8f0'
  border-subtle: '#f1f5f9'
  error: '#D83D3D'
  success: '#0C875E'
typography:
  display-lg:
    fontFamily: 'Inter'
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.2
  display-lg-mobile:
    fontFamily: 'Inter'
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.25
  headline-lg:
    fontFamily: 'Inter'
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
  headline-md:
    fontFamily: 'Inter'
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.25
  headline-sm:
    fontFamily: 'Inter'
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.3
  title-lg:
    fontFamily: 'Inter'
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  body-md:
    fontFamily: 'Inter'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: 'Inter'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-sm:
    fontFamily: 'Inter'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  xl: 12px
  full: 9999px
spacing:
  unit: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
breakpoints:
  sm: 640px
  md: 768px
  lg: 1024px
  xl: 1280px
  2xl: 1536px
containers:
  sm: 640px
  md: 768px
  lg: 1024px
  xl: 1280px
motion:
  fast:
    duration: 150ms
    timingFunction: ease-out
  standard:
    duration: 250ms
    timingFunction: ease-in-out
---

# Design System Specification

## Overview
Migrated visual design tokens and aesthetic guidelines deterministically extracted from legacy Hatter project.

## Colors
- **Primary**: #ffffff
- **On-Primary**: #000000
- **Secondary**: #10b981
- **Neutral Surface**: #0f172a
- **Accent**: #3b82f6

### Color Palette
| Role | Token | Hex | Swatch | Luminance | Usage |
| :--- | :--- | :--- | :---: | :---: | :--- |
| Primary Brand | `colors.primary` | #ffffff | ■ | 1.00 | Main action buttons, active navigation links, branding accents |
| On-Primary | `colors.on-primary` | #000000 | ■ | 0.00 | High-contrast text on primary background |
| Primary Hover | `colors.primary-hover` | #d9d9d9 | ■ | 0.69 | Hover states for primary interactive elements |
| Secondary | `colors.secondary` | #10b981 | ■ | 0.36 | Auxiliary badges, chips, secondary highlights |
| Neutral Surface | `colors.neutral` | #0f172a | ■ | 0.01 | Card surfaces, modal backdrops, containers |
| Accent | `colors.accent` | #3b82f6 | ■ | 0.24 | Highlights, focus rings, callouts |
| Surface | `colors.surface` | #ffffff | ■ | 1.00 | Card containers, modal backgrounds |
| Surface Dim | `colors.surface-dim` | #f8fafc | ■ | 0.95 | Table headers, secondary card backgrounds |
| Surface Container | `colors.surface-container` | #f1f5f9 | ■ | 0.91 | Recessed containers, form input backgrounds |
| Page Background | `colors.background` | #ffffff | ■ | 1.00 | Main viewport canvas background |
| Primary Text | `colors.text-primary` | #0f172a | ■ | 0.01 | Headings, primary readable content |
| Secondary Text | `colors.text-secondary` | #475569 | ■ | 0.09 | Subtitles, helper text |
| Muted Text | `colors.text-muted` | #94a3b8 | ■ | 0.36 | Placeholder text, disabled labels |
| Border | `colors.border` | #e2e8f0 | ■ | 0.80 | Dividers, card borders |
| Border Subtle | `colors.border-subtle` | #f1f5f9 | ■ | 0.91 | Subtle container borders |
| Error | `colors.error` | #D83D3D | ■ | 0.19 | Destructive actions, validation errors (WCAG AA 4.51:1 on surface) |
| Success | `colors.success` | #0C875E | ■ | 0.21 | Positive status confirmation (WCAG AA 4.52:1 on surface) |

## Typography
- **Display Font**: Inter
- **Body Font**: Inter
- **Base Size**: 16px
- **Scale**: 1.25 (Major Third)
- **Responsive Scaling**: Pair mobile-first display and heading tokens with breakpoint overrides so long headlines never clip or wrap awkwardly on narrow viewports (`text-display-lg-mobile md:text-display-lg` for hero headings, `text-headline-sm md:text-headline-lg` for section headers, and `text-body-sm md:text-body-md` for dense card copy).

### Typography Scale
| Level | Font Family | Desktop / Mobile Size | Weight | Line Height | Tailwind Class | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Display | Inter | 48px / 36px | 700 (Bold) | 1.2 / 1.25 | `text-display-lg-mobile md:text-display-lg` | Hero section headlines |
| Headline | Inter | 32px / 24px | 600–700 | 1.25 / 1.3 | `text-headline-sm md:text-headline-lg` | Page section titles, modal headers |
| Title | Inter | 20px | 600 (Semibold) | 1.3 | `text-title-lg` | Card titles, group headers |
| Body | Inter | 16px / 14px | 400 (Regular) | 1.5 | `text-body-sm md:text-body-md` | Main paragraph text, list items |
| Caption | Inter | 12px | 500 (Medium) | 1.5 | `text-label-sm` | Timestamps, footnotes, tooltips |

## Layout & Spacing
- **Base Grid**: 8px
- **Canvas Shelf Spacing**: 80px
- **Responsive Container**: `max-w-[1280px] mx-auto` with fluid horizontal padding (`16px` mobile, `24px` tablet, `32px` desktop: `px-4 sm:px-6 lg:px-8`).

### Responsive Breakpoints & Grid
| Tier | Breakpoint | Reference Viewport | Columns | Gutter | Screen Margin | Layout Behavior |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Mobile | `default` (`< 640px`) | 390px | 4-col | 16px (`gap-4`) | 16px (`px-4`) | Single-column stacked cards; collapsible drawer nav |
| Small / Phablet | `sm` (`>= 640px`) | 640px | 4-col | 16px (`gap-4`) | 24px (`px-6`) | 2-column compact grids where cards are <= 280px |
| Tablet | `md` (`>= 768px`) | 768px | 8-col | 24px (`gap-6`) | 24px (`px-6`) | 2-column splits, inline filter bars, centered modals |
| Laptop | `lg` (`>= 1024px`) | 1024px | 12-col | 24px (`gap-6`) | 32px (`px-8`) | Persistent `248px` app sidebar, 3-column card grids |
| Desktop | `xl` (`>= 1280px`) | 1280px–1440px | 12-col | 32px (`gap-8`) | 32px (`px-8`) | Full 12-column editorial/marketplace grids, 4-col shelves |

### Spacing & Geometry
- **Base Grid**: 8px baseline (`xs: 4px`, `sm: 8px`, `md: 16px`, `lg: 24px`, `xl: 32px`, `2xl: 48px`, `3xl: 64px`).
- **Border Radius**: 2px (`rounded-sm`), 4px (`rounded`), 6px (`rounded-md`), 8px (`rounded-lg`), 12px (`rounded-xl`), 9999px (`rounded-full`).

## Elevation & Depth
- **Flat Surface (`shadow-none`)**: Base page canvas and inline cards.
- **Raised Surface (`shadow-sm` / `shadow-md`)**: Interactive cards, dropdown menus, and sticky headers.
- **Overlay Surface (`shadow-xl`)**: Modals, drawers, and floating popovers.

## Shapes
- **Border Radius**: rounded-full (9999px)
- **Card Radius**: rounded-xl (12px)

## Motion & Micro-interaction
- **Fast (`150ms ease-out`)**: Button hover states, focus rings, and toggle switches.
- **Standard (`250ms ease-in-out`)**: Drawer transitions, modal entrances, and tab switches.

## Voice & Content Strategy
- **Clarity First**: Use concise, action-oriented labels for interactive controls and navigation.
- **Consistent Hierarchy**: Pair clear section headings with scannable supporting copy.

## Do's and Don'ts
- **Do**: Design mobile-first (`390px`), then layer `sm:`, `md:`, `lg:`, and `xl:` overrides using `DESIGN.md` and `tailwind.config.js` tokens.
- **Do**: Ensure all mobile (`< 768px`) interactive targets meet a minimum `44px × 44px` hit area.
- **Don't**: Introduce fixed pixel widths on page containers or data tables without `w-full` / `max-w-*` or `overflow-x-auto` fallbacks.
- **Don't**: Introduce ad-hoc hardcoded hex values or off-grid spacing when a design system token exists.

## Component Guidelines
- **Buttons**: Primary buttons use `bg-primary hover:bg-primary-hover text-on-primary rounded font-medium px-4 py-2.5 min-h-[44px] md:min-h-0`. Secondary buttons use `bg-surface-container hover:bg-surface-dim text-text-primary border border-border rounded px-4 py-2.5 min-h-[44px] md:min-h-0`.
- **Cards**: Surface containers use `bg-surface border border-border rounded-lg p-4 md:p-6`.
- **Inputs**: Form fields use `bg-surface border border-border focus:border-accent text-text-primary rounded px-3 py-2.5 w-full`.
- **Navigation & App Shell**: Sticky top bars (`h-[72px]`) collapse secondary links into a mobile menu drawer below `md` (`768px`). Admin and workspace sidebars (`248px`) remain persistent at `lg+` (`1024px`) and collapse into a slide-over drawer below `lg`.
- **Tables & Modals**: Wrap wide tables in `overflow-x-auto` or stack into key-value cards below `md`. Render modals as full-width bottom sheets or `mx-4` panels on mobile, and `max-w-lg` centered dialogs at `md+`.
