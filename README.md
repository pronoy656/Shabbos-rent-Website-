<p align="center">
  <img src="docs/Shabos-rent%20(mockup).png" alt="Shabbos Rent — Apartment Rental Platform" width="100%" />
</p>

<h1 align="center">🏠 Shabbos Rent</h1>

<p align="center">
  <b>Rent or swap apartments for Shabbos and Yom Tov — with walking-distance search.</b><br/>
  A modern platform that helps users find, rent, and swap apartments for Shabbos and Yom Tov stays with ease.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel" alt="Deployed on Vercel" />
</p>

<p align="center">
  <a href="https://shabbos-rent-website.vercel.app/"><b>🌐 Live Demo</b></a> ·
  <a href="#-key-features">Key Features</a> ·
  <a href="#-platform-tour">Platform Tour</a> ·
  <a href="#-tech-stack">Tech Stack</a> ·
  <a href="#-getting-started">Getting Started</a>
</p>

---

## ✨ Key Features

<table>
  <tr>
    <td width="50%">
      <h3>🚶 Smart Apartment Search</h3>
      Find the perfect place with advanced filters — city, neighborhood, walking distance, date/weekend, rooms, bathrooms, property type, and Shabbos amenities (kosher kitchen, Shabbos elevator, Shabbos plata, hot water urn, Sukkah balcony, and more), with sorting and pagination.
    </td>
    <td width="50%">
      <h3>🔄 Rent or Swap</h3>
      Choose to rent or swap apartments based on your needs and preferences. Homeowners can exchange homes with other families for Shabbos and Yom Tov, with swaps tracked through Pending / Completed / Cancelled statuses.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>🤝 Ambassador Partner Program</h3>
      Earn recurring commissions by connecting property owners and hosting communities to the platform. Includes an application flow and a portal for tracking referrals, earnings, and payouts.
    </td>
    <td width="50%">
      <h3>🛠️ Admin Dashboard</h3>
      A full admin/superadmin area to run the platform — listings, users, rentals, swaps, ads, payments, and analytics charts for monthly revenue and search demand by city.
    </td>
  </tr>
  <tr>
    <td width="50%">
      <h3>👤 User Dashboard</h3>
      Manage bookings, listings, favorites, and profile from one place — including weekend planning for upcoming stays.
    </td>
    <td width="50%">
      <h3>🌍 Bilingual & Responsive</h3>
      English and Hebrew UI with full RTL support, system-aware light/dark themes, and mobile-first layouts across public pages and dashboards.
    </td>
  </tr>
</table>

> ℹ️ The app currently runs as a front-end demo with local data (no live API integration yet).

---

## 🎬 Platform Tour

### 🔍 Apartment Search & Listing

Browse apartments for Shabbos and Yom Tov stays across Israel. Search by keyword, city, neighborhood, or a target shul/address, then filter by walking distance, date/weekend, rooms, bathrooms, property type, and Shabbos amenities. Listings show ₪/weekend pricing, beds, rooms, guests, walk time, and availability.

<p align="center">
  <img src="docs/listing%20(1).jpg" alt="Apartment listing" width="92%" />
</p>

### 🔄 Apartment Swap

Homeowners can exchange apartments with each other instead of renting. The swap flow requires both parties to enable Swap in their dashboard; swaps are then tracked and managed with Pending / Completed / Cancelled statuses.

<p align="center">
  <img src="docs/swap.jpg" alt="Apartment swap management" width="92%" />
</p>

### 🛠️ Admin Dashboard

A full admin/superadmin area to run the platform: total and active apartments, completed rentals, unpaid fees, monthly revenue, search demand by city, and recent activity — plus management for apartments, owners, renters, rentals, swaps, weekends, news, advertisements, alerts, payments, ambassadors, and review moderation.

<p align="center">
  <img src="docs/dashboard.jpg" alt="Admin dashboard" width="92%" />
</p>

### 🤝 Ambassador Partner Program

Ambassadors earn recurring commissions by connecting property owners and hosting communities to the platform. The program includes an application flow and a portal for tracking referrals, earnings, and payouts.

<p align="center">
  <img src="docs/ambassador.jpg" alt="Ambassador program" width="92%" />
</p>

---

## 🧭 How It Works

| 1️⃣ Search | 2️⃣ Choose | 3️⃣ Rent or Swap | 4️⃣ Enjoy |
|:---:|:---:|:---:|:---:|
| Use smart filters to find apartments within walking distance | Browse listings, view details, and select the perfect fit | Connect with the host and arrange your stay | Have a great Shabbos and create wonderful memories |

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui (Base UI), tw-animate-css |
| Icons & Charts | Lucide React, Recharts |
| i18n | Custom language context — English/Hebrew locales with RTL handling |
| Deployment | Vercel |

---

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

---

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

---

<p align="center">
  Built with ❤️ by <b>Pronoy Pal</b> — Frontend Developer<br/>
  <a href="https://github.com/pronoy656">GitHub: @pronoy656</a> ·
  <a href="https://shabbos-rent-website.vercel.app/">Live Demo</a>
</p>
