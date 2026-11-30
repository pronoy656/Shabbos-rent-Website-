<div align="center">

# 🏠 Shabbos Rent

**Rent or swap apartments for Shabbos and Yom Tov — with walking-distance search.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)](https://shabbos-rent-website.vercel.app)

### 🌐 [Live Demo](https://shabbos-rent-website.vercel.app)

![Shabbos Rent hero](public/ChatGPT%20Image%20Jul%2010,%202026,%2002_11_20%20AM.png)

</div>

---

## ✨ Features

- 🏡 **Rent & Swap listings** — browse apartments for rent or swap homes with other families for Shabbos and Yom Tov
- 🚶 **Walking Distance search** — find stays within walking distance of synagogues and community points
- 🔍 **Advanced search & filters** — keyword, city, neighborhood, price, guests, rooms, amenities, with sorting and pagination
- 🖼️ **Apartment details** — photo gallery, amenities, location map, and owner information
- 👤 **User dashboard** — manage bookings, listings, favorites, and profile
- 🛠️ **Admin dashboard** — listings, users, hotline routing, PDF apartment imports, partner ads, and analytics charts
- 🤝 **Ambassador dashboard** — referral and earnings overview
- ➕ **Add your apartment** — guided listing flow with photo upload
- 🌍 **Bilingual UI** — English and Hebrew with full RTL support
- 🌙 **Dark mode** — system-aware light/dark themes
- 📱 **Fully responsive** — mobile-first layouts across public pages and dashboards

> ℹ️ The app currently runs as a front-end demo with local data (no live API integration yet).

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui (Base UI), tw-animate-css |
| Icons & Charts | Lucide React, Recharts |
| i18n | Custom language context — English/Hebrew locales with RTL handling |
| Deployment | Vercel |

## 🚀 Getting Started

```bash
# install dependencies
npm install

# run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

| Script | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## 📁 Project Structure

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

## 👨‍💻 Author

**Pronoy Pal** — Frontend Developer
GitHub: [@pronoy656](https://github.com/pronoy656)
