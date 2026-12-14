---
name: Mohammed Abed’s portfolio
description: A bilingual portfolio with warm paper, burgundy ink and portraits printed from Mohammed’s photographs.
colors:
  paper: '#faf6ee'
  sheet: '#f1eae2'
  ink: '#292022'
  muted: '#635657'
  accent: '#894559'
  on-accent: '#fffaf3'
  available: '#18785b'
  line: '#ded2c9'
  strong-line: '#907775'
  print: '#dfb4b1'
  contact: '#f0dcd7'
  field: '#fffaf4'
  dark-paper: '#1b1719'
  dark-sheet: '#261f22'
  dark-ink: '#fcf2e7'
  dark-muted: '#d0bfb9'
  dark-accent: '#e6a7b6'
  dark-on-accent: '#301b24'
  dark-available: '#79d4ab'
  dark-line: '#47383e'
  dark-strong-line: '#9f858b'
  dark-print: '#885063'
  dark-contact: '#39232d'
  dark-field: '#23191f'
  photo-paper: '#fff9ee'
  photo-ink: '#3a2826'
  photo-tape: '#914c60d9'
  photo-shadow: '#421f2833'
  photo-edge: '#421f2812'
  control-shadow: '#35202524'
  menu-shadow: '#3520251c'
typography:
  title:
    fontFamily: Gloock, serif
    fontWeight: 400
  subtitle:
    fontFamily: Baskervville, serif
    fontStyle: italic
    fontWeight: 400
  body:
    fontFamily: Hedvig Letters Sans, sans-serif
    fontWeight: 400
  emphasis:
    fontFamily: DM Sans, sans-serif
    fontWeight: 700
  arabic-title:
    fontFamily: Amiri, serif
    fontWeight: 700
  arabic-subtitle:
    fontFamily: Alexandria, sans-serif
    fontWeight: 500
  arabic-body:
    fontFamily: IBM Plex Sans Arabic, sans-serif
    fontWeight: 400
  arabic-emphasis:
    fontFamily: Tajawal, sans-serif
    fontWeight: 700
---

# Mohammed Abed’s portfolio

## Section review

| Section | What got in the way | What changed |
| --- | --- | --- |
| Header | The link order differed from the reading order. Two language choices, a résumé link, and a menu crowded the Arabic phone header. | Projects comes first. The active section is underlined. The language switch names the destination. Contact has a dedicated desktop action and appears in the mobile menu. |
| Introduction | Lists of technologies left readers to infer how the work helps them. | The introduction connects launching a business with the day-to-day work of serving customers. Availability sits next to location. The main actions lead to work samples and the downloadable CV. |
| Portrait and technologies | Faint technical marks blended into the grain. The narrow specialty strip gave each technology little room on phones. | The suit portrait sits on a rose print. Only the marks change direction in Arabic. The seven tools return to their brand colors on hover or press. The full skills list remains below About. |
| Projects | Nine full entries occupied the page before the biography. The longer Arabic filter labels wrapped unevenly. | The default view features Samir Mansour Bookshop, Elyaa Store, and Luqta. All nine projects remain available through the filters and the collection button. Each entry opens implementation notes and captioned screenshots. |
| About | The opening repeated the introduction. The degree appeared here and again under Education. | The first-person story connects the Android internship to the bookstore and marketplace work. A second portrait and a direct contact link give the section its own purpose. |
| Skills | Small monospaced labels and muted icons made categories and tools compete for attention. | Strong category labels and burgundy or rose icons distinguish the groups. On phones the tools wrap beneath each heading. Technology names retain their English reading direction. |
| Experience | Stacks repeated across roles, lengthening the timeline even when every role was closed. | Role, employer, dates, and engagement type stay visible. Technologies and implementation notes open together. |
| Education | Repeated captions and the long English secondary-school qualification made the two entries hard to scan. | Two compact records show dates, qualification, and institution. The narrower layout stacks the heading and records. |
| Contact | The English paper metaphor and Arabic project question had different meanings. The email address was hidden behind an icon. | Both languages open with a project question. The form uses ivory fields on blush by day and dark fields on plum by night. The address is visible and selectable. The form retains explicit labels and localized status messages. |
| Footer | Another full row of header-style controls competed with the end of the form. | The footer groups the wordmark, Gaza credit, and social links. The return-to-top control appears after scrolling. |

## Overall direction

Use the texture of printed paper on the page and the section backgrounds. Keep the ink darkest on the name, reserve burgundy for the surname, actions and active states, and let the grain show through the pale rose behind the portrait. In dark mode, use charcoal stock and rose ink. Keep fields opaque and text crisp in both themes.

Use two lines for the English name and a single line in Arabic. The role and the lead in About share a subtitle face. Use the bold face for controls, labels and project titles. Let Arabic join naturally, with generous line height and no added tracking. Keep both portraits in their original orientation. In Arabic the arrow approaches the portrait from the right and points down.

The tool strip uses Laravel red, WordPress blue and Android green only on interaction. The other four marks use [Devicon](https://devicon.dev/) SVGs with their original gradients and shading. Keep the neutral state and the color state at the same size and position.

Content is capped at 1200 CSS pixels. The menu collapses at 960 pixels and the introduction stacks at 760. Project columns change from three to two below 960 and to one below 600. Keep the grid and the disclosure row calculations in sync in [globals.css](src/app/globals.css) and [ProjectGrid.tsx](src/components/ProjectGrid.tsx).

The portrait settles as the arrow draws its loop, then its tip. The introduction finishes in just under two seconds. The availability ring repeats only while visible. Prepare offscreen sections once and unobserve each on entry. Focus immediately reveals keyboard destinations. Reduced motion presents the final state and preserves immediate color feedback.

Gallery navigation supports thumbnails, buttons, arrow keys and horizontal touch swipes. Escape closes the dialog or open menu.
