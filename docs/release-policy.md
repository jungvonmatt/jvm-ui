# Release policy

`@jungvonmatt/ui` uses Changesets to record user-facing changes and generate
release notes. Run `pnpm changeset` in a pull request that changes published
behavior, then run `pnpm run version` when preparing a release.

## Versioning before 1.0

The package follows semantic versioning with these pre-1.0 expectations:

- Patch releases fix defects and clarify documentation without intentionally
  changing the public API.
- Minor releases may add components or props and may include breaking API
  changes when necessary. Breaking changes are explicitly called out in the
  release notes.
- Consumers should use a minor-version range only when they accept that
  pre-1.0 breaking changes can occur between minor versions.

## Deprecation and migration

Stable APIs are deprecated before removal whenever a practical migration path
exists. Deprecation notices identify the replacement and migration steps.
Removals occur in a documented breaking release, not a patch release.

## Support matrix

| Surface             | Supported versions                                        |
| ------------------- | --------------------------------------------------------- |
| Node.js             | 18 or later                                               |
| React and React DOM | 18 or later                                               |
| TypeScript          | 5.6 or later for packaged declarations                    |
| Tailwind CSS        | 4.x for `@jungvonmatt/ui/theme.css`                       |
| Browsers            | Latest two versions of Chrome, Edge, Firefox, and Safari  |
| Frameworks          | React 18 applications and Next.js App Router applications |

The package uses one root import path in Next.js. Presentational components can
render directly in React Server Components, while interactive controls create
their own client boundaries. The packed artifact is verified with a styled
Next.js App Router production build and Chromium smoke tests in CI. These
checks cover theme and font loading, hydration, form validation and submission,
responsive header and dialog behavior, client-side routing, and account-menu
actions and focus restoration; they are not a full cross-browser test matrix.
Run them locally with Node.js 22 or later using `pnpm test:rsc`, after installing
Chromium with `pnpm exec playwright install chromium`.
