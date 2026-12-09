# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro, static output, deployed to Cloudflare Pages. Chosen by the owner for the reboot; replaced the earlier Docusaurus template site, which has been removed. The site must stay fully static.

## Users

Primary: executive recruiters, search firms, and board or hiring-committee members evaluating Hants Williams for healthcare AI executive and research leadership roles. They arrive from a résumé, LinkedIn, or a name search, and want to confirm credibility and seniority quickly.

Secondary (not the priority): research collaborators, and founders or investors considering an advisor.

## Product Purpose

A personal professional site for Hants Williams, PhD, RN. It should let a senior evaluator confirm in under a minute who Hants is, what has been led and built, and that the claims are backed by public evidence, then reach the CV or make contact.

## Positioning

Healthcare AI executive and research leader. The combination a peer could not copy: registered nurse and Duke-trained PhD who also has a decade of hands-on software, ML, and healthcare data engineering, with results in academia, startups, and enterprise.

## Operating Context

Visitors are typically on a desktop during a candidate review, often with the résumé open alongside. The site is one stop in a vetting pass, not a destination people browse.

## Capabilities and Constraints

- Sections confirmed for the reboot: landing page, publications, downloadable CV.
- Dropped: the projects page, the docs cheat sheets, and the blog (inherited from the original template).
- No phone number in the site's pages. The owner accepts it appearing in the downloadable CV PDF.
- Custom domain: `about.hants-williams.com`, on Cloudflare Pages project `hants-about-projects`. The apex `hants-williams.com` is a separate site from a separate repo.
- Public CV: the executive résumé PDF (currently V3), served as `site/public/hants-williams-cv.pdf`.

## Evidence on Hand

- `Hants_Williams_Healthcare_AI_Executive_Research_Leadership_V3.docx`: current executive résumé, the source for positioning and accomplishments (supersedes V2; uses "clinician-scientist" and adds privacy-preserving AI tooling and AI-assisted research review).
- `Hants Williams CV Academic August 2026 v2.docx`: full academic CV with publications, funding, awards, patents, and presentations.
- `site/src/assets/hants-williams-original.jpeg`: original headshot. `site/src/assets/hw_black_logo.png`, `hw_white_logo.png`: monogram logos (not yet used on the site).
- Public links cited in the résumé: Parsley Symptom Index on PubMed (33999007), the Yosi Health advisory announcement, the Stony Brook 2024 news archive, ClinicalTrials.gov NCT02394587.
- OptionsMD dates are 2021 to 2023 (confirmed by the owner). Still to confirm: the publication status of the Frontiers in Education paper.
- No testimonials, press quotes, or photography beyond the headshot exist; do not fabricate any.

## Product Principles

1. Evidence over adjectives: every claim sits next to a number, a named organization, or a public link.
2. Seniority reads through restraint and specificity, not through volume.
3. The one-minute visitor is served first; depth is available but never in the way.
4. Easy to keep current: adding a publication or a role is a one-file change.
