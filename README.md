# UniTrade 🏫

> A trusted second-hand marketplace for college students across India. Buy and sell safely within your campus.

## Tech Stack
- **Next.js 15** (App Router)
- **Tailwind CSS** for styling
- **TypeScript** throughout
- **Google Fonts** — Plus Jakarta Sans + Sora

## Project Structure

```
unitrade/
├── app/
│   ├── globals.css          # Tailwind directives + font variables
│   ├── layout.tsx           # Root layout with fonts & metadata
│   ├── page.tsx             # Home — manages college/category/search state
│   └── signup/
│       └── page.tsx         # 2-step Sign Up: college picker → account details
├── components/
│   ├── Navbar.tsx           # Sticky nav — shows college name when selected
│   ├── Hero.tsx             # Hero with dynamic tagline + search bar
│   ├── CollegeSelector.tsx  # Searchable college picker with quick-picks
│   ├── CategoryFilter.tsx   # Category pill filters
│   ├── ProductGrid.tsx      # Sortable product grid
│   ├── ProductCard.tsx      # Product card with Chat to Buy
│   ├── SafetyBanner.tsx     # Campus safety reminder
│   └── Footer.tsx           # Footer with links
├── lib/
│   └── data.ts              # Types + COLLEGES list (20 colleges) + PRODUCTS (15 items)
└── ...config files
```

## Getting Started

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Key Features

| Feature | Where |
|---|---|
| Browse by college | `CollegeSelector` on homepage — searchable dropdown |
| College-filtered listings | `page.tsx` filters `PRODUCTS` by `collegeId` |
| College in navbar | Shows selected college name below logo |
| Sign Up with college picker | `/signup` — 2-step form, step 1 = college search |
| Dynamic hero tagline | Changes based on whether college is selected |
| Live search | Filters by item name or seller name |
| Category filter | 6 categories + All |
| Sort | Newest / Price Low-High / Price High-Low |
| Safety banner | Mentions selected college name when applicable |

## Adding More Colleges

Edit `lib/data.ts` → `COLLEGES` array:

```ts
{ id: "my-college", name: "My College of Engineering", city: "City", state: "State" }
```

Then add products with `collegeId: "my-college"`.

## Next Steps (Production)

1. **Auth** — NextAuth.js, restrict signup to college email domains
2. **DB** — Prisma + PostgreSQL, per-college product isolation
3. **Images** — Cloudinary for real product photos
4. **Chat** — Pusher / Socket.io for real-time buyer-seller messaging
5. **Sell page** — `/sell` form for students to post listings
6. **College admin** — allow college reps to verify listings
