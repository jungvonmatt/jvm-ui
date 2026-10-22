---
"@jungvonmatt/ui": minor
---

Add shared application-layout components exported from the package root:

- Header provides JvM branding, a product-name home link, responsive navigation
  and account-menu slots, and an optional custom brand-link renderer. It remains
  compatible with React Server Components.
- Navigation is a client component with app-supplied items and pathname,
  nested-route active states, accessible link styling, and an optional custom
  link renderer for client-side routers.
- UserMenu is a client component with a responsive initials trigger, an identity
  section, and app-supplied dropdown items for account links and actions.

Keep routing, authentication, and translations in consuming applications.
Include component documentation, Storybook examples, and accessibility and
interaction regression tests.
