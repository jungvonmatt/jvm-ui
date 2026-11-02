---
"@jungvonmatt/ui": minor
---

Add a server-compatible PageHeader with a required title, optional eyebrow and description, and responsive action children.

Update typography with a new `.text-hero` style and overridable hero size and line-height tokens, plus `.text-eyebrow` styling.

Breaking: `.text-display` and `.text-headline` now use `--font-body` rather than `--font-headline`. Consumers that need the previous headline font must set the font family explicitly.
