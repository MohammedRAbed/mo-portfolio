---
name: Mohammed Abed’s portfolio
description: A bilingual portfolio based on the Pixel banner, with emerald ink, orange hatching and two pixel portraits.
colors:
  paper: '#edf8ee'
  sheet: '#d2efdf'
  ink: '#102e2a'
  muted: '#385751'
  accent: '#00775b'
  on-accent: '#f6fff8'
  line: '#a5cebc'
  strong-line: '#588075'
  orange: '#f65b1c'
  contact: '#d2efdf'
  field: '#f8fff9'
  available: '#00985c'
  dark-paper: '#0a1c1b'
  dark-sheet: '#12302a'
  dark-ink: '#edfff3'
  dark-muted: '#b1d3c6'
  dark-accent: '#63f6b4'
  dark-on-accent: '#09271f'
  dark-line: '#30584d'
  dark-strong-line: '#719e90'
  dark-orange: '#ff8346'
  dark-contact: '#12302a'
  dark-field: '#0a211e'
  dark-available: '#5afcac'
typography:
  title:
    fontFamily: Barlow Condensed, sans-serif
    fontWeight: 400
  subtitle:
    fontFamily: JetBrains Mono, sans-serif
    fontWeight: 400
  label:
    fontFamily: Chakra Petch, sans-serif
    fontWeight: 400
  marker:
    fontFamily: Permanent Marker, sans-serif
    fontWeight: 400
  body:
    fontFamily: Hedvig Letters Sans, sans-serif
    fontWeight: 400
  emphasis:
    fontFamily: DM Sans, sans-serif
    fontWeight: 700
  arabic-title:
    fontFamily: Changa, sans-serif
    fontWeight: 800
  arabic-subtitle:
    fontFamily: Alexandria, sans-serif
    fontWeight: 500
  arabic-body:
    fontFamily: IBM Plex Sans Arabic, sans-serif
    fontWeight: 400
  arabic-emphasis:
    fontFamily: Alexandria, sans-serif
    fontWeight: 700
  arabic-fallback:
    fontFamily: Tajawal, sans-serif
    fontWeight: 700
rounded:
  control: 2px
components:
  button-primary:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.on-accent}'
    rounded: '{rounded.control}'
    padding: 10px 24px
  button-secondary:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.accent}'
    rounded: '{rounded.control}'
    padding: 10px 24px
  button-contact:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
    rounded: '{rounded.control}'
    padding: 8px 20px
  filter-selected:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
    rounded: '{rounded.control}'
    padding: 10px 16px
  field:
    backgroundColor: '{colors.field}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: 13px 16px
  tag:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.muted}'
    rounded: '{rounded.control}'
    padding: 3px 8px
  current:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.accent}'
    rounded: '{rounded.control}'
    padding: 12px 0
  heading:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: '0'
---

# Mohammed Abed’s portfolio

## Overview

**Pixel**

Carry the LinkedIn banner into the portfolio through the two-line name, stepped arrow and small stack of isometric cubes. The suit portrait introduces Mohammed. The hoodie portrait accompanies his first-person account in About.

Give the first three projects room to explain who uses each product and what it does. Preserve the original colors and detail of the work itself.

- Emerald actions and orange hatching on pale green or deep teal.
- Live headings in both writing systems.
- Full-width featured projects followed by an expandable grid.

## Colors

Use paper for the page and sheet for the technology strip, About and work history. Keep prose in ink or muted ink. The surname, primary actions, skill icons and active links use emerald by day and mint by night. Reserve orange for stripes, separators and small blocks. The original MA monogram follows the accent in the header and footer. The favicon uses white on emerald.

## Typography

Use uppercase Barlow Condensed for English display text, JetBrains Mono for the role and About lead, and Chakra Petch for English controls. Limit Permanent Marker to availability. Set English paragraphs in Hedvig Letters Sans and supporting titles in DM Sans.

Use Changa for Arabic headings, Alexandria for labels and the role, and IBM Plex Sans Arabic for prose. Allow 1.85 line height for Arabic body text and 1.65 for English. Mirror the arrow and cubes in Arabic. Keep the portrait in its original orientation in both languages. Keep both names on two lines.

## Layout

Cap content at 1200 CSS pixels. Collapse navigation at 960 pixels. Stack the introduction and featured project layouts at 760. Alternate cover placement on wider screens. The remaining grid changes from three columns to two below 960 pixels and one below 600. Keep disclosure row calculations aligned in [globals.css](src/app/globals.css) and [ProjectGrid.tsx](src/components/ProjectGrid.tsx).

## Elevation & Depth

Use fine rules between projects and skill groups. The portrait sits flush with the technology strip. Keep the gallery over a dim backdrop and the sticky header clear of anchor destinations.

## Shapes

Use 2px corners on controls and fields. A circular dot signals availability. Use a subtle square texture across all sections, strongest at the edges. Stagger the cube entrances beside Skills and Education on scroll. Stripe underlines repeat every 13px at 119 degrees.

## Components

- **Navigation.** Put Projects first. Underline the active section, name the destination language and move Contact into the mobile menu.
- **Introduction.** Pair availability with location. Lead to work samples and the CV. Reveal the portrait in twelve steps, assemble the cubes in sequence and trace the arrow. Pulse availability only while visible.
- **Projects.** Show Samir Mansour Bookshop, Elyaa Store and Luqta one at a time in normal scroll order. More projects adds the remaining six entries. Give each featured project its own disclosure row. Start grid grouping again after the third. Preserve filters, implementation notes and captioned screenshots.
- **Gallery.** Support thumbnails, buttons, arrow keys and horizontal touch swipes. Escape closes the dialog or open menu.
- **About and skills.** Connect the Android internship to the bookstore and marketplace work. Keep a direct contact link. On phones wrap tools beneath their category headings.
- **Experience and education.** Keep role, employer, dates and engagement type visible. Expand technologies and notes together. Keep qualifications and institutions in two compact education records.
- **Contact and footer.** Keep the address selectable and fields opaque. Use visible labels and localized feedback. Group the wordmark, Gaza credit and social links in the footer. Reveal the return control after scrolling.

## Do's and Don'ts

### Do

- Keep technology names left to right in both languages.
- Reveal keyboard destinations immediately and show final states under reduced motion.
- Use the supplied portfolio content or CV for project claims.

### Don't

- Avoid tracking Arabic text or crowding dots and vowel marks with a stripe.
- Keep decorative textures off project screenshots and form fields.
- Avoid mirroring the portrait when the reading direction changes.
