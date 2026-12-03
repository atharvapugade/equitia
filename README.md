# Equitia Skincare — Redesigned E-Commerce Storefront

A complete multi-page Next.js App Router redesign for **Equitia** ([https://equitia.in](https://equitia.in)) — *"Balanced care for everyday skin."*

## Technology Stack

- **Next.js 16.5 (App Router)** — JavaScript / JSX
- **Tailwind CSS v4** — Custom design tokens (`#FAF9F6` warm ivory, `#FFFFFF` pure white, `#F2EEE8` soft beige, `#2C3E30` deep forest olive)
- **Framer Motion** — Scroll reveals, staggered grids, animated tabs/carousels, cart drawer & modal transitions with `reducedMotion="user"` accessibility support
- **Lucide React** — Crisp UI & formulation icons
- **Self-hosted Variable Fonts** — `Plus Jakarta Sans` & `Cormorant Garamond` via `@fontsource-variable`

## Pages & Routes

- `/` — Redesigned editorial homepage (Hero, Trust Strip, Categories, Interactive Skin Concerns, Best Sellers, Ingredient Spotlight, Brand Story, Customer Testimonials, Promo Banner, Newsletter)
- `/shop` — Filterable catalog (by Category, Skin Concern, keyword, and price sort)
- `/product/[slug]` — Individual product gallery, clinical equation, verified ratings, ingredients, usage, FAQs, JSON-LD structured data, and related products
- `/skin-concerns` — Skin concern solution guide
- `/ingredients` — Core Equation ingredient encyclopedia
- `/about` — Brand story & founders (Sahil Momin & Dr. Shakil Momin)
- `/contact` — Verified Equitia contact details & inquiry form
- `/cart` — Persistent localStorage bag with tiered offer breakdown (5% off 1 item / 15% off 2+ items) and WooCommerce checkout handoff
- `/search` — Product & ingredient search
- `/privacy-policy` & `/return-refund` — Storefront policies (including Order Cancellation & Product Suitability Disclaimer)
- `/sitemap.xml` & `/robots.txt` — SEO routes

## WooCommerce Integration Notes

Product data in `data/products.js` is sourced directly from the live WooCommerce Store API (`https://equitia.in/wp-json/wc/store/v1/products`). See `lib/woocommerce.js` for details on connecting live WooCommerce checkout, FluentCRM newsletter subscriptions, and contact form endpoints.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
