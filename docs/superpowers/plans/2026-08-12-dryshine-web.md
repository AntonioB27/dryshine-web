# DryShine Web Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and ship a one-page, animated Next.js marketing site for DryShine (Split-based deep-cleaning service for cars, carpets, and furniture), with a Croatian-language dark/cyan brand identity, and push it to a public GitHub repo (`dryshine-web`) with frequent commits.

**Architecture:** Next.js App Router site with one route (`app/page.tsx`) composed of independent section components (Hero, About, Services, Pricing, Reviews, Contact). Shared design tokens live in Tailwind config and CSS variables. A `ScrollReveal` wrapper and a `useScrollDirection` hook provide the reusable animation primitives. The contact form is a client component backed by a Next.js Server Action that calls Resend to email the client — no database.

**Tech Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Framer Motion, `react-compare-slider`, Resend, Vitest + React Testing Library for unit tests.

## Global Constraints

- All user-facing copy is in Croatian.
- Brand colors: background `#0a0a0a` (near-black), primary accent cyan `#1AE8D4`, heading text `#ffffff`, body text `#c0c0c0`. Use these exact hex values wherever colors are defined (Tailwind config), not ad-hoc values in components.
- Headings use a bold uppercase condensed font (Oswald), body text uses Inter — both loaded via `next/font/google`.
- No backend/database — the only server-side piece is the Resend email Server Action.
- Animations must use GPU-accelerated CSS transforms (via Framer Motion) — no manual scroll-position JS loops outside the two shared primitives (`useScrollDirection`, `ScrollReveal`, and Hero's `useScroll`/`useTransform` parallax).
- GitHub repo `dryshine-web` must be public, on the authenticated user's account, created via `gh` CLI. Commit after every task (not one giant commit at the end).
- Pricing content must match the source price list exactly (see Task 7) — do not invent or round differently.

---

## File Structure

```
dryshine_web/
├── app/
│   ├── layout.tsx              # fonts, <html lang="hr">, metadata
│   ├── page.tsx                 # assembles all sections
│   ├── globals.css              # Tailwind directives + CSS vars
│   └── actions/
│       └── sendContact.ts       # 'use server' Resend email action
├── components/
│   ├── Nav.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── ScrollReveal.tsx
│   ├── Services.tsx
│   ├── BeforeAfterSlider.tsx
│   ├── Pricing.tsx
│   ├── Reviews.tsx
│   ├── ContactForm.tsx
│   └── Footer.tsx
├── hooks/
│   └── useScrollDirection.ts
├── lib/
│   ├── pricing.ts
│   ├── reviews.ts
│   ├── validateContactForm.ts
│   └── resend.ts
├── public/
│   └── images/
│       ├── logo.png
│       ├── hero-bg.jpg
│       ├── auto-before.jpg / auto-after.jpg
│       ├── namjestaj-before.jpg / namjestaj-after.jpg
│       └── tepisi-before.jpg / tepisi-after.jpg
├── tests/
│   ├── setup.ts
│   ├── useScrollDirection.test.ts
│   ├── validateContactForm.test.ts
│   ├── ScrollReveal.test.tsx
│   └── Pricing.test.tsx
├── vitest.config.ts
├── tailwind.config.ts
└── ... (Next.js default config files)
```

---

## Task 1: Scaffold Next.js project and create GitHub repo

**Files:**
- Create: entire Next.js project skeleton via `create-next-app` (package.json, tsconfig.json, next.config.ts, tailwind.config.ts, app/layout.tsx, app/page.tsx, app/globals.css, .gitignore, eslint config)
- Create: `public/images/logo.png` (copied from provided asset)

**Interfaces:**
- Produces: a runnable Next.js dev server (`npm run dev`), a git remote `origin` pointing at the new public GitHub repo, `public/images/logo.png` available for later tasks.

- [ ] **Step 1: Scaffold the Next.js app in the current directory**

Run (this directory already has `.git/` and `docs/`, which `create-next-app` tolerates):

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --no-turbopack
```

When prompted, accept defaults.

- [ ] **Step 2: Verify the dev server boots**

Run: `npm run dev -- --port 3100 &` then `curl -sf http://localhost:3100 > /dev/null && echo OK`
Expected: `OK`. Kill the dev server afterward (`kill %1`).

- [ ] **Step 3: Copy the provided logo into the project**

```bash
mkdir -p public/images
cp /Users/antoniobecic/.claude/image-cache/1d86bc06-4b8b-41e4-a9c7-2c17271af9db/1.png public/images/logo.png
```

- [ ] **Step 4: Commit the scaffold**

```bash
git add -A
git commit -m "chore: scaffold Next.js project with TypeScript and Tailwind"
```

- [ ] **Step 5: Create the public GitHub repo and push**

```bash
gh repo create dryshine-web --public --source=. --remote=origin --push
```

Expected: command prints the new repo URL and `git remote -v` shows `origin` pointing to it. Confirm with:

```bash
gh repo view --web=false --json url --jq .url
```

---

## Task 2: Design tokens (colors, fonts) and global styles

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

**Interfaces:**
- Produces: Tailwind theme colors `background`, `primary`, `heading`, `body` and font families `font-heading` / `font-body`, usable by every later component.

- [ ] **Step 1: Extend Tailwind theme with brand tokens**

In `tailwind.config.ts`, extend `theme.extend`:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        primary: "#1AE8D4",
        heading: "#ffffff",
        body: "#c0c0c0",
      },
      fontFamily: {
        heading: ["var(--font-oswald)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 2: Load fonts and apply base layout in `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";

const oswald = Oswald({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-oswald" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "DryShine — Dubinsko čišćenje",
  description: "Dubinsko čišćenje automobila, tepiha i namještaja u Splitu.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hr" className={`${oswald.variable} ${inter.variable}`}>
      <body className="bg-background text-body font-body antialiased">{children}</body>
    </html>
  );
}
```

- [ ] **Step 3: Set base global styles in `app/globals.css`**

Keep the existing `@tailwind base; @tailwind components; @tailwind utilities;` lines at the top, then append:

```css
h1, h2, h3, h4 {
  font-family: var(--font-oswald);
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

::selection {
  background: #1AE8D4;
  color: #0a0a0a;
}
```

- [ ] **Step 4: Verify build compiles**

Run: `npm run build`
Expected: build succeeds with no type or Tailwind errors.

- [ ] **Step 5: Commit**

```bash
git add tailwind.config.ts app/globals.css app/layout.tsx
git commit -m "feat: add brand design tokens and fonts"
```

---

## Task 3: Testing setup (Vitest + React Testing Library)

**Files:**
- Create: `vitest.config.ts`
- Create: `tests/setup.ts`
- Modify: `package.json` (add `test` script and dev dependencies)

**Interfaces:**
- Produces: `npm test` runs Vitest in jsdom mode with `@testing-library/jest-dom` matchers available to every later test file.

- [ ] **Step 1: Install test dependencies**

```bash
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
```

- [ ] **Step 2: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    globals: true,
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, ".") },
  },
});
```

- [ ] **Step 3: Create `tests/setup.ts`**

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 4: Add `test` script to `package.json`**

In the `"scripts"` block, add:

```json
"test": "vitest run"
```

- [ ] **Step 5: Add a trivial smoke test to confirm the harness works**

Create `tests/smoke.test.ts`:

```ts
import { describe, it, expect } from "vitest";

describe("test harness", () => {
  it("runs", () => {
    expect(1 + 1).toBe(2);
  });
});
```

- [ ] **Step 6: Run tests**

Run: `npm test`
Expected: 1 passed.

- [ ] **Step 7: Commit**

```bash
git add vitest.config.ts tests/setup.ts tests/smoke.test.ts package.json package-lock.json
git commit -m "test: add Vitest + React Testing Library harness"
```

---

## Task 4: `useScrollDirection` hook and animated `Nav`

**Files:**
- Create: `hooks/useScrollDirection.ts`
- Test: `tests/useScrollDirection.test.ts`
- Create: `components/Nav.tsx`

**Interfaces:**
- Produces: `useScrollDirection(): "up" | "down"` — used by `Nav` (this task) to auto-hide on scroll-down.
- Consumes: `public/images/logo.png` (from Task 1).

- [ ] **Step 1: Write the failing test for the hook**

```ts
// tests/useScrollDirection.test.ts
import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useScrollDirection } from "@/hooks/useScrollDirection";

function setScrollY(y: number) {
  Object.defineProperty(window, "scrollY", { value: y, writable: true });
  window.dispatchEvent(new Event("scroll"));
}

describe("useScrollDirection", () => {
  it("starts as up", () => {
    const { result } = renderHook(() => useScrollDirection());
    expect(result.current).toBe("up");
  });

  it("reports down after scrolling down past the threshold", () => {
    const { result } = renderHook(() => useScrollDirection());
    act(() => setScrollY(120));
    expect(result.current).toBe("down");
  });

  it("reports up after scrolling back up", () => {
    const { result } = renderHook(() => useScrollDirection());
    act(() => setScrollY(200));
    act(() => setScrollY(50));
    expect(result.current).toBe("up");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- useScrollDirection`
Expected: FAIL — `Cannot find module '@/hooks/useScrollDirection'`.

- [ ] **Step 3: Implement the hook**

```ts
// hooks/useScrollDirection.ts
"use client";

import { useEffect, useState, useRef } from "react";

const THRESHOLD = 80;

export function useScrollDirection(): "up" | "down" {
  const [direction, setDirection] = useState<"up" | "down">("up");
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    function onScroll() {
      const y = window.scrollY;
      if (y > lastY.current && y > THRESHOLD) {
        setDirection("down");
      } else if (y < lastY.current) {
        setDirection("up");
      }
      lastY.current = y;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return direction;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- useScrollDirection`
Expected: 3 passed.

- [ ] **Step 5: Build `Nav` using the hook**

```tsx
// components/Nav.tsx
"use client";

import Image from "next/image";
import { useScrollDirection } from "@/hooks/useScrollDirection";

const LINKS = [
  { href: "#o-nama", label: "O nama" },
  { href: "#usluge", label: "Usluge" },
  { href: "#cjenik", label: "Cjenik" },
  { href: "#recenzije", label: "Recenzije" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Nav() {
  const direction = useScrollDirection();

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3
        bg-background/70 backdrop-blur-md border-b border-primary/20 transition-transform duration-300
        ${direction === "down" ? "-translate-y-full" : "translate-y-0"}`}
    >
      <a href="#hero" className="flex items-center gap-2">
        <Image src="/images/logo.png" alt="DryShine" width={40} height={40} />
        <span className="font-heading text-lg text-heading">DryShine</span>
      </a>
      <ul className="hidden md:flex gap-6 font-body text-sm">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="hover:text-primary transition-colors">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

- [ ] **Step 6: Commit**

```bash
git add hooks/useScrollDirection.ts tests/useScrollDirection.test.ts components/Nav.tsx
git commit -m "feat: add scroll-direction hook and auto-hide nav"
```

---

## Task 5: `ScrollReveal` primitive and Hero parallax section

**Files:**
- Create: `components/ScrollReveal.tsx`
- Test: `tests/ScrollReveal.test.tsx`
- Create: `components/Hero.tsx`

**Interfaces:**
- Produces: `ScrollReveal({ children, className? }: { children: React.ReactNode; className?: string })` — a fade-in/slide-up wrapper reused by About, Services, Pricing, Reviews (Tasks 6-8, 10).
- Consumes: `public/images/hero-bg.jpg` (generated in Task 9 — reference it now, file lands before Task 12's final assembly/verification).

- [ ] **Step 1: Install Framer Motion**

```bash
npm install framer-motion
```

- [ ] **Step 2: Write the failing test for `ScrollReveal`**

```tsx
// tests/ScrollReveal.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ScrollReveal from "@/components/ScrollReveal";

describe("ScrollReveal", () => {
  it("renders its children", () => {
    render(
      <ScrollReveal>
        <p>Sadržaj</p>
      </ScrollReveal>
    );
    expect(screen.getByText("Sadržaj")).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test -- ScrollReveal`
Expected: FAIL — `Cannot find module '@/components/ScrollReveal'`.

- [ ] **Step 4: Implement `ScrollReveal`**

```tsx
// components/ScrollReveal.tsx
"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function ScrollReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- ScrollReveal`
Expected: 1 passed.

- [ ] **Step 6: Build the parallax `Hero` section**

```tsx
// components/Hero.tsx
"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section id="hero" ref={ref} className="relative h-screen overflow-hidden flex items-center justify-center text-center">
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -z-10 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-60"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      <div className="px-6">
        <h1 className="font-heading text-5xl md:text-7xl text-heading">
          Prljavo <span className="text-primary">⚡</span> Blistavo.
        </h1>
        <p className="mt-4 text-lg md:text-xl text-body italic">
          Vidite razliku. Osjetite razliku.
        </p>
        <a
          href="#kontakt"
          className="inline-block mt-8 px-8 py-3 rounded-full bg-primary text-background font-heading tracking-wide
            hover:shadow-[0_0_20px_theme(colors.primary)] transition-shadow"
        >
          Zatraži ponudu
        </a>
      </div>
    </section>
  );
}
```

- [ ] **Step 7: Commit**

```bash
git add components/ScrollReveal.tsx tests/ScrollReveal.test.tsx components/Hero.tsx package.json package-lock.json
git commit -m "feat: add ScrollReveal primitive and parallax Hero section"
```

---

## Task 6: `About` section

**Files:**
- Create: `components/About.tsx`

**Interfaces:**
- Consumes: `ScrollReveal` (Task 5).

- [ ] **Step 1: Build the section**

```tsx
// components/About.tsx
import ScrollReveal from "@/components/ScrollReveal";

const POINTS = [
  { title: "Profesionalna oprema", desc: "Puzzi i paročistači industrijske klase za stvarno dubinsko čišćenje." },
  { title: "Garancija kvalitete", desc: "Ne napuštamo posao dok rezultat nije vidljiv i opipljiv." },
  { title: "Brzo i pouzdano", desc: "Dolazimo na dogovoreni termin i završavamo u najavljenom roku." },
];

export default function About() {
  return (
    <section id="o-nama" className="py-24 px-6 max-w-4xl mx-auto text-center">
      <ScrollReveal>
        <h2 className="font-heading text-3xl md:text-4xl text-heading">O nama</h2>
        <p className="mt-4 text-body leading-relaxed">
          DryShine je splitski obrt specijaliziran za dubinsko čišćenje automobila, tepiha
          i namještaja. Koristimo profesionalnu opremu i provjerene metode kako bismo
          uklonili i najtvrdokorniju prljavštinu, mrlje i neugodne mirise — bez oštećenja
          materijala.
        </p>
      </ScrollReveal>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {POINTS.map((point) => (
          <ScrollReveal key={point.title}>
            <h3 className="font-heading text-lg text-primary">{point.title}</h3>
            <p className="mt-2 text-sm text-body">{point.desc}</p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/About.tsx
git commit -m "feat: add About section"
```

---

## Task 7: Pricing data and `Pricing` section

**Files:**
- Create: `lib/pricing.ts`
- Test: `tests/Pricing.test.tsx`
- Create: `components/Pricing.tsx`

**Interfaces:**
- Produces: `pricingCategories: { title: string; note?: string; items: { name: string; price: string }[] }[]` from `lib/pricing.ts`, consumed by `Pricing.tsx`.

- [ ] **Step 1: Create the pricing data module**

```ts
// lib/pricing.ts
export type PricingItem = { name: string; price: string };
export type PricingCategory = { title: string; note?: string; items: PricingItem[] };

export const pricingCategories: PricingCategory[] = [
  {
    title: "Dubinsko pranje auta",
    items: [
      { name: "Malo auto", price: "120€" },
      { name: "Srednje auto", price: "135€" },
      { name: "Veliko auto", price: "150€" },
    ],
  },
  {
    title: "Dubinsko pranje namještaja",
    items: [
      { name: "Fotelja", price: "25€" },
      { name: "Dvosjed", price: "35€" },
      { name: "Trosjed", price: "45€" },
      { name: "Kutna garnitura", price: "40€-60€" },
      { name: "Madraci", price: "20€-40€" },
      { name: "Stolice", price: "4€-8€" },
      { name: "Tepisi", price: "Na upit" },
    ],
  },
  {
    title: "Najam uređaja",
    items: [
      { name: "Puzzi 10/1", price: "35€" },
      { name: "Paročistač", price: "15€" },
      { name: "Dodatna oprema", price: "Po dogovoru" },
    ],
  },
];

export const pricingNote = "Ekstra prljav auto i namještaj se dodatno naplaćuju.";
```

- [ ] **Step 2: Write the failing test for the `Pricing` component**

```tsx
// tests/Pricing.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Pricing from "@/components/Pricing";

describe("Pricing", () => {
  it("renders every pricing category and the closing note", () => {
    render(<Pricing />);
    expect(screen.getByText("Dubinsko pranje auta")).toBeInTheDocument();
    expect(screen.getByText("Dubinsko pranje namještaja")).toBeInTheDocument();
    expect(screen.getByText("Najam uređaja")).toBeInTheDocument();
    expect(screen.getByText("135€")).toBeInTheDocument();
    expect(screen.getByText(/Ekstra prljav/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npm test -- Pricing`
Expected: FAIL — `Cannot find module '@/components/Pricing'`.

- [ ] **Step 4: Implement `Pricing`**

```tsx
// components/Pricing.tsx
import ScrollReveal from "@/components/ScrollReveal";
import { pricingCategories, pricingNote } from "@/lib/pricing";

export default function Pricing() {
  return (
    <section id="cjenik" className="py-24 px-6 max-w-5xl mx-auto">
      <ScrollReveal className="text-center">
        <h2 className="font-heading text-3xl md:text-4xl text-heading">Cjenik</h2>
      </ScrollReveal>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {pricingCategories.map((category) => (
          <ScrollReveal key={category.title}>
            <div className="border border-primary/20 rounded-lg p-6 h-full">
              <h3 className="font-heading text-lg text-primary">{category.title}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {category.items.map((item) => (
                  <li key={item.name} className="flex justify-between gap-4">
                    <span>{item.name}</span>
                    <span className="text-heading">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
      <p className="mt-8 text-center text-sm text-body/70">{pricingNote}</p>
    </section>
  );
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test -- Pricing`
Expected: 1 passed.

- [ ] **Step 6: Commit**

```bash
git add lib/pricing.ts tests/Pricing.test.tsx components/Pricing.tsx
git commit -m "feat: add pricing data and Pricing section"
```

---

## Task 8: Reviews data and `Reviews` section

**Files:**
- Create: `lib/reviews.ts`
- Create: `components/Reviews.tsx`

**Interfaces:**
- Produces: `reviews: { name: string; rating: number; quote: string }[]` from `lib/reviews.ts`, consumed by `Reviews.tsx`.

- [ ] **Step 1: Create the placeholder reviews data module**

```ts
// lib/reviews.ts
// Placeholder recenzije — zamijeniti stvarnim recenzijama klijenta kad budu dostupne.
export type Review = { name: string; rating: number; quote: string };

export const reviews: Review[] = [
  { name: "Ivana P.", rating: 5, quote: "Auto mi izgleda kao nov iznutra. Miris je potpuno nestao, presvlake kao da su nove." },
  { name: "Marko B.", rating: 5, quote: "Trosjed je bio uništen od djece i psa — sad izgleda besprijekorno. Preporuka!" },
  { name: "Ana K.", rating: 4, quote: "Brzo, profesionalno i korektna cijena. Dolaze na vrijeme i rade uredno." },
  { name: "Toni V.", rating: 5, quote: "Najbolje dubinsko čišćenje u Splitu, probao sam više firmi prije ovih." },
];
```

- [ ] **Step 2: Build the `Reviews` section**

```tsx
// components/Reviews.tsx
import ScrollReveal from "@/components/ScrollReveal";
import { reviews } from "@/lib/reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="text-primary" aria-label={`${rating} od 5 zvjezdica`}>
      {"★".repeat(rating)}
      <span className="text-body/30">{"★".repeat(5 - rating)}</span>
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="recenzije" className="py-24 px-6 max-w-5xl mx-auto">
      <ScrollReveal className="text-center">
        <h2 className="font-heading text-3xl md:text-4xl text-heading">Recenzije</h2>
      </ScrollReveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {reviews.map((review) => (
          <ScrollReveal key={review.name}>
            <div className="border border-primary/20 rounded-lg p-6 h-full">
              <Stars rating={review.rating} />
              <p className="mt-3 text-sm text-body italic">&ldquo;{review.quote}&rdquo;</p>
              <p className="mt-3 text-sm text-heading font-heading">{review.name}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add lib/reviews.ts components/Reviews.tsx
git commit -m "feat: add placeholder reviews and Reviews section"
```

---

## Task 9: Generate placeholder visuals

**Files:**
- Create: `public/images/hero-bg.jpg`
- Create: `public/images/auto-before.jpg`, `public/images/auto-after.jpg`
- Create: `public/images/namjestaj-before.jpg`, `public/images/namjestaj-after.jpg`
- Create: `public/images/tepisi-before.jpg`, `public/images/tepisi-after.jpg`

**Interfaces:**
- Produces: image files at the paths above, consumed by `Hero.tsx` (Task 5, already referencing `hero-bg.jpg`) and `Services.tsx` (Task 10).

- [ ] **Step 1: Load the image generation tool**

Call `ToolSearch` with query `"select:mcp__claude_ai_Higgsfield__generate_image"` to load the tool schema.

- [ ] **Step 2: Generate the hero background**

Call `generate_image` with a prompt describing: a dark, moody, cinematic close-up of car detailing/steam-cleaning, teal/cyan lighting accents, matching the style of the DryShine poster (dark background, cyan glow, dramatic side lighting). Save/export the result to `public/images/hero-bg.jpg`.

- [ ] **Step 3: Generate three before/after pairs**

Generate, in the same visual style (dark background, cyan accent lighting):
- `auto-before.jpg` / `auto-after.jpg`: dirty vs. spotless car seat upholstery, close-up.
- `namjestaj-before.jpg` / `namjestaj-after.jpg`: dirty vs. clean fabric sofa/armchair.
- `tepisi-before.jpg` / `tepisi-after.jpg`: dirty vs. clean carpet/rug texture.

Save each to the corresponding path under `public/images/`.

- [ ] **Step 4: Verify all seven files exist and are non-empty**

```bash
for f in hero-bg auto-before auto-after namjestaj-before namjestaj-after tepisi-before tepisi-after; do
  test -s "public/images/$f.jpg" && echo "OK: $f" || echo "MISSING: $f"
done
```

Expected: all seven print `OK`.

- [ ] **Step 5: Commit**

```bash
git add public/images
git commit -m "feat: add AI-generated placeholder visuals for hero and before/after sliders"
```

---

## Task 10: `BeforeAfterSlider` and `Services` section

**Files:**
- Create: `components/BeforeAfterSlider.tsx`
- Create: `components/Services.tsx`

**Interfaces:**
- Produces: `BeforeAfterSlider({ beforeSrc, afterSrc, alt }: { beforeSrc: string; afterSrc: string; alt: string })`.
- Consumes: `ScrollReveal` (Task 5), image files from Task 9.

- [ ] **Step 1: Install the compare-slider library**

```bash
npm install react-compare-slider
```

- [ ] **Step 2: Build `BeforeAfterSlider`**

```tsx
// components/BeforeAfterSlider.tsx
"use client";

import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt,
}: {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
}) {
  return (
    <div className="rounded-lg overflow-hidden border border-primary/20">
      <ReactCompareSlider
        itemOne={<ReactCompareSliderImage src={beforeSrc} alt={`${alt} — prije`} />}
        itemTwo={<ReactCompareSliderImage src={afterSrc} alt={`${alt} — poslije`} />}
      />
    </div>
  );
}
```

- [ ] **Step 3: Build `Services` using the slider**

```tsx
// components/Services.tsx
import ScrollReveal from "@/components/ScrollReveal";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

const SERVICES = [
  {
    key: "auto",
    title: "Auto",
    desc: "Dubinsko pranje sjedala, tepiha i obloga u vozilu — uklanjamo mrlje, prašinu i neugodne mirise.",
    before: "/images/auto-before.jpg",
    after: "/images/auto-after.jpg",
  },
  {
    key: "tepisi",
    title: "Tepisi",
    desc: "Profesionalno pranje tepiha svih vrsta, vraćamo boju i strukturu vlakana.",
    before: "/images/tepisi-before.jpg",
    after: "/images/tepisi-after.jpg",
  },
  {
    key: "namjestaj",
    title: "Namještaj",
    desc: "Fotelje, kauči i madraci — dubinsko čišćenje tapeciranog namještaja bez oštećenja materijala.",
    before: "/images/namjestaj-before.jpg",
    after: "/images/namjestaj-after.jpg",
  },
];

export default function Services() {
  return (
    <section id="usluge" className="py-24 px-6 max-w-6xl mx-auto">
      <ScrollReveal className="text-center">
        <h2 className="font-heading text-3xl md:text-4xl text-heading">Usluge</h2>
        <p className="mt-2 text-body">Povucite klizač da vidite razliku.</p>
      </ScrollReveal>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {SERVICES.map((service) => (
          <ScrollReveal key={service.key}>
            <h3 className="font-heading text-lg text-primary">{service.title}</h3>
            <p className="mt-2 text-sm text-body">{service.desc}</p>
            <div className="mt-4">
              <BeforeAfterSlider beforeSrc={service.before} afterSrc={service.after} alt={service.title} />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add components/BeforeAfterSlider.tsx components/Services.tsx package.json package-lock.json
git commit -m "feat: add before/after slider and Services section"
```

---

## Task 11: Contact form validation, `ContactForm`, and Resend Server Action

**Files:**
- Create: `lib/validateContactForm.ts`
- Test: `tests/validateContactForm.test.ts`
- Create: `lib/resend.ts`
- Create: `app/actions/sendContact.ts`
- Create: `components/ContactForm.tsx`
- Create: `components/Footer.tsx`

**Interfaces:**
- Produces: `validateContactForm(data: { name: string; contact: string; message: string }): { valid: boolean; errors: Record<string, string> }`, consumed by `ContactForm.tsx` and `sendContact.ts`.
- Produces: `sendContactMessage(prevState: ContactState, formData: FormData): Promise<ContactState>` where `ContactState = { status: "idle" | "success" | "error"; message: string }`.

- [ ] **Step 1: Write the failing test for validation**

```ts
// tests/validateContactForm.test.ts
import { describe, it, expect } from "vitest";
import { validateContactForm } from "@/lib/validateContactForm";

describe("validateContactForm", () => {
  it("passes with all fields filled", () => {
    const result = validateContactForm({ name: "Ana", contact: "091 123 4567", message: "Zanima me ponuda." });
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("fails when name is missing", () => {
    const result = validateContactForm({ name: "", contact: "091 123 4567", message: "Upit" });
    expect(result.valid).toBe(false);
    expect(result.errors.name).toBeTruthy();
  });

  it("fails when contact is missing", () => {
    const result = validateContactForm({ name: "Ana", contact: "", message: "Upit" });
    expect(result.valid).toBe(false);
    expect(result.errors.contact).toBeTruthy();
  });

  it("fails when message is missing", () => {
    const result = validateContactForm({ name: "Ana", contact: "091 123 4567", message: "" });
    expect(result.valid).toBe(false);
    expect(result.errors.message).toBeTruthy();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- validateContactForm`
Expected: FAIL — `Cannot find module '@/lib/validateContactForm'`.

- [ ] **Step 3: Implement validation**

```ts
// lib/validateContactForm.ts
export type ContactFormData = { name: string; contact: string; message: string };
export type ContactFormValidation = { valid: boolean; errors: Record<string, string> };

export function validateContactForm(data: ContactFormData): ContactFormValidation {
  const errors: Record<string, string> = {};

  if (!data.name.trim()) errors.name = "Ime je obavezno.";
  if (!data.contact.trim()) errors.contact = "Email ili telefon je obavezan.";
  if (!data.message.trim()) errors.message = "Poruka je obavezna.";

  return { valid: Object.keys(errors).length === 0, errors };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- validateContactForm`
Expected: 4 passed.

- [ ] **Step 5: Install Resend and add the client**

```bash
npm install resend
```

```ts
// lib/resend.ts
import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);
export const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "info@dryshine-split.example";
```

Add to `.env.local` (create if missing, already gitignored by `create-next-app`):

```
RESEND_API_KEY=replace_with_real_key
CONTACT_TO_EMAIL=replace_with_client_email
```

- [ ] **Step 6: Implement the Server Action**

```ts
// app/actions/sendContact.ts
"use server";

import { resend, CONTACT_TO_EMAIL } from "@/lib/resend";
import { validateContactForm } from "@/lib/validateContactForm";

export type ContactState = { status: "idle" | "success" | "error"; message: string };

export async function sendContactMessage(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const data = {
    name: String(formData.get("name") ?? ""),
    contact: String(formData.get("contact") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const { valid, errors } = validateContactForm(data);
  if (!valid) {
    return { status: "error", message: Object.values(errors).join(" ") };
  }

  try {
    await resend.emails.send({
      from: "DryShine web <upiti@dryshine-split.example>",
      to: CONTACT_TO_EMAIL,
      subject: `Novi upit od ${data.name}`,
      text: `Ime: ${data.name}\nKontakt: ${data.contact}\n\nPoruka:\n${data.message}`,
    });
    return { status: "success", message: "Hvala! Vaš upit je poslan, javit ćemo se uskoro." };
  } catch {
    return {
      status: "error",
      message: "Nešto je pošlo po zlu. Pokušajte ponovno ili nas nazovite izravno na +385 91 730 7839.",
    };
  }
}
```

- [ ] **Step 7: Build `ContactForm`**

```tsx
// components/ContactForm.tsx
"use client";

import { useActionState } from "react";
import { sendContactMessage, type ContactState } from "@/app/actions/sendContact";

const initialState: ContactState = { status: "idle", message: "" };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);

  return (
    <form action={formAction} className="mt-8 grid gap-4 max-w-md mx-auto text-left">
      <input
        name="name"
        placeholder="Ime i prezime"
        required
        className="bg-transparent border border-primary/30 rounded px-4 py-2 focus:outline-none focus:border-primary"
      />
      <input
        name="contact"
        placeholder="Email ili telefon"
        required
        className="bg-transparent border border-primary/30 rounded px-4 py-2 focus:outline-none focus:border-primary"
      />
      <textarea
        name="message"
        placeholder="Opišite što je potrebno očistiti..."
        required
        rows={4}
        className="bg-transparent border border-primary/30 rounded px-4 py-2 focus:outline-none focus:border-primary"
      />
      <button
        type="submit"
        disabled={pending}
        className="px-6 py-3 rounded-full bg-primary text-background font-heading tracking-wide disabled:opacity-50
          hover:shadow-[0_0_20px_theme(colors.primary)] transition-shadow"
      >
        {pending ? "Šaljem..." : "Pošalji upit"}
      </button>
      {state.status !== "idle" && (
        <p className={state.status === "success" ? "text-primary text-sm" : "text-red-400 text-sm"}>
          {state.message}
        </p>
      )}
    </form>
  );
}
```

- [ ] **Step 8: Build `Footer` with contact section wrapper**

```tsx
// components/Footer.tsx
import ContactForm from "@/components/ContactForm";

export default function Footer() {
  return (
    <section id="kontakt" className="py-24 px-6 text-center border-t border-primary/10">
      <h2 className="font-heading text-3xl md:text-4xl text-heading">Kontakt</h2>
      <p className="mt-2 text-body">Split i okolica — radnim danom i vikendom, po dogovoru.</p>
      <ContactForm />
      <div className="mt-10 text-sm text-body/70 space-y-1">
        <p>+385 91 730 7839</p>
        <p>Instagram: @dryshine.split</p>
      </div>
    </section>
  );
}
```

- [ ] **Step 9: Run the full test suite**

Run: `npm test`
Expected: all tests pass.

- [ ] **Step 10: Commit**

```bash
git add lib/validateContactForm.ts tests/validateContactForm.test.ts lib/resend.ts app/actions/sendContact.ts components/ContactForm.tsx components/Footer.tsx package.json package-lock.json .gitignore
git commit -m "feat: add contact form with validated Resend email Server Action"
```

---

## Task 12: Assemble the page, responsive/manual verification, and final push

**Files:**
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `Nav`, `Hero`, `About`, `Services`, `Pricing`, `Reviews`, `Footer` (all previous tasks).

- [ ] **Step 1: Assemble all sections in `app/page.tsx`**

```tsx
// app/page.tsx
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Pricing />
        <Reviews />
        <Footer />
      </main>
    </>
  );
}
```

- [ ] **Step 2: Run full test suite and production build**

```bash
npm test
npm run build
```

Expected: all tests pass, build succeeds with no type errors.

- [ ] **Step 3: Manual verification in browser (per superpowers:verification-before-completion — do not skip)**

```bash
npm run dev -- --port 3100 &
```

Using the `claude-in-chrome` tools (or ask the user to check manually), open `http://localhost:3100` and verify:
- Hero parallax: background moves slower than foreground text while scrolling.
- Nav hides on scroll-down, reappears on scroll-up.
- Each section fades/slides in as it enters the viewport.
- Before/after sliders in Services drag correctly and show the two images.
- Cjenik shows all three categories with the exact prices from Task 7.
- Recenzije shows 4 review cards with star ratings.
- Kontakt form: submitting with empty fields is blocked by `required`; submitting valid data shows the success/error message from the Server Action (Resend call will fail without a real `RESEND_API_KEY` — confirm the error path shows the phone-number fallback message, not a crash).
- Resize to a mobile viewport (375px wide) and confirm no horizontal scroll, nav becomes usable, sections stack cleanly.

Kill the dev server afterward: `kill %1`

- [ ] **Step 4: Fix any issues found during manual verification, re-test, and commit each fix separately**

(No fixed code here — apply whatever the manual pass surfaces, following the same test-then-commit pattern as prior tasks.)

- [ ] **Step 5: Final commit and push**

```bash
git add app/page.tsx
git commit -m "feat: assemble full DryShine one-page site"
git push origin main
```

- [ ] **Step 6: Confirm the pushed state matches local**

```bash
git status
git log --oneline -5
```

Expected: `git status` shows clean working tree, `origin/main` matches `main`.
