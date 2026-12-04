---
name: Mohammed Abed’s portfolio
description: A software manual in paper, claret ink, and engraved illustrations.
colors:
  paper: '#f6f0e3'
  sheet: '#ebe3d0'
  ink: '#302c25'
  muted: '#655e52'
  claret: '#7d303e'
  line: '#c4bbaa'
  strong-line: '#82796a'
  olive: '#52643d'
  band: '#432c32'
  on-band: '#fbf0d9'
  dark-paper: '#272421'
  dark-sheet: '#302c28'
  dark-ink: '#f3e9d6'
  dark-muted: '#c1b5a3'
  dark-claret: '#eda3a5'
  dark-line: '#554d44'
  dark-strong-line: '#928477'
  dark-olive: '#bad19d'
  dark-band: '#38232b'
  mark-ink: '#a46e67'
  dark-mark-ink: '#c59a87'
typography:
  display:
    fontFamily: Gloock, Georgia, serif
    fontSize: clamp(4.4rem, 7.65vw, 7.1rem)
    fontWeight: 400
    lineHeight: 0.93
    letterSpacing: -0.035em
  display-stacked:
    fontFamily: Gloock, Georgia, serif
    fontSize: clamp(3rem, 15vw, 6rem)
    fontWeight: 400
    lineHeight: 0.93
    letterSpacing: -0.035em
  headline:
    fontFamily: Gloock, Georgia, serif
    fontSize: clamp(2.5rem, 4.7vw, 4.4rem)
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.035em
  title:
    fontFamily: Gloock, Georgia, serif
    fontSize: clamp(1.42rem, 2vw, 2rem)
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: -0.035em
  emphasis:
    fontFamily: Baskervville, Georgia, serif
    fontWeight: 400
  body:
    fontFamily: Hedvig Letters Sans, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: Barlow Condensed, sans-serif
    fontSize: 0.85rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.11em
  arabic-display:
    fontFamily: Thmanyah Serif Display, Amiri, Georgia, serif
    fontSize: clamp(4.2rem, 7.5vw, 7rem)
    fontWeight: 700
    lineHeight: 1.08
  arabic-body:
    fontFamily: IBM Plex Sans Arabic, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  code:
    fontFamily: Courier Prime, monospace
    fontSize: 0.81rem
    fontWeight: 400
    lineHeight: 1.5
rounded:
  square: 0px
  circle: 50%
spacing:
  social-gap: 8px
  control-gap: 12px
  heading-gap: 24px
  section-block: clamp(54px, 5.8vw, 84px)
components:
  button-primary:
    textColor: '{colors.paper}'
    backgroundColor: '{colors.claret}'
    rounded: '{rounded.square}'
    padding: 11px 20px
  gallery-trigger:
    textColor: '{colors.claret}'
    rounded: '{rounded.square}'
    padding: 7px 11px
    height: 44px
  button-secondary:
    textColor: '{colors.ink}'
    rounded: '{rounded.square}'
    padding: 11px 20px
  input:
    textColor: '{colors.on-band}'
    rounded: '{rounded.square}'
    padding: 10px 12px
  nav-link:
    textColor: '{colors.ink}'
    padding: 10px 0
  disclosure-icon:
    size: 30px
    rounded: '{rounded.circle}'
  disclosure-icon-open:
    size: 30px
    rounded: '{rounded.circle}'
    textColor: '{colors.paper}'
    backgroundColor: '{colors.claret}'
---

# Mohammed Abed’s portfolio design system

## Overview

**The vintage software manual**

An engraved portrait, a serif masthead, and visible paper grain give the page the character of a printed software manual. The featured galleries open on real project screenshots. Reading sections use an open column and horizontal rules.

- Warm paper and claret ink in the light theme, with a charcoal reading surface in the dark theme.
- Separate typefaces for titles, editorial emphasis, prose, labels, and code.
- Ruled project entries, a year-marked career timeline, and a screenshot viewer.

## Colors

Paper is the page ground. Sheet marks the biography and work history. Ink carries headings, while muted ink carries paragraph text and dates use claret. Claret also identifies primary actions, italic emphasis, open disclosure controls, and focus. Olive marks availability. The specialty strip and contact form share a deep band with warm lettering.

The dark palette keeps the same semantic roles. Both portraits use transparent backgrounds and sit directly on the page stock. Use muted ink for the decorative developer marks.

## Typography

Gloock sets names and titles. Baskervville italic gives selected words a second voice and captions a lighter hand. Hedvig Letters Sans handles prose and controls. Barlow Condensed uses uppercase for labels. Courier Prime marks PHP syntax, stack names, and English dates. Arabic titles use locally installed Thmanyah Serif Display Bold when available and fall back to bundled Amiri. Amiri sets the Arabic masthead, and IBM Plex Sans Arabic handles reading and controls. The Arabic route flows right to left while technical names and email addresses keep their reading direction.

## Layout

The desktop wrapper uses 89% of the viewport up to 1240px. The introduction and figure share a spread. The project gallery uses three columns, two below 960px, and one below 600px. The biography uses up to 65 characters per line.

The masthead switches to its compact menu at 880px. At 800px and below, place section descriptions below their titles. Skills stay in category rows. On phones up to 480px, place the skill names below their category label.

## Elevation & Depth

Use a tonal change and a hairline to separate sections. Paper grain runs through the masthead, page, and color bands in both themes. The engraved avatar settles into place with a brief contrast change. Project covers show the full image, and expanded project details sit on the sheet tone.

## Shapes

Primary actions, form fields, printed figures, and project covers have square corners. Reserve circles for the availability indicator and the plus/minus disclosure controls. The masthead monogram uses a double border.

## Components

- **Project entry.** Show the cover, category, title, summary, and primary technology. The filter row preserves the project order. One full-width disclosure per row shows the selected project’s notes, skill chips, links, and captioned screenshots. Open a screenshot in the viewer for enlargement and keyboard navigation.
- **Career timeline.** A ruled year column anchors each role. Keep the employer, engagement type, date ranges, and skill chips visible when the implementation notes are collapsed.
- **Buttons.** Fill the primary action with claret. Use a single dark rule around the secondary action. A rise of two pixels acknowledges hover.
- **Masthead.** Keep the wordmark, section links, language switch, theme switch, and résumé link together. Navigation links gain a short underline on hover and keyboard focus.
- **Form.** Use warm text on the dark band, a visible label above every field, and a pale submit button. Focus uses a contrasting outline.
- **Motion.** Hero copy enters over 750ms and the engraved portrait takes 850ms. A brief reveal follows the first scroll into each section. The screenshot viewer opens over 340ms and closes over 200ms. Project and experience disclosures animate their grid rows over 340ms. Reduced motion keeps the same controls and skips the travel.
