# Portfolio | Sk. Shafi Masthan Koushik

A modern, minimal, dark-themed personal portfolio built with **Next.js**, **Tailwind CSS**, and **TypeScript**. It features a slate/gray background with emerald/green accents and uses no external UI libraries.

## Features

- **Hero** — typing animation cycling through roles, quick contact pills, and a stats bar
- **About** — circular avatar, quick-fact cards, and technical skills badges
- **Projects** — responsive cards with gradient placeholders, tech tags, and hover effects
- **Contact** — email, GitHub, and LinkedIn links with social icons
- **Sticky Navbar** — transparent at top, gains backdrop blur on scroll, mobile hamburger menu
- **Scroll-triggered fade-in animations** — custom IntersectionObserver (`Reveal`) component
- **Back to Top** button that appears after scrolling 300px
- **Download Resume** button linked to a PDF
- Fully **responsive** for all screen sizes

## Tech Stack

- [Next.js](https://nextjs.org) (App Router)
- [Tailwind CSS](https://tailwindcss.com) v4
- [TypeScript](https://www.typescriptlang.org)
- Fonts: Inter (body), Space Grotesk (headings), self-hosted via `next/font/local` (SIL OFL; see `src/app/fonts/`)

## Getting Started

Requires **Node.js >= 20.9.0**.

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Build for production:

```bash
npm run build
npm start
```

Check code quality and the rendered build:

```bash
npm run lint
npm run typecheck   # runs `next typegen` first for Next.js route types
npm test            # smoke checks against .next/server/app/index.html (run after build)
```

A GitHub Actions workflow (`.github/workflows/ci.yml`) runs lint, typecheck, build, and smoke tests on every push and pull request.

## Project Structure

```
src/
├── app/
│   ├── fonts/           # self-hosted Inter & Space Grotesk WOFF2 + OFL licenses
│   ├── globals.css      # global styles + custom Tailwind utilities
│   ├── layout.tsx       # root layout, local fonts, metadata
│   └── page.tsx         # single-page portfolio (Hero, About, Projects, Contact, Footer)
└── components/
    ├── BackToTop.tsx    # floating back-to-top button
    ├── Navbar.tsx       # sticky navbar with mobile menu
    ├── Reveal.tsx       # scroll-triggered fade-in wrapper
    └── Typewriter.tsx   # typing/erasing text animation
```

`tests/smoke.test.mjs` checks the built HTML/CSS, and `.github/workflows/ci.yml` runs verification in CI.

## Customization

- **Projects**: edit the `projects` array at the top of `src/app/page.tsx`; `github` and `demo` are optional and their links are only rendered when present
- **Photo**: replace the avatar placeholder in the About section and add your image to `public/`
- **Resume**: replace `public/knk_resume.pdf` with your latest resume; all Resume CTAs (navbar, hero, About) point to this file
- **Contact details**: update email/phone/social links in `src/app/page.tsx` and the metadata in `src/app/layout.tsx`
- **Site URL / social previews**: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.com`) for canonical and Open Graph URLs; on Vercel, `VERCEL_URL` is used automatically when it is unset

## Deployment

The easiest way to deploy is the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme). Fonts are self-hosted, so builds work offline without access to Google Fonts.
