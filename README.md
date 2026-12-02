<div align="center">

# 🏠 Shabbos Rent

**Rent or swap apartments for Shabbos and Yom Tov — with walking-distance search.**

![Shabbos Rent cover](docs/cover.jpg)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)](https://shabbos-rent-website.vercel.app)

### 🌐 [Live Demo](https://shabbos-rent-website.vercel.app)

</div>

---

## ✨ Key Features

- 🚶 **Walking Distance search** — find stays within walking distance of synagogues and community points
- 🏡 **Rent or Swap** — rent an apartment, or swap homes with other families for Shabbos and Yom Tov
- 🔍 **Advanced search & filters** — keyword, city, neighborhood, price, guests, rooms, Shabbos amenities, with sorting and pagination
- 🤝 **Ambassador Partner Program** — earn recurring commissions by connecting property owners and hosting communities
- 👤 **User dashboard** — manage bookings, listings, favorites, and profile
- 🛠️ **Admin dashboard** — listings, users, rentals, swaps, ads, payments, and analytics charts
- 🌍 **Bilingual UI** — English and Hebrew with full RTL support
- 🌙 **Dark mode** — system-aware light/dark themes
- 📱 **Fully responsive** — mobile-first layouts across public pages and dashboards

> ℹ️ The app currently runs as a front-end demo with local data (no live API integration yet).

---

## 🔍 Apartment Search & Listing

Browse apartments for Shabbos and Yom Tov stays across Israel. Search by keyword, city, neighborhood, or a target shul/address, then filter by walking distance, date/weekend, rooms, bathrooms, property type, and Shabbos amenities (kosher kitchen, Shabbos elevator, Shabbos plata, hot water urn, Sukkah balcony, and more). Listings show ₪/weekend pricing, beds, rooms, guests, walk time, and availability.

![Apartment listing](docs/screenshots/listing.jpg)

## 🔄 Apartment Swap

Homeowners can exchange apartments with each other instead of renting. The swap flow requires both parties to enable Swap in their dashboard; swaps are then tracked and managed with Pending / Completed / Cancelled statuses.

![Apartment swap management](docs/screenshots/swap.jpg)

## 🛠️ Admin Dashboard

A full admin/superadmin area to run the platform: total and active apartments, completed rentals, unpaid fees, monthly revenue, search demand by city, and recent activity — plus management for apartments, owners, renters, rentals, swaps, weekends, news, advertisements, alerts, payments, ambassadors, and review moderation.

![Admin dashboard](docs/screenshots/dashboard.jpg)

## 🤝 Ambassador Partner Program

Ambassadors earn recurring commissions by connecting property owners and hosting communities to the platform. The program includes an application flow and a portal for tracking referrals, earnings, and payouts.

![Ambassador program](docs/screenshots/ambassador.jpg)

---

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
