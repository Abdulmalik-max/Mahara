# AGENT.md - Project Context & Guidelines

## 1. Project Overview
**Name:** Mahara (مهارة)
**Concept:** A Udemy-like Arabic learning platform integrated with a DXN-style multi-level marketing (MLM) binary membership system.
**Target Audience:** Arab users (GCC focus). 
**Current State:** High-fidelity Frontend Prototype. **No Backend, No Database, No Real Authentication.**

## 2. Tech Stack & Constraints
*   **Framework:** Next.js (App Router, JavaScript, no TypeScript).
*   **Styling:** Bootstrap 5.3.3 (RTL version). 
    *   CSS is imported directly from `node_modules/bootstrap/dist/css/bootstrap.rtl.min.css`.
    *   JS is loaded globally via `<Script src="/vendor/bootstrap.bundle.min.js" />` from the `public` folder. Do NOT import Bootstrap JS inside individual components.
*   **Icons:** Custom lightweight SVG component (`components/Icon.js`). No external icon libraries.
*   **Font:** Tajawal (Google Fonts).
*   **No External UI libraries** (No Tailwind, No Material UI, No Chakra).

## 3. Directory Structure
    mahara/
    ├─ app/                     # Next.js App Router pages
    │  ├─ layout.js             # Root layout (RTL, Fonts, Bootstrap imports)
    │  ├─ globals.css           # Custom CSS overrides and brand variables
    │  ├─ page.js               # Homepage
    │  ├─ courses/              # Course catalog & dynamic [slug] pages
    │  ├─ dashboard/            # Partner/User dashboard (protected in real app)
    │  │  ├─ learn/[slug]/      # Course video player UI
    │  │  ├─ network/           # Binary tree & referral links
    │  │  └─ wallet/            # Commissions & withdrawals
    │  └─ membership/           # Plans, ranks, and compensation details
    ├─ components/              # Reusable UI components
    │  ├─ SiteHeader.js         # Global navigation
    │  ├─ SiteFooter.js         # Global footer (Note: Year is hardcoded to 2026)
    │  ├─ CourseCard.js         # Standardized course display card
    │  ├─ CourseThumb.js        # Generates CSS-based colored thumbnails (No external images)
    │  └─ DashboardShell.js     # Sidebar and topbar for the dashboard
    ├─ lib/                     # Data and utilities
    │  ├─ data.js               # SINGLE SOURCE OF TRUTH (Mock database)
    │  └─ format.js             # Currency, dates, and number formatting
    └─ public/vendor/           # Contains bootstrap.bundle.min.js

## 4. Design System & RTL Rules
*   **Direction:** Strictly Right-to-Left (`<html dir="rtl" lang="ar">`).
*   **CSS Logical Properties:** NEVER use `left`, `right`, `margin-left`, `padding-right`. Use `ms-*` (margin-start), `me-*` (margin-end), `text-start`, `text-end`, `inset-inline-start`.
*   **Color Palette (CSS Variables in `globals.css`):**
    *   `--brand`: `#12695a` (Deep Teal/Green)
    *   `--brand-dark`: `#0b3f36`
    *   `--brand-soft`: `#e9f2ef`
    *   `--surface`: `#f8f7f3` (Off-white background)
    *   `--line`: `#e5e1d8` (Borders)
*   **Aesthetics:** Clean, corporate, trustworthy. Avoid "AI-generated" looks (no excessive glowing gradients, no glassmorphism, no emojis in the UI).
*   **LTR Elements:** When displaying URLs, Emails, or IBANs, always wrap them in `<span dir="ltr">`.

## 5. The Mock Data Model (`lib/data.js`)
Because there is no backend, all data is managed here. 
*   `courses`: Array of objects. Contains `slug` (used for dynamic routing), `price`, `cat`, `ins`, `outcomes`, etc.
*   `plans`: The membership tiers (Free, Partner, Premium Partner).
*   `ranks`: DXN-style MLM ranks (Star Agent to Crown Ambassador) based on PV (Point Value).
*   `member`: The currently logged-in mock user (`محمد العامري`). Used to populate the Dashboard.
*   `networkTree` & `downline`: Hardcoded binary tree data for the UI.
*   `commissions` & `withdrawals`: Hardcoded financial history for the wallet UI.

## 6. Core Features Implemented
1.  **Course Catalog:** Filterable by category, level, and price. Uses `useSearchParams` (must be wrapped in `<Suspense>`).
2.  **Course Details:** Dynamic routing using `generateStaticParams`.
3.  **Membership Landing:** Explains the binary compensation plan, matching bonuses, and rank requirements.
4.  **Partner Dashboard:** A full UI mockup including:
    *   Overview (Stats & recent activity).
    *   My Courses (Progress bars).
    *   Learn Page (Video player placeholder & curriculum sidebar).
    *   Network (Referral link copy button & visual tree).
    *   Wallet (Commission ledger & withdrawal requests).
    *   Certificates (PDF download placeholders).
5.  **Auth UI:** Fake Login and Registration forms. Registration form reads `?ref=` from the URL.

## 7. Setup & Development Commands
Run these commands in your terminal:

    # Initial setup
    npm install
    mkdir -p public/vendor
    cp node_modules/bootstrap/dist/js/bootstrap.bundle.min.js public/vendor/

    # Development
    npm run dev

    # Production Build (Check for ESLint errors before deployment)
    npm run build

## 8. Production Readiness (What's Missing)
This is a **Frontend Prototype**. To make it a real SaaS, the following must be built:
*   **Backend & DB:** PostgreSQL + Prisma.
*   **Authentication:** NextAuth.js or Clerk. Protect all `/dashboard/*` routes.
*   **Payments:** Stripe or HyperPay (Mada).
*   **MLM Engine:** A backend CRON job to calculate left/right leg volume, match bonuses, and rank upgrades.
*   **Video Hosting:** Mux or Vimeo with DRM protection.

## 9. Agent Guidelines (How to modify this project)
*   **Adding a Page:** Create `app/new-page/page.js`. Always include `<SiteHeader />` and `<SiteFooter />` unless it's a dashboard sub-page.
*   **Adding a Course:** Add it to the `courses` array in `lib/data.js`. The dynamic routes will update automatically. Do not create a hardcoded page for a single course.
*   **Fixing `new Date()` Errors:** Next.js 16 throws errors if `new Date()` is used in Server Components. If you need to display the current year, use a static year or wrap the component in a Client Component (`'use client'`).
*   **Styling:** Do not create `.module.css` files. Add custom overrides in `app/globals.css` using standard CSS classes.
*   **Images:** Do not use external unsplash/pexels images. The `CourseThumb` component generates CSS-based colored blocks to keep the app fast and consistent.