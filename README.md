# Orvanta — Full-Stack Agency & Digital Products Platform

Orvanta is a full-stack agency and digital-products platform built with **Next.js 16.5 (App Router + Turbopack)**, **TypeScript**, **Tailwind CSS v4**, and **Supabase** (Postgres, Auth, Storage, and Row Level Security).

---

## What Is Built (Current Status)

### 1. Public Website (Full-Width `max-w-[1440px]`, Responsive & Bilingual `EN / हिं`)
- **Floating Pill Header & Layered Brand Logo** (`src/components/layout/navbar.tsx`, `src/components/brand/orvanta-logo.tsx`):
  - Swirling gradient ring icon + geometric `ORVANTA` wordmark, navigation links, `EN / हिं` language toggle (`orvanta_locale` cookie), account login link, and animated `Book A Free Call ↗` CTA.
- **Full-Width 2-Column Hero Banner** (`src/app/page.tsx`, `src/components/home/hero-showcase.tsx`):
  - Editorial italic serif flourish (`Playfair Display`), primary & secondary CTAs, avatar rating strip (`4.9/5.0`), interactive laptop + mobile preview mockup, and floating `99.9% Uptime SLA` & `Bank-Grade Security` badges.
- **Scroll-Driven Orbital Stats & Live Social Traffic** (`src/components/home/orbital-stats.tsx`):
  - Concentric orbital rings and 4 real-time social traffic cards (**Instagram**, **YouTube**, **LinkedIn**, **Facebook** — `1L+` to `Millions+` with brand SVG icons) that expand radially outward from the center as the user scrolls, keeping center metrics (`150+`, `200+`, `5.0`) clean and non-overlapping on all screen sizes.
- **Draggable Arc Services Slider & Process Tabs**:
  - `src/components/home/services-arc-slider.tsx`: Real-time cursor/touch-draggable curved arc slider (`DRAG`) with support for admin-uploaded service background cover images (`services.cover_url`).
  - `src/components/home/process-tabs.tsx`: 4-step interactive gradient tabs (`Discover & Strategy`, `Design`, `Build`, `Optimise`).
- **Dynamic Category Showcases** (`src/components/home/category-showcases.tsx`):
  - Renders showcase sections for all active services/categories (Websites, Mobile Apps, AI Automation, Social Media, Video Editing, plus any future admin-added services) in `1 row` on laptop (`lg:grid-cols-4`) and `2×2` on mobile (`grid-cols-2`), each with a `See More` button linking to `/portfolio?service=[slug]`.
- **Designation-Filterable Team Section** (`src/components/home/team-section.tsx`) & `/team`, `/team/[slug]`:
  - Dynamic designation filter pills (`All` + unique `role_title` values), founder featured styling, and profile detail pages.
- **Testimonials Dual-Row Marquee** (`src/components/home/testimonials-marquee.tsx`) & **Crimson Peak Footer** (`src/components/layout/footer.tsx`, `src/components/layout/footer-email-form.tsx`):
  - Infinite 2-row testimonial pill marquee, quick-contact email bar with live IST clock, 2-column studio directory, mountain peak SVG divider, and legal links (`/privacy`, `/terms`, `/refund`).
- **Services, Portfolio, About & Contact Pages**:
  - `/services`, `/services/[slug]`, `/portfolio` (with `?service=` pre-filtering), `/portfolio/[slug]`, `/about`, `/contact`, and `/api/inquiries` (Zod validation, honeypot, and 5/hour per-IP rate limiting).

### 2. Digital Store & Secure Redirects
- `/store` & `/store/[slug]` (`src/components/public/store-grid.tsx`, `src/app/store/[slug]/page.tsx`):
  - Type filters (`All`, `Courses`, `E-books`, `Video Packs`, `Source Code`), search, pricing/discount display, and Wishlist toggle (`/api/wishlist`).
  - Reads strictly from the `public_products` Postgres view so `external_url` is **never** exposed in public HTML/JS.
- `/go/[slug]` (`src/app/go/[slug]/route.ts`):
  - Resolves `products.external_url` server-side via `createAdminClient()`, records analytics in `product_clicks`, and returns a `302` redirect.

### 3. User Dashboard (`/dashboard/*`)
- Auth-guarded routes (`src/app/dashboard/layout.tsx` + `src/app/dashboard/loading.tsx`):
  - `/dashboard` — Overview (inquiries count, saved items count)
  - `/dashboard/inquiries` — Inquiry status tracking & admin replies
  - `/dashboard/wishlist` — Saved store products
  - `/dashboard/profile` — Update `full_name` / `phone` and Sign Out

### 4. Admin Panel (`/admin/*`)
- Double-layer protection (`src/proxy.ts` + `AdminGuard` in `src/app/admin/layout.tsx` returning `404` to non-admins) + `src/app/admin/loading.tsx`:
  - `/admin` — Live platform counts
  - `/admin/leads` — Inquiry search, status filter, internal notes, user-visible reply, and **CSV Export**
  - `/admin/services` — Services CRUD (with WebP cover upload used by the Home arc slider)
  - `/admin/samples` — Portfolio samples CRUD
  - `/admin/products` — Store products CRUD + `/go/[slug]` click stats
  - `/admin/team` — Team profiles CRUD
  - `/admin/users` — Role management (`user`, `editor`, `admin`) & block/unblock
  - `/admin/media` — Browser-side WebP compression (`<= 2 MB`) & upload to `covers`, `team`, `site` buckets
  - `/admin/audit-logs` — Database trigger audit trail
  - `/admin/settings` — Brand taglines (EN/HI), contact info, and announcement bar

### 5. SEO, Security & Build
- `src/app/sitemap.ts` (`/sitemap.xml`), `src/app/robots.ts` (`/robots.txt`), and `Organization` JSON-LD in `src/app/layout.tsx`.
- Security headers in `next.config.ts` (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`).
- `npm audit --omit=dev` verified with `0` vulnerabilities.

---

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js `16.5.0` (App Router, Turbopack, `cacheComponents: true`) |
| Language | TypeScript `^5` |
| Styling | Tailwind CSS `4.3.3` + custom Orvanta design tokens |
| Fonts | `Sora`, `Inter`, and `Playfair Display` (italic) via `next/font/google` |
| Database & Auth | Supabase Postgres + Supabase Auth (`@supabase/ssr`, `@supabase/supabase-js`) |
| Validation & Icons | `zod`, `lucide-react` |

---

## Local Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure `.env.local`
Copy `.env.example` to `.env.local` and fill in your Supabase keys (`.env.local` is git-ignored via `.env*`):
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-publishable-or-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-secret-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Apply Database Schema & Seed Data
Run in Supabase **SQL Editor** (in order):
1. `supabase/migrations/0001_initial_schema.sql` — 14 tables, `public_products` view, `is_admin()` / `is_editor_or_admin()`, `handle_new_user()` trigger, audit triggers, RLS policies, and storage buckets (`covers`, `team`, `site`).
2. `supabase/seed.sql` — 5 core services and default `site_settings`.

Promote your admin user after signing up at `/login`:
```sql
update public.profiles
set role = 'admin'
where id = '<your-auth-user-uuid>';
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```text
├── public/
│   └── icon.svg                              # Ring-only Orvanta favicon
├── supabase/
│   ├── migrations/0001_initial_schema.sql    # Full schema, RLS, triggers, buckets
│   └── seed.sql                              # 5 core services + site settings
├── src/
│   ├── app/
│   │   ├── globals.css                       # Brand tokens, blush grid, marquee/float keyframes
│   │   ├── layout.tsx                        # Sora, Inter, Playfair Display + JSON-LD
│   │   ├── page.tsx                          # Full-width dynamic home page
│   │   ├── sitemap.ts / robots.ts            # Dynamic SEO sitemap & robots
│   │   ├── login/page.tsx                    # Email/password auth
│   │   ├── auth/callback/route.ts            # Supabase auth callback
│   │   ├── go/[slug]/route.ts                # Server-side product redirect + click tracking
│   │   ├── api/inquiries/route.ts            # Rate-limited inquiry API
│   │   ├── api/wishlist/route.ts             # Wishlist toggle API
│   │   ├── services/, portfolio/, store/, team/, about/, contact/, privacy/, terms/, refund/
│   │   ├── dashboard/*                       # User dashboard (layout, loading, pages)
│   │   └── admin/*                           # Admin panel (layout, loading, 10 modules)
│   ├── components/
│   │   ├── brand/orvanta-logo.tsx            # Layered gradient ring + ORVANTA + sparkle
│   │   ├── layout/                           # Floating pill navbar, crimson peak footer
│   │   ├── home/                             # HeroShowcase, OrbitalStats, ServicesArcSlider, ProcessTabs, CategoryShowcases, TeamSection, TestimonialsMarquee
│   │   ├── public/                           # InquiryForm, PortfolioGrid, StoreGrid, WishlistButton
│   │   ├── dashboard/                        # ProfileForm
│   │   └── admin/                            # ImageUpload + CRUD managers
│   ├── lib/
│   │   ├── i18n.ts                           # EN / Hinglish dictionary
│   │   ├── public-data.ts                    # Public Supabase queries + fallbacks
│   │   ├── validators/                       # Zod schemas (admin, inquiry)
│   │   └── supabase/                         # client.ts, server.ts, middleware.ts
│   └── proxy.ts                              # Next.js 16 proxy entrypoint
├── next.config.ts                            # Security headers, cacheComponents, images
└── .env.example                              # Env template
```

---

## Important Next.js 16 & Security Conventions

1. **Next.js 16 `proxy.ts`**: Uses `src/proxy.ts` (`export async function proxy`) instead of deprecated `middleware.ts`.
2. **`cacheComponents: true` Rules**:
   - Dynamic request-time reads (`cookies()`, `createClient()`, `createAdminClient()`) are placed behind `<Suspense>` / `loading.tsx` boundaries and call `await io()` (`next/cache`) where appropriate.
   - Stable values like the footer copyright year use `"use cache"` + `cacheLife("max")`.
3. **Never Expose `products.external_url` or `SUPABASE_SERVICE_ROLE_KEY`**:
   - Public store queries strictly use `public_products`; only `/go/[slug]` resolves `external_url` server-side.
   - `createAdminClient()` is strictly server-only.

---

## Useful Commands

```bash
npm run dev          # Start development server
npx tsc --noEmit     # TypeScript type-check
npm run lint         # ESLint check
npm run build        # Production build
npm audit --omit=dev # Production dependency audit
```
