# AGENTS.md — Labour Bottles E-Commerce Platform

## 1. Project Overview
Build **Labour Bottles**, a high-converting, dark-neon, superhero-themed e-commerce web application inspired by the conversion mechanics of **Amazon** and **Temu** (sticky search, flash deal banners, category filters, quick-view modals, slide-out cart drawer) but engineered with a clean, ultra-modern, lag-free UI.

- **Store Name:** Labour Bottles
- **Bottle Brand Name (Printed on every bottle):** `TITAN HYDRA`
- **Brand Visual Identity:** Every bottle displays the `TITAN HYDRA` wordmark paired with an original, animated superhero-style shield/wing crest (Superman/Batman energy, 100% original vector SVG).
- **Contact Information:**
  - Phone: `0000`
  - Address: `XYZ`

---

## 2. Tech Stack & Architecture
- **Framework:** Next.js 15+ (App Router, TypeScript, `src/` or root `app/` with `@/` path aliases)
- **Styling:** Tailwind CSS v4 (or v3) with custom CSS variables for neon glows and glassmorphism
- **Animations:** `framer-motion` (hardware-accelerated transforms only; smooth 60fps)
- **Icons:** `lucide-react`
- **Backend & Database:** Supabase (`@supabase/supabase-js`) with PostgreSQL
  - Include `supabase/schema.sql` for tables and RLS policies.
  - Include `supabase/seed.ts` (or `supabase/seed.sql`) to populate all **100 water bottles** and **10 tea cups**.
  - Support graceful fallback to local typed data if `NEXT_PUBLIC_SUPABASE_URL` is not yet configured, while wiring full Supabase read/write for products, orders, and contact messages.

---

## 3. Design System (Dark + Neon Superhero Theme)
- **Color Palette:**
  - Primary Background: `#09090B` (Deep Obsidian)
  - Card / Surface: `#12121A` with subtle `1px solid rgba(255,255,255,0.08)` border
  - Primary Neon Accent: `#00F0FF` (Cyber Cyan)
  - Secondary Neon Accent: `#FFE600` (Electric Volt / Flash Deal Yellow)
  - Highlight Accent: `#FF2A85` (Neon Magenta)
  - Success / Free Gift Accent: `#39FF14` (Neon Green)
- **Typography:**
  - Display / Headings: `Space Grotesk` or `Orbitron` (bold, uppercase tracking for hero & badges)
  - Body / UI: `Inter` (clean readability for prices, specs, and checkout)
- **Layout & Conversion Features (Amazon + Temu Hybrid):**
  - **Top Promo Bar:** Animated ticker — *"FLASH OFFER: Buy Any Water Bottle & Get a FREE Tea Cup!"*
  - **Sticky Header:** Labour Bottles neon logo, live search bar with instant dropdown results, category quick-links, Contact Us button, and animated Cart button with item count badge.
  - **Hero Section:** High-impact dark-neon hero showcasing a 3D-tilting flagship `TITAN HYDRA` bottle with live color-switch preview, superhero emblem glow, and CTA buttons.
  - **Category Filter & Sort Bar:** Filter by `All (100)`, `Stanley-Style (10)`, `Home (50)`, `Kids & School (25)`, `Gym & Travel (15)`, and `Tea Cups (10)`. Sort by Price (Low to High / High to Low) and Rating.

---

## 4. Product Catalog & Pricing Rules (Strict)
Generate and seed **exact 100 Water Bottles** + **10 Tea Cups**:

1. **50 Bottles @ Rs. 200** — Category: `Home & Everyday` (fridge bottles, minimalist matte, daily hydration)
2. **25 Bottles @ Rs. 300** — Category: `Kids & School` (leak-proof flip-top, hero-themed school flasks, straw bottles)
3. **15 Bottles @ Rs. 400** — Category: `Gym & Travel` (insulated steel, wide-mouth sports, chug-cap bottles)
4. **10 Bottles @ Rs. 500** — Category: `Stanley-Style` (Top 10 Quencher-inspired heavy-duty tumblers with handle & straw)
5. **10 Tea Cups @ Rs. 150–250 (or FREE with any bottle)** — Category: `Tea Cups` (ceramic, neon-rim, insulated hero mugs)

### Interactive 5-Color System & Zero Broken Images
- Every single water bottle MUST support **5 live interactive colors**:
  1. `Black` (`#18181B`)
  2. `Yellow` (`#FACC15`)
  3. `Green` (`#22C55E`)
  4. `Pink` (`#EC4899`)
  5. `Blue` (`#3B82F6`)
- **Visual Rendering:** Build a dedicated, high-detail `<BottlePreview />` React component using layered custom SVG silhouettes (distinct shapes for Stanley-Style Tumbler, Kids Bottle, Gym Bottle, and Home Bottle) with realistic metallic/matte gradients, lighting highlights, dynamic color fill transitions, and the **`TITAN HYDRA` + Superhero Crest** cleanly overlaid on the bottle body.
- Clicking any of the 5 color dots on a product card or Quick-View modal MUST smoothly animate the bottle's color in real time and preserve the selected color when added to the cart.

---

## 5. Free Tea Cup Offer & Cart/Checkout Flow
- **Cart Drawer:** Slide-out neon-bordered drawer accessible from anywhere.
- **Automatic Free Gift Unlock:** Whenever the cart contains at least 1 water bottle, display a highlighted **"Claim Your FREE Tea Cup"** section inside the cart drawer allowing the customer to pick 1 free tea cup from the 10 listed tea cups (Price: `Rs. 0 / FREE`).
- **Checkout Modal / Page:**
  - Collects Customer Name, Phone Number, Shipping Address, and Payment Method (Cash on Delivery).
  - Submits the order to the Supabase `orders` table and displays an animated **Order Confirmed** receipt with Order ID.
- **Contact Us Section / Modal:**
  - Clearly displays Phone: `0000` and Address: `XYZ`.
  - Includes a working contact form that saves submissions to the Supabase `contact_messages` table.

---

## 6. Animation Specifications (Framer Motion)
All animations must be purposeful, snappy, and GPU-accelerated:
- **Hero:** Staggered text reveal + floating bottle animation + pulsing neon aura behind the superhero crest.
- **Product Cards:** Subtle 3D tilt/lift on hover, neon border glow, and animated shine sweep across the `TITAN HYDRA` superhero emblem.
- **Color Switcher:** Smooth spring transition when switching between Black, Yellow, Green, Pink, and Blue.
- **Add to Cart:** Button spring feedback + cart badge bounce animation.
- **Modals & Drawers:** Smooth `AnimatePresence` slide/scale transitions.

---

## 7. Database Schema (`supabase/schema.sql`)
Create SQL for the following tables:
1. `products`: `id` (uuid/text PK), `name` (text), `category` (text), `price` (integer), `is_tea_cup` (boolean), `bottle_shape` (text: `'stanley' | 'home' | 'kids' | 'gym' | 'teacup'`), `rating` (numeric), `reviews_count` (integer), `badge` (text), `description` (text), `created_at` (timestamp).
2. `orders`: `id` (uuid PK), `customer_name` (text), `phone` (text), `address` (text), `items` (jsonb), `free_teacup` (jsonb), `total_amount` (integer), `status` (text default `'pending'`), `created_at` (timestamp).
3. `contact_messages`: `id` (uuid PK), `name` (text), `email` (text), `message` (text), `created_at` (timestamp).

---

## 8. Suggested Folder Structure
```text
/
├── AGENTS.md
├── supabase/
│   ├── schema.sql
│   └── seed.sql
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── api/
│   │       ├── orders/route.ts
│   │       └── contact/route.ts
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── PromoBanner.tsx
│   │   ├── Hero.tsx
│   │   ├── BottlePreview.tsx      # Layered SVG bottle + TITAN HYDRA superhero crest
│   │   ├── ProductCard.tsx        # 5-color switcher + Quick View + Add to Cart
│   │   ├── ProductGrid.tsx        # Search, category tabs, pagination/load-more
│   │   ├── QuickViewModal.tsx
│   │   ├── TeaCupSection.tsx
│   │   ├── CartDrawer.tsx         # Includes Free Tea Cup selector + Checkout
│   │   ├── ContactSection.tsx     # Phone: 0000, Address: XYZ + DB form
│   │   └── Footer.tsx
│   ├── context/
│   │   └── CartContext.tsx
│   ├── data/
│   │   └── catalog.ts             # Deterministic generator for 100 bottles + 10 tea cups
│   └── lib/
│       └── supabase.ts