---
"@jungvonmatt/ui": minor
---

Add the opt-in `@jungvonmatt/ui/whitelabel.css` theme with blue accents, neutral surfaces,
system fonts, and sentence-case headlines. Share component CSS and Tailwind
scanning between both themes while preserving the existing JvM entry point.
The whitelabel stylesheet does not declare or reference Carloschi fonts.

Add an `accent-foreground` token for readable text and control indicators on
accent surfaces, preserving ink-on-green in the standard JvM theme.

Add an optional `Header.brand` slot for custom logos, or `null` for a
product-only header. Custom branding defaults the accessible home-link label
to the product name; existing JvM branding remains unchanged when omitted.
