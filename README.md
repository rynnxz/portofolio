# Akbar Riansyah Portfolio (`The Mechanical Mind`)

Personal developer portfolio and custom Supabase CMS for **Akbar Riansyah** (`rynnxz`), live target domain: `https://rynnxz.my.id`.

Built with **Next.js App Router (TypeScript)**, **Tailwind CSS**, **Three.js / React Three Fiber**, **GSAP + ScrollTrigger**, **Lenis**, **Supabase (PostgreSQL, Auth, Storage)**, and **Zod**.

---

## 1. Key Highlights

- **Bilingual Public Portfolio (`/` & `/projects/[slug]`)**:
  - Instant ID/EN switcher with human-readable section labels and zero fabricated claims.
  - Custom chamfered **AR** hallmark monogram SVG (`BrandMark`, `favicon.svg`, `icon.svg`, `apple-icon.tsx`).
  - Dark mode (Obsidian) and Light mode (Warm Ivory) with WCAG AA verified contrast.
  - Sections: Hero, About, Skills (6 honest categories), Projects (filterable + summary modal + dedicated detail routes), Experiments, Education, and Contact Form (`/api/contact`).
- **Optimized 3D Background Engine**:
  - Single-mesh procedural `ExtrudeGeometry` gears with shared PBR materials (~17 total draw calls, no expensive real-time shadow passes).
  - Automatic **Lite Mode** (zero Three.js download) on mobile viewports, low-core devices, `saveData`, or `prefers-reduced-motion: reduce`, plus a manual `3D: Aktif / Ringan` toggle in the header.
  - Automatic pause when the browser tab is hidden and deferred mount after initial paint.
- **SEO & GEO Ready (`https://rynnxz.my.id`)**:
  - Dynamic `sitemap.xml` (`/sitemap.xml`), `robots.txt` (`/robots.txt`) with explicit allowlist for search and AI crawlers (`Googlebot`, `Bingbot`, `DuckDuckBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`), and `manifest.webmanifest`.
  - Dynamic `1200x630` PNG Open Graph images (`/opengraph-image` and `/projects/[slug]/opengraph-image`).
  - Rich Schema.org JSON-LD `@graph` (`Person`, `WebSite`, `ProfilePage`, `ItemList`, `SoftwareApplication`, `CreativeWork`, `BreadcrumbList`).
  - Native LLM context endpoints: `/llms.txt` and `/llms-full.txt`.
  - Optional Bing/Copilot/DuckDuckGo IndexNow notifications via `INDEXNOW_KEY`.
- **Custom Admin CMS (`/admin`)**:
  - Protected with Supabase Auth + admin allowlist and `noindex, nofollow` metadata.
  - Supports Draft, Preview, and Published states with automatic route, sitemap, and `llms.txt` revalidation.

---

## 2. Local Development Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in your credentials:
   ```bash
   cp .env.example .env.local
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` for the portfolio and `http://localhost:3000/admin` for the CMS.

> Without external Supabase credentials configured in `.env.local`, the app runs in local fallback mode seeded from `profile.json`.

---

## 3. Supabase Database, Auth & Storage Setup

1. Create a project at [https://supabase.com/dashboard](https://supabase.com/dashboard) and copy your URL and API keys into `.env.local` (or Vercel Environment Variables).
2. Run the SQL files in order via the Supabase SQL Editor:
   - `supabase/migrations/20261102000001_initial_schema.sql`
   - `supabase/migrations/20261102000002_rls_and_storage.sql`
   - `supabase/seed.sql`
3. Create your admin user under **Authentication -> Users** and add that email to `public.admin_users` and `ADMIN_ALLOWED_EMAILS`.

---

## 4. Deploying to Vercel & SEO/GEO Activation Checklist (`rynnxz.my.id`)

1. Import `https://github.com/rynnxz/portofolio` into [Vercel](https://vercel.com/new).
2. Add environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SITE_URL=https://rynnxz.my.id`
   - `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `SUPABASE_JWKS_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `ADMIN_ALLOWED_EMAILS`
   - Optional: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_VERIFICATION`, `INDEXNOW_KEY`
3. Connect custom domain `rynnxz.my.id` under **Vercel Settings -> Domains** and configure DNS records (`A` `76.76.21.21` / `CNAME` `cname.vercel-dns.com`).
4. **Google Search Console** (Chrome, Google Search, Gemini AI Overviews):
   - Add property `https://rynnxz.my.id`, verify ownership, and submit `https://rynnxz.my.id/sitemap.xml`.
   - Use URL Inspection to request indexing for `/` and `/projects/akura`, `/projects/tani-siaga`, `/projects/soilsense`.
5. **Bing Webmaster Tools** (Edge, Bing, Microsoft Copilot, DuckDuckGo, ChatGPT Search):
   - Import property from Google Search Console or verify with `NEXT_PUBLIC_BING_VERIFICATION`, then submit `https://rynnxz.my.id/sitemap.xml`.
6. **Cross-Platform Entity Consistency (`sameAs` for GEO)**:
   - Add `https://rynnxz.my.id` to your GitHub profile website (`rynnxz`), repository About URL, LinkedIn profile, and Instagram bio (`@rynndev_`).
7. **Future Migration to `.id` Domain**:
   - Point the new `.id` domain to Vercel, configure a `301 Permanent Redirect` from `rynnxz.my.id` to the new `.id` domain, update `NEXT_PUBLIC_SITE_URL`, and submit a Change of Address in Google Search Console.

---

## 5. Verification Commands

- `npm run typecheck`: TypeScript strict compiler verification.
- `npm run lint`: Next.js ESLint check.
- `npm test`: Integrity, WCAG contrast, and anti-slop em-dash verification (`scripts/verify-portfolio.mjs`).
- `npm run build`: Production Next.js build.
