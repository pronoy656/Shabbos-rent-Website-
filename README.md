# Shabbos Rent

Apartment rental and swap platform built for Shabbos and Yom Tov stays. Users can rent apartments, swap homes with other families, and search by walking distance to synagogues and community points.

**Live demo:** https://shabbos-rent-website.vercel.app

## Features

- **Rent & Swap listings** — browse apartments for rent or home swaps for Shabbos and Yom Tov
- **Walking Distance search** — find stays within walking distance of where you need to be
- **Advanced search & filters** — keyword, city, price, guests, amenities and more, with sorting and pagination
- **Apartment details** — photo gallery, amenities, location map, and owner information
- **User dashboard** — manage bookings, listings, favorites, and profile
- **Admin dashboard** — listings, users, hotline routing, PDF apartment imports, partner ads, and analytics charts
- **Ambassador dashboard** — referral and earnings overview
- **Add your apartment** — guided listing flow with photo upload
- **Bilingual UI** — English and Hebrew with full RTL support
- **Dark mode** — system-aware light/dark themes
- **Fully responsive** — mobile-first layouts across public pages and dashboards

> Note: the app currently runs as a front-end demo with local data (no live API integration yet).

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, shadcn/ui (Base UI), tw-animate-css
- **Icons & charts:** Lucide React, Recharts
- **i18n:** Custom language context with English/Hebrew locales and RTL handling
- **Deployment:** Vercel

## Getting Started

```bash
# install dependencies
npm install

# run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Project Structure

```
src/
├── app/
│   ├── (main)/          # public pages: home, search, apartments, dashboards
│   └── (admin)/         # admin area: dashboard, listings, users, ads
├── components/
│   ├── home/            # hero, search widget, city sections, CTA, FAQ
│   ├── layout/          # navbar, footer, modals
│   └── ui/              # shadcn/ui primitives
├── context/             # language context (EN/HE, RTL)
└── locales/             # en.json, he.json translation files
```

## Author

**Pronoy Pal** — Frontend Developer
GitHub: [@pronoy656](https://github.com/pronoy656)
