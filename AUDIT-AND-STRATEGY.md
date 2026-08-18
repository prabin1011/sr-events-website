# SR Events — website audit and redesign strategy

## A–D. Existing site, sitemap, content, and technology

The public navigation exposes `/`, `/about`, `/services`, and `/gallery`; no additional legal/content routes were discoverable. Home contains a company introduction, broad event-management promise, image gallery, two testimonials, email, phone, social links, and an ambiguous email field. Gallery adds a first-name/email/message form.

SR Events is positioned as a Connecticut planner for weddings, birthdays, anniversaries, cultural events, family milestones, and custom occasions. Meriden and North Haven are verified client locations; no street address or wider service radius is stated.

- Retain: close collaboration promise; supported event categories; “no event too big or small”; two real testimonials; event photography; email and phone.
- Rewrite: repetitive generic claims, headings, CTA language, and alt text.
- Reorganize: lead with work, then services, process, proof, and enquiry.
- Remove: duplicate navigation/media, unexplained footer labels, detached star rows, and the unclear newsletter/enquiry field.

Verified technology: images served by `assets.zyrosite.com` with Cloudflare transformations; responsive image variants; external Unsplash media; Facebook and TikTok links. Likely/inferred: Hostinger Website Builder (Zyro lineage). Hosting, form delivery, analytics, backend, and database were not proven.

## E. UX/UI findings by priority

- Critical: unclear contact/email collection intent and no visible form privacy or spam strategy.
- High: portfolio is under-prioritized; duplicated navigation/images; generic CTAs; H6-to-H1 heading jumps; review stars lack association.
- Medium: thin service detail, inconsistent image descriptions, weak trust context, no dedicated contact route, and generic template rhythm.
- Low: dated copyright and vague footer words.

Accessibility risks include non-sequential headings, ambiguous inputs, repeated links, unclear focus treatment, and likely text-over-image contrast issues. SEO gaps include thin pages, weak internal links, and no confirmed schema/canonical/social metadata. Performance opportunities include correctly sized responsive images, fewer fonts, lazy loading, and removing duplicate media.

## F–M. Research, creative direction, IA, and system

Reference principles: Calder Clark (portfolio-first restraint), Sarah Haywood (confident typography), David Stark Design (image-led narratives), Mindy Weiss (approachable trust), Rafanelli Events (art direction), Colin Cowie Lifestyle (service clarity), Studio McGee (editorial pacing), and Aesop (restrained navigation). Principles are used, not layouts.

Creative direction: “editorial luxury meets modern celebration.” Warm paper/ivory, charcoal, restrained sage, sharp-edged media, Georgia display type with a neutral sans, fluid `clamp()` sizing, an 8px spacing base, 720px reading measure, 1300px editorial layouts, rectangular buttons, persistent form labels, and subtle motion disabled for reduced-motion users.

New sitemap: Home, About, Services, Portfolio, Contact. Home wireframe: cinematic hero → brand statement → real services → selected work → three-step process → real testimonial → enquiry. About builds trust without invented history. Services uses only supported categories. Portfolio curates existing media. Contact qualifies enquiries.

Desktop uses scale shifts, asymmetry, and whitespace. Mobile shortens the first viewport, uses full-width media/fields, 44px+ controls, and high-contrast reachable CTAs.

## N–Q. Architecture, SEO, performance, and migration

The rebuild uses typed App Router routes, server-rendered pages, shared patterns, local structured content, route metadata, sitemap, and robots output. A CMS is unnecessary until staff need frequent independent updates; Sanity could later manage galleries/testimonials. A production form API with server validation, rate limiting, honeypot/Turnstile, and protected email credentials should replace the current mail-client fallback before launch.

Existing slugs are retained and `/contact` is added. Verified copy, contacts, testimonials, and hosted gallery media migrate; duplicates and generic stock presentation do not. No address, awards, statistics, team, or ratings were invented. Before domain cutover confirm phone ownership, social URLs, form recipient/privacy wording, image rights, canonical domain, analytics consent, and redirects.
