# ☕ Kaif's Coffees — Full-Stack E-Commerce App

> Premium coffee, gourmet burgers, and quick bites. Awwwards-inspired design, real-time delivery tracking, Razorpay payments.

---

## 🗂️ Project Structure

```
kaifs-coffees/
├── prisma/
│   ├── schema.prisma          # DB schema: User, Product, Order, Tracking, Coupon
│   └── seed.ts                # 17 products + 3 coupons seeded
│
├── server/
│   └── socket.ts              # Standalone Socket.io server (real-time tracking)
│
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── (auth)/
│   │   │   ├── login/         # Email + Google login
│   │   │   └── register/      # User registration
│   │   ├── api/
│   │   │   ├── auth/          # NextAuth + custom register
│   │   │   ├── products/      # GET /api/products
│   │   │   ├── orders/        # POST create, POST verify-payment
│   │   │   └── tracking/      # GET + PATCH order tracking
│   │   ├── menu/              # Menu page with category filters + search
│   │   ├── product/[id]/      # Product detail page
│   │   ├── cart/              # Cart with coupon support
│   │   ├── checkout/          # Checkout + Razorpay integration
│   │   ├── tracking/[orderId] # Live order tracking with map simulation
│   │   ├── dashboard/         # User dashboard + order history
│   │   ├── layout.tsx         # Root layout with fonts, providers, cursor
│   │   └── page.tsx           # Landing page
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx     # Sticky blur navbar, cart badge, auth menu
│   │   │   ├── Footer.tsx     # Full footer
│   │   │   └── Providers.tsx  # SessionProvider
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx        # Parallax hero with floating cards
│   │   │   ├── CategorySection.tsx    # 4-category grid with hover effects
│   │   │   ├── FeaturedSection.tsx    # Products grid with scroll animations
│   │   │   ├── StorySection.tsx       # Brand story with timeline
│   │   │   ├── TestimonialsSection.tsx # Horizontal scrolling reviews
│   │   │   └── CTASection.tsx         # Call-to-action with coupon code
│   │   └── ui/
│   │       ├── CustomCursor.tsx       # Smooth custom cursor (desktop)
│   │       └── PageLoader.tsx         # Animated page loader
│   │
│   ├── hooks/
│   │   └── useOrderTracking.ts  # Socket.io hook for live tracking
│   │
│   ├── lib/
│   │   ├── auth.ts              # NextAuth config (Credentials + Google)
│   │   └── prisma.ts            # Prisma client singleton
│   │
│   ├── store/
│   │   └── cartStore.ts         # Zustand cart (persisted to localStorage)
│   │
│   ├── styles/
│   │   └── globals.css          # Design system, custom fonts, animations
│   │
│   └── types/
│       ├── index.ts             # All TypeScript types
│       └── next-auth.d.ts       # NextAuth session augmentation
│
├── .env.example                 # All required env vars with comments
├── next.config.js
├── tailwind.config.js           # Custom colors, fonts, animations
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/yourname/kaifs-coffees.git
cd kaifs-coffees

npm install
# or
pnpm install
```

### 2. Environment Variables

```bash
cp .env.example .env.local
```

Fill in all values in `.env.local`. Required:

| Variable | Where to get |
|---|---|
| `DATABASE_URL` | Neon / Supabase / local PostgreSQL |
| `NEXTAUTH_SECRET` | `openssl rand -base64 32` |
| `NEXTAUTH_URL` | `http://localhost:3000` in dev |
| `RAZORPAY_KEY_ID` | [dashboard.razorpay.com](https://dashboard.razorpay.com) |
| `RAZORPAY_KEY_SECRET` | Razorpay dashboard |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Same as `RAZORPAY_KEY_ID` |
| `NEXT_PUBLIC_MAPBOX_TOKEN` | [mapbox.com](https://mapbox.com) (optional) |
| `GOOGLE_CLIENT_ID` | [console.cloud.google.com](https://console.cloud.google.com) |
| `GOOGLE_CLIENT_SECRET` | Google Cloud Console |

### 3. Database Setup

```bash
# Push schema to your database
npx prisma db push

# Seed with 17 products + 3 coupons
npm run db:seed

# (Optional) Open Prisma Studio
npm run db:studio
```

### 4. Run Development

```bash
# Terminal 1: Next.js app
npm run dev

# Terminal 2: Socket.io server (real-time tracking)
npx tsx server/socket.ts
```

Visit: **http://localhost:3000**

---

## 💳 Payment Testing (Razorpay)

Use Razorpay test credentials from your dashboard. Test card:
- Card: `4111 1111 1111 1111`
- Expiry: Any future date
- CVV: Any 3 digits

For UPI testing: Use `success@razorpay` as UPI ID.

**Coupon Codes:**
| Code | Discount | Min Order |
|------|----------|-----------|
| `KAIF10` | 10% off | None |
| `FIRST50` | ₹50 off | ₹299 |
| `COFFEE20` | 20% off | ₹499 |

---

## 🌍 Production Deployment

### Frontend → Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Set all environment variables in Vercel dashboard → Settings → Environment Variables.

### Socket.io Server → Railway

1. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
2. Point to this repo, set **Root Directory** = `server`
3. Add env var: `NEXT_PUBLIC_APP_URL=https://your-vercel-app.vercel.app`
4. Set start command: `npx tsx socket.ts`
5. Copy the generated Railway URL → update `NEXT_PUBLIC_WS_URL` in Vercel

### Database → Neon (Recommended)

1. Create free account at [neon.tech](https://neon.tech)
2. Create new project → copy connection string
3. Set as `DATABASE_URL` in both local `.env.local` and Vercel
4. Run `npx prisma db push` against production DB
5. Run `npm run db:seed` to seed products

### Database → Supabase (Alternative)

1. [supabase.com](https://supabase.com) → New project
2. Settings → Database → Connection string (URI mode)
3. Same process as Neon

---

## 🗺️ Mapbox Integration (Real Map)

The app includes a simulated SVG map by default. To enable real Mapbox:

1. Get token from [mapbox.com](https://mapbox.com)
2. Set `NEXT_PUBLIC_MAPBOX_TOKEN` in `.env.local`
3. In `src/app/tracking/[orderId]/page.tsx`, replace `<MapPlaceholder>` with:

```tsx
import Map, { Marker, Source, Layer } from 'react-map-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

// Replace SVG map with:
<Map
  initialViewState={{ longitude: 72.8295, latitude: 19.0596, zoom: 14 }}
  style={{ width: '100%', height: 320, borderRadius: '1rem' }}
  mapStyle="mapbox://styles/mapbox/dark-v11"
  mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
>
  <Marker longitude={agentPosition.lng} latitude={agentPosition.lat}>
    <div className="w-8 h-8 bg-kaif-500 rounded-full flex items-center justify-center">🏍️</div>
  </Marker>
  <Marker longitude={19.0701} latitude={72.8376}>
    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">📍</div>
  </Marker>
</Map>
```

---

## ⚡ Real-Time Tracking Architecture

```
Customer Browser
      │
      │ WebSocket (Socket.io)
      ▼
Socket.io Server (Railway)
      │
      ├── Receives: track_order(orderId)
      ├── Sends:    status_update(status)
      ├── Sends:    location_update(lat, lng)
      └── Sends:    delivered()
      
Delivery Agent App (future)
      │
      │ HTTP PATCH /api/tracking/:orderId
      ▼
Next.js API (Vercel) → PostgreSQL (Neon)
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary (`kaif-500`) | `#d4842a` |
| Background | `#0d0905` |
| Card | `#150e07` |
| Text Primary | `#f5e6c8` |
| Text Muted | `#a89070` |
| Border | `rgba(212,132,42,0.15)` |
| Display Font | Clash Display |
| Body Font | Outfit |

---

## 📱 Pages

| Route | Description |
|---|---|
| `/` | Landing page — hero, categories, featured, story, testimonials, CTA |
| `/menu` | Full menu with search, filters, sort |
| `/product/:id` | Product detail — image, description, nutrition, add to cart |
| `/cart` | Cart with coupon codes, price breakdown |
| `/checkout` | Address + Razorpay / COD payment |
| `/tracking/:orderId` | Live order tracking with animated stages + map |
| `/dashboard` | User dashboard — stats, order history, profile |
| `/login` | Email + Google sign in |
| `/register` | New account creation |

---

## 🔧 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| State | Zustand (cart, persisted) |
| Auth | NextAuth v5 (JWT + Google) |
| Database | PostgreSQL (Neon/Supabase) |
| ORM | Prisma |
| Payments | Razorpay |
| Real-time | Socket.io |
| Maps | Mapbox GL / SVG simulation |
| Fonts | Clash Display + Outfit (fontshare) |
| Icons | Lucide React |
| Toasts | React Hot Toast |
| Deployment | Vercel + Railway |

---

## 📝 License

MIT — Build something amazing with it! ☕
