---
name: Hants Williams
description: Institutional leadership profile for one person, with a fixed green identity column beside a ruled, sourced record.
colors:
  green: "#16453c"
  green-deep: "#0f332c"
  mint: "#bde5d7"
  paper: "#ffffff"
  ink: "#12201d"
  ink-2: "#44534f"
  rule: "#d5ddda"
  wash: "#eef4f1"
typography:
  display:
    fontFamily: "Source Serif 4 Variable, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.75rem, 3.05vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Source Serif 4 Variable, Georgia, Times New Roman, serif"
    fontSize: "clamp(2rem, 3.2vw, 2.875rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Source Serif 4 Variable, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.5rem, 2vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  entry-title:
    fontFamily: "Public Sans Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
  citation-title:
    fontFamily: "Source Serif 4 Variable, Georgia, Times New Roman, serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.3
  lede:
    fontFamily: "Public Sans Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.0625rem, 1.32vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Public Sans Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Public Sans Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.5
  small:
    fontFamily: "Public Sans Variable, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: "0"
spacing:
  page-pad: "clamp(20px, 5.5vw, 80px)"
  identity-width: "clamp(320px, 33.33vw, 480px)"
  record-max: "880px"
  section-gap: "clamp(56px, 6vw, 88px)"
  label-column: "190px"
  year-column: "72px"
  column-gap: "24px"
  row-pad: "13px"
  entry-pad: "22px"
  mobile-pad: "20px"
components:
  identity-panel:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
    width: "{spacing.identity-width}"
    height: "100dvh"
  identity-title:
    textColor: "{colors.mint}"
  button-on-green:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.green}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  button-on-green-hover:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.green-deep}"
  button-on-paper:
    backgroundColor: "{colors.green}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  button-on-paper-hover:
    backgroundColor: "{colors.green-deep}"
    textColor: "{colors.paper}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.small}"
  fact-row:
    textColor: "{colors.ink-2}"
    typography: "{typography.body}"
    padding: "13px 0"
  role-entry:
    textColor: "{colors.ink-2}"
    typography: "{typography.body}"
    padding: "22px 0 24px"
  publication-entry:
    textColor: "{colors.ink-2}"
    typography: "{typography.small}"
    padding: "18px 0 20px"
  contact-band:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
---

# Design System: Hants Williams

## Overview

**Creative North Star: "The Leadership Profile"**

The site reads like the leadership page an institution publishes for one of its senior people: a portrait, a name and a title on a deep green panel, and beside it a plainly ruled record of roles, results and sources. Nothing performs. Seniority comes through restraint and through the specificity of what each row says.

The page is two parts that behave differently. The identity column (portrait above a green name plate) is fixed to the viewport on desktop; the record scrolls past it on white. Everything in the record is a ruled list: a bold label or date on the left, the fact on the right, a hairline beneath. The only filled shapes are the green column, the square buttons and one pale wash band behind the contact block.

Colour is one green and its relatives, used as surface on the identity column and as a small accent in the record. Type is one serif for the name and headings and one sans for everything else. There is no entrance animation; the only motion is a colour transition on the button and smooth in-page scrolling, both switched off under reduced motion.

**Key Characteristics:**
- A fixed green identity column beside a scrolling white record
- Ruled rows with a label column, never boxed items
- Square corners everywhere; no radius, no shadows
- Links are underlined text; the button is the one filled control
- Source Serif 4 for name and headings, Public Sans for everything else
- Flat and static: no entrance or scroll-driven animation

## Colors

One deep green with a darker and a lighter relative, on white, with green-tinted neutrals for ink, rules and the wash.

### Primary
- **Institutional Green** (`green`): the identity column surface, the button fill on light surfaces, the organisation name in a role entry, the focus ring, the text selection and the scrollbar thumb.
- **Deep Green** (`green-deep`): hover state of the green button, and the button text when a white button hovers to mint. A state colour only; it is never a resting surface.
- **Mint** (`mint`): the title line under the name on the green column, and the hover fill of the white button. It only ever appears on or against green.

### Neutral
- **Paper** (`paper`): the record background, the white button on green, and all text on green.
- **Ink** (`ink`): headings, labels, dates, link text, and the 2px rule that opens a section.
- **Secondary Ink** (`ink-2`): running text, the value side of a ruled row, citation metadata and the footer.
- **Rule** (`rule`): the 1px hairline under each row.
- **Wash** (`wash`): the contact band background and the scrollbar track.

### Named Rules
**The One Green Rule.** Green is the only hue. Large on the identity column, small in the record (organisation names, the contact button, focus). No second accent exists, and no state colours are defined.

**The Mint Stays On Green Rule.** Mint is text or a hover fill on the green column. It is not used on white, where it would have no contrast.

## Typography

**Display Font:** Source Serif 4 Variable, optical-size axis (with Georgia, Times New Roman, serif)
**Body Font:** Public Sans Variable (with Helvetica Neue, Arial, sans-serif)

**Character:** A sturdy text serif at heavy weights for the name and headings, set tight, against a neutral government-grade sans for the record. The pairing reads as institutional rather than editorial.

### Hierarchy
- **Display** (700, `display` size, line-height 1.05, tracking -0.01em): the person's name on the identity plate. Balanced wrap. 1.75rem on small screens.
- **Headline** (600, `headline` size, line-height 1.1, tracking -0.015em): the page headline at the top of the record, one per page, capped at 16em and balanced.
- **Title** (600, `title` size, line-height 1.15, tracking -0.01em): section headings, each sitting on a 2px ink rule.
- **Entry title** (sans 700, 1.125rem, line-height 1.3): the role held in an experience entry.
- **Citation title** (serif 600, 1.1875rem, line-height 1.3): a publication title, capped at 36em.
- **Lede** (400, `lede` size, line-height 1.55, secondary ink): the biography paragraphs under the headline, capped at 37em.
- **Body** (400, 1rem, line-height 1.5): row values, results, notes. Prose blocks cap at 36 to 44em.
- **Label** (700, 1rem): row labels, dates and years (tabular lining numerals), and button text.
- **Small** (0.9375rem): navigation (weight 600), source lines and citation metadata. The footer steps down to 0.875rem.

### Named Rules
**The Sentence Case Rule.** Every heading, label and navigation item is sentence case at normal tracking. The system has no uppercase, letter-spaced label style.

**The Weight Carries Hierarchy Rule.** Within the sans, hierarchy is weight (400, 600, 700) and ink versus secondary ink, at nearly one size. Size steps are reserved for the serif.

**The Tabular Dates Rule.** Dates and years in the left column use tabular lining numerals so the column aligns down the page.

## Layout

A two-column shell: the identity column at `identity-width` (one third of the viewport, between 320px and 480px) and the record filling the rest. The identity column is sticky and exactly one viewport tall, a flex column with the square portrait on top (cropped to cover, at most 56vh) and the plate below; the actions are pushed to the bottom of the plate.

The record has a left padding of `page-pad`, a slightly larger right padding (clamp(24px, 6.6vw, 96px)) and a top padding of 40px. Navigation, main content and footer are all capped at `record-max` and left-aligned, so wide windows leave empty paper on the right rather than stretching the measure. Navigation sits at the top right of that measure.

Vertical rhythm: the headline sits clamp(40px, 5vw, 72px) below the navigation, the biography 24px below it, the summary list 36px below that, and each section `section-gap` below the last. Rows share a two-column grid: `label-column` (190px) for facts and role entries, `year-column` (72px) for publications, both with a `column-gap` of 24px.

The contact band is the one element that breaks the measure: its wash runs from the edge of the identity column to the right edge of the window while its content stays on the record's left edge.

**At 820px and below** the shell becomes a single column. The identity column turns into a compact green header: a 104px portrait beside the name and title, actions on their own row beneath, 20px padding. The record pads 20px. Fact and role rows stack label over value; publication rows keep a narrower 52px year column with a 12px gap. Navigation left-aligns, and navigation and plain action links gain 11px of block padding for touch.

**In print** the green column becomes plain ink text above a 2px rule; the portrait, actions, navigation and wash are removed; the button becomes an underlined link; rows avoid breaking across pages.

## Elevation & Depth

The system is flat. There are no shadows, no blurs and no overlapping layers. Depth is conveyed only by surface colour: green beside white, and the wash band at the end of the record. The sticky identity column is adjacent to the record, not above it.

### Named Rules
**The No Shadow Rule.** No element casts a shadow in any state. Hover and focus are expressed by colour and line weight.

## Shapes

Every shape is a square-cornered rectangle (radius 0): the portrait, the green column, the buttons, the wash band. Structure is drawn with horizontal lines only: a 2px ink rule opens a list or sits under a section heading, and a 1px `rule` hairline closes each row. There are no vertical dividers, no outlined boxes and no borders around containers.

### Named Rules
**The Two Rules Rule.** A 2px ink line marks where a list begins; a 1px hairline separates its rows. No other line weights or line colours exist.

## Components

### Buttons
One shape in two colourways, chosen by the surface it sits on.
- **Shape:** square (radius 0), padding 14px 20px, sans 700 at 1rem, no border, no underline.
- **On green:** paper fill with green text. Hover: mint fill, deep green text.
- **On paper or wash:** green fill with paper text. Hover: deep green fill.
- **Motion:** background and text colour over 0.18s, cubic-bezier(0.16, 1, 0.3, 1); none under reduced motion.
- **Detail:** a file type may follow the label in a lighter, smaller span (400, 0.8125rem), as in "Download CV (PDF)".
- **Use:** one button per group, followed by plain underlined links for the secondary actions.

### Links
- **Style:** inherit the surrounding text colour, underlined at 1px with a 0.22em offset.
- **Hover:** the underline thickens to 2px. No colour change.
- **Focus:** a 3px outline offset 3px, green on light surfaces and white on the green column.

### Navigation
- **Style:** three text links, sans 600 at 0.9375rem, right-aligned at the top of the record with a clamp(18px, 2.2vw, 32px) gap.
- **Current page:** the same link with a 3px underline.
- **Mobile:** left-aligned, with 11px block padding on each link. No menu button.

### Identity Column
The signature component. A green panel holding the square portrait, the name as a serif display line linking home, the current title in mint, and an action row of one white button plus underlined white links at the bottom. Sticky and viewport-tall on desktop; a compact header block on small screens.

### Fact List
A definition list of ruled rows: bold ink label in the 190px column, secondary-ink value beside it, 13px block padding, hairline beneath. Standing alone it opens with a 2px ink rule; inside a section the heading's rule does that job. Values may be links.

### Role Entry
A ruled row with a bold tabular date range in the label column and, beside it, the role (entry title), the organisation in green at weight 600, a result paragraph in secondary ink capped at 40em, and an optional "Source:" line at 0.9375rem with a link. Padding 22px above, 24px below.

### Publication Entry
A ruled row with a bold tabular year in a 72px column and, beside it, the title in serif (citation title), then authors, venue in italics and an optional "Source:" line, all in secondary ink at 0.9375rem. Padding 18px above, 20px below.

### Section Heading
A serif title with 14px beneath it and a 2px ink bottom rule that doubles as the top rule of the list below.

### Contact Band
A full-bleed wash band closing every page: a serif question as heading (slightly larger than a section title, up to 2.125rem), one line of secondary-ink text, then a green button and plain links with a 14px by 24px gap. The footer line follows on paper at 0.875rem.

## Do's and Don'ts

### Do:
- **Do** present any new content as ruled rows: a bold label, date or year in the left column, the fact on the right, a 1px hairline beneath.
- **Do** open every list with a 2px ink rule, either its own or the section heading's.
- **Do** keep corners square (radius 0) on every surface, image and control.
- **Do** keep links underlined and let hover thicken the line (1px to 2px) rather than change colour.
- **Do** use one button per action group and make the other actions plain links.
- **Do** attach a "Source:" link to a claim wherever a public source exists.
- **Do** keep the record within 880px and prose within 36 to 44em.
- **Do** set dates and years in bold tabular lining numerals.
- **Do** keep focus visible: 3px outline, 3px offset, green on light and white on green.

### Don't:
- **Don't** put content in cards, tiles or outlined boxes; the row and the rule are the only containers.
- **Don't** add icons, including beside links, buttons or contact details.
- **Don't** add shadows, gradients or rounded corners.
- **Don't** introduce a second accent hue or use mint off the green column.
- **Don't** set labels or headings in uppercase or with added letter-spacing.
- **Don't** add entrance, scroll-triggered or hover-movement animation; colour transitions on the button are the limit.
- **Don't** use the serif for running text or the sans for the name and section headings.
- **Don't** remove link underlines, apart from the name linking home on the identity plate.
