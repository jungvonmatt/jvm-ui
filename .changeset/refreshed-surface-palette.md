---
"@jungvonmatt/ui": minor
---

Refresh the default surface palette with coordinated blue-gray shades and
stronger separation between background layers:

- Change `--color-surface-soft` from `#f1f4f3` to `#f0f4f9`.
- Change `--color-soft` from `#f1f4f3` to `#e4ebf4`, making it a distinct, deeper
  shade rather than an alias for `surface-soft`.
- Change `--color-surface-mute` from `#e6ebea` to `#d5dfec`.

These changes affect components and utilities using the default tokens.
Applications can override the tokens to retain their previous surface colors.
Update the token documentation and Storybook palette to match.
