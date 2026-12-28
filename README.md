# Pixels & Pedals — Next.js App Router project

## Run locally

1. Use Node.js 20.9 or newer.
2. Extract the project ZIP.
3. Open a terminal in the project directory and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open http://localhost:3000.

## Routes

- `/` — Home
- `/services` — Services
- `/portfolio` — Portfolio
- `/journal` — Journal
- `/about` — About
- `/contact` — Contact

The root layout provides the shared Navbar and Footer. Each route renders its own page component through the Next.js App Router, so direct URLs, refresh, browser Back/Forward, and normal Next.js link navigation use the URL as the source of truth.

## Notes

- The existing visual design, Tailwind styling, page sections, and content have been retained.
- Project case-study and journal-reader modals open locally on their respective pages.
- `robots` metadata is intentionally set to `noindex, nofollow`, matching the supplied project configuration. Remove or change it only when the production site should be indexed.
- The contact form currently performs client-side validation and shows a local success state. It is not connected to an email/API backend, so it does not yet deliver submissions.
- Review sample portfolio links, project details, and contact information before publishing.
- `components/layout/PortfolioApp.jsx` and `components/software-portfolio.jsx` are retained as legacy source files but are not used by the active route architecture.
