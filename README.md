# Pixels & Pedals — Next.js starter

This ZIP is a runnable Next.js App Router project containing the supplied Pixels & Pedals portfolio source.

## Run locally

1. Install Node.js 20.9 or newer.
2. Extract this folder.
3. Open a terminal in the project folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Visit http://localhost:3000

## What was fixed

- Added the missing `app/layout.jsx` and `app/page.jsx` entry points.
- Added the `components/software-portfolio.jsx` component containing the full supplied portfolio UI.
- Marked the interactive portfolio component as a Next.js Client Component (`'use client'`).
- Added `jsconfig.json` so `@/components/...` imports resolve from the project root.
- Added Tailwind CSS and PostCSS configuration, global styles, and required `lucide-react` dependency.

## Notes

- This project uses Next.js App Router.
- Navigation inside the supplied UI is client-side state navigation, not separate URL-backed pages yet.
- The contact form UI still needs a real API/email service before it can deliver messages.
- Review portfolio project details, external links, contact details, and any sample metrics before publishing.
