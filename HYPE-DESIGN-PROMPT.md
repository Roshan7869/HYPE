# HYPE — Luxury Auction House Design Prompt

> **Purpose:** A single comprehensive prompt encoding all world-class design engineering contexts for rebuilding HYPE as a visually stunning luxury auction platform. Use this prompt with any AI coding agent (Codebuff, Claude Code, Codex, Aider) to implement the design.

---

## ⚠️ CRITICAL DESIGN DIRECTION

**HYPE is a luxury auction house — NOT a stock market dashboard.**

The previous vision preview looked like Bloomberg Terminal. We do NOT want:
- Dense data tables (watchlists, order books, indices grids)
- Red/green trading colors
- Ticker tapes scrolling like NASDAQ
- "Market Pulse", "Heatmap", "Depth" financial terminology
- High information density with small text

HYPE must feel like **Sotheby's × Farfetch × Apple** — editorial, atmospheric, emotionally evocative. Products are art. Bidding is theater. Data is whispered, not shouted.

---

## 1. BRAND POSITIONING (Debbie Millman Archetype Framework)

### Archetype: Outlaw Connoisseur
- **Axis:** Rebel × Curator
- **Voice:** "We know what's fire. You're either early or late."
- **Promise:** Access to rare, authenticated luxury through competitive ritual
- **Energy:** Dark, confident, selective — not for everyone

### Tone & Voice
- Authoritative but not arrogant
- Curatorial, not algorithmic
- "This matters" — every element signals significance
- Speak to the collector, not the mass market

### Tagline Concepts
- "Bid. Win. Own."
- "The House of HYPE"
- "Where Culture Gets Valued"
- "Rare. Real. Yours."

---

## 2. COLOR SYSTEM (Tobias van Schneider + Linear Philosophy)

### Core Palette
```
Dark Base:     #070707  (near-black hero surface)
Surface Card:  #111111  (glass card base)
Surface Alt:   #1A1A1A  (secondary surfaces)
Text Primary:  #F0EDE8  (warm off-white)
Text Secondary:#8A8580  (muted warm gray)
Text Muted:    #555050  (minimal contrast)
```

### Accent: Champagne Gold
```
Gold Primary:  #C6964E
Gold Light:    #D4A95A
Gold Dark:     #A07838
Gold Glass:    rgba(198,150,78,0.08)
Gold Border:   rgba(198,150,78,0.2)
```

Gold is the ONLY accent color. White, off-white, and gold. That's it. No red. No green. No blue.

### Surface System (5 Levels)
```
Level 0: #070707     — Page background
Level 1: rgba(17,17,17,0.85) + backdrop-blur(20px) — Glass nav/hero
Level 2: #111111     — Card backgrounds
Level 3: #1A1A1A     — Elevated cards / modals
Level 4: #222222     — Hover states / active elements
```

---

## 3. TYPOGRAPHY (Apple HIG × Editorial Luxury)

### Headings: Playfair Display (Serif — editorial elegance)
```css
--font-display: 'Playfair Display', Georgia, serif;
```
- Use for: Hero headlines, section titles, product names, bid amounts, lot numbers
- Weight range: 400 (regular) to 700 (bold)
- Letter-spacing: -0.02em for large display, 0 for body
- Size hierarchy: 6.4rem → 4.8rem → 3.6rem → 2.4rem

### Body: Inter (Sans-serif — modern clarity)
```css
--font-body: 'Inter', -apple-system, sans-serif;
```
- Use for: Descriptions, metadata, buttons, navigation, bid history
- Weight range: 300 (light) to 600 (semibold)
- Line-height: 1.5 for body text, 1.2 for tight UI

### Typographic Rules
- **Serif for romance, Sans for utility** — never mix on the same hierarchy level
- Product title = Playfair Display. Bid amount = Playfair Display. Description = Inter.
- ALL CAPS + letter-spacing: 0.08em for labels, badges, timestamps
- Minimum font size: 1.2rem (12px) for secondary labels
- Maximum font weight: Never use 900 — 700 is the heaviest allowed

---

## 4. SPATIAL SYSTEM (Tobias van Schneider "Less But Better")

### Whitespace Values
```
Section padding:      8rem vertical
Card padding:         3.2rem
Grid gap:             2.4rem
Component gap:        1.6rem
Micro spacing:        0.8rem
```

### Grid
- 12-column grid system
- Max container width: 1280px (tighter than typical — luxury breathes)
- Product cards: 3 columns on desktop, 2 on tablet, 1 on mobile
- Editorial layout: 60/40 hero/rail split

### Density Rule
**Never show more than 9 items on screen at once.** If you need more, paginate or filter. Luxury feels curated, not abundant.

---

## 5. COMPONENT DESIGN (shadcn/ui + Radix Principles)

### Glassmorphism Nav (Hero-Level)
```css
.glass-header {
  background: rgba(17, 17, 17, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
```
- Fixed position, always visible
- Logo = "HYPE." in Playfair Display, gold
- Nav links: Inter 500, text-secondary, gold underline on active
- CTA button: gold border, subtle, rounded-sm

### Hero Section
- Full-viewport-height hero with **auto-rotating product spotlight** (3-5s intervals)
- Single hero product at a time — massive image, left-aligned
- Product info: name, current bid, time remaining, bid button
- NO ticker tape, NO market stats, NO indices
- Background: subtle video/gradient with parallax depth
- Animation: GSAP fade transition between lots

### Product Card
```css
.product-card {
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
```
- Image: full-bleed top, 4:3 aspect ratio, zoom on hover
- Content: product name (Playfair), current bid (Playfair, gold), time remaining
- Badge: "LIVE NOW" in gold capsule, pulsing dot
- Hover: subtle lift (transform: translateY(-4px)), image scale 1.05
- NO price charts, NO bid bars, NO unnecessary data

### Bid Button
- Full-width on product card
- Gold gradient background (gold light → gold dark)
- Text: "Place Bid" in Inter 600
- Hover: subtle brightness increase, slight scale
- Click: morph into confirmation state with check animation
- Disabled state: transparent gold border, muted text

### Timer / Countdown
- Large Playfair Display numerals in gold
- Labels in Inter ALL CAPS 0.08em tracking
- When <60s: gentle pulse animation on the timer
- When <10s: accelerate pulse, slight red shift (only here, only briefly)

### Bid Activity Feed
- Vertically scrolling list of recent bids on the current lot
- Each row: avatar circle, username (Inter 500), bid amount (Playfair, gold), timestamp
- Fade in new bids from bottom
- Max height: 400px, scrollable
- Empty state: "Be the first to bid"

### Section Titles
```css
.section-title {
  font-family: 'Playfair Display', serif;
  font-size: 3.6rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 0.8rem;
}

.section-subtitle {
  font-family: 'Inter', sans-serif;
  font-size: 1.6rem;
  color: #8A8580;
  line-height: 1.5;
}
```

---

## 6. ATMOSPHERE & MOTION (Apple HIG 700ms Rule)

### Micro-interactions (700ms sweet spot)
- Button hover: 200ms ease-out
- Card hover lift: 400ms cubic-bezier(0.16, 1, 0.3, 1)
- Page scroll reveal: stagger 100ms per element, 600ms fade-up
- Bid confirmation: 700ms morph animation
- Modal open: 300ms scale + fade
- Toast notification: 400ms slide-in, 300ms slide-out

### Scroll Animations (GSAP)
- Use `ScrollTrigger` for entry animations
- Fade-up + translateY(30px) → translateY(0)
- Stagger children: 80ms delay between each
- **Do NOT animate data — animate atmosphere**
- Products fade in like gallery reveals
- Sections dissolve into view

### Bidding Theater
- When a bid is placed: brief gold shimmer across the card
- When outbid: subtle notification bottom-left
- Timer urgency: <60s pulse (opacity 0.8→1 cycle)
- Win state: full-screen gold overlay, "YOU WON" in Playfair, confetti (but restrained)
- All bid animations are **celebratory, not transactional**

---

## 7. PAGES & SECTIONS

### A. Homepage
**Above the fold (100vh):**
1. Glassmorphism nav (blur, fixed)
2. Hero product spotlight (full-bleed, auto-rotating 4 products)
3. Product info overlay on image: Lot #, Name, Current Bid, Timer
4. Single "Place Bid" CTA

**Below the fold:**
5. **Featured Lots** section — 6 premium products in glass cards, 3×2 grid
6. **How It Works** — 3-step editorial section with illustrations
7. **Live Now** — 3 current auctions ending soon, larger cards
8. **Editorial** — 2 featured articles with large imagery
9. **Newsletter** — Minimal, one field + submit
10. **Footer** — Logo, 3 link columns, social, legal

### B. Product Detail Page
1. Glass header (same as homepage)
2. Two-column layout: large product image (left), details (right)
3. Image gallery: thumbnails below main image
4. Right column: Lot #, Title, Description (Inter), Starting Bid
5. Current bid display (Playfair, gold, large)
6. Bid button + max bid input
7. Timer with phase indicators: "Preview" → "Live" → "Ending Soon" → "Sold"
8. Bid history feed (vertical scroll)
9. Authentication badge + provenance info
10. Related lots (2-3 cards at bottom)

### C. Seller Submission Page
1. Glass header
2. Centered form in card, max 720px wide
3. Fields: Product name, Category, Description, Starting bid, Images (drag-drop)
4. Luxury form styling: gold focus rings, subtle borders
5. Preview card on right (desktop) showing how it'll look
6. Submit button: gold gradient, full-width
7. Success state: "Your lot is under review" with illustration

### D. About / Editorial
1. Header (variant — editorial style, large serif)
2. Mixed-content grid: large feature article + smaller stories
3. Each card: category tag, headline, excerpt, read time
4. "Our Curation" — brand philosophy section
5. Authentication process explainer

---

## 8. INTERACTION STATES (Radix Accessibility)

Every interactive element must have 4 states:
```css
/* Default */
.btn { background: gold-gradient; }

/* Hover */
.btn:hover { filter: brightness(1.1); transform: scale(1.02); }

/* Focus-visible (keyboard) */
.btn:focus-visible { outline: 2px solid #C6964E; outline-offset: 2px; }

/* Active / Press */
.btn:active { transform: scale(0.98); }

/* Disabled */
.btn:disabled { opacity: 0.4; cursor: not-allowed; }
```

Touch targets: minimum 44×44px per Apple HIG.

---

## 9. MOBILE RESPONSIVENESS

- Below 1024px: 2-column product grid
- Below 768px: Single column, hamburger nav, bottom-sheet bid form
- Below 480px: 1.6rem body text, 3.2rem section padding
- Hero on mobile: product image takes full width, info stacks below
- Bid button: fixed bottom on product page (mobile)
- Touch-friendly: all interactive elements ≥44px

---

## 10. WHAT NOT TO DO (Anti-Patterns)

| ❌ Avoid | ✅ Instead |
|----------|-----------|
| Stock market ticker tape | Hero product spotlight auto-rotating |
| Red/green financial colors | Gold accent only, monochrome rest |
| Data tables / order books | Editorial layouts, product cards |
| "Market Pulse", "Indices" terminology | "Featured Lots", "Live Now", "Curated" |
| Dense information density | Generous whitespace, curated scarcity |
| Small text (under 12px) | Minimum 12px, comfortable reading |
| Chart visualizations | Beautiful product photography |
| "Buy/Sell/Neutral" labels | "Place Bid", "Watch Lot", "Ending Soon" |
| Multiple accent colors | One gold accent, everything else neutral |
| Financial dashboard layout | Editorial magazine layout |

---

## 11. IMPLEMENTATION ORDER

### Phase 1: Foundation (Day 1)
1. CSS variables for full design system
2. Typography: Playfair Display + Inter via Google Fonts
3. Color system: dark base + champagne gold accent
4. Glassmorphism nav component
5. Reset + base styles

### Phase 2: Components (Day 2-3)
6. Hero section with auto-rotating product spotlight
7. Product card component (glass card, image, bid info)
8. Bid button with states
9. Countdown timer component
10. Bid activity feed

### Phase 3: Pages (Day 3-4)
11. Homepage layout (hero → featured → live → editorial)
12. Product detail page (two-column, gallery, bidding)
13. Seller submission form
14. About/editorial page

### Phase 4: Polish (Day 5)
15. GSAP scroll animations
16. Bidding theater effects (shimmer, win state, timer pulse)
17. Mobile responsive breakpoints
18. Form validation + success states
19. Keyboard accessibility pass

---

## 12. DESIGN ENGINEERING CONTEXTS REFERENCE

| Context Source | Applied As |
|----------------|-----------|
| **shadcn/ui + Radix** | Composable components, accessible primitives, CSS variable tokens |
| **Vercel Geist Design** | Semantic type hierarchy, reduced surface noise, 2-type-scales |
| **Apple HIG** | 700ms micro-interactions, backdrop blur, spatial hierarchy, 44px touch targets |
| **Linear Design** | One accent color (#C6964E), monochrome everything else, instant hover feedback |
| **Tobias van Schneider** | "Less but better": generous whitespace, ritualized UX, sensory minimalism |
| **Debbie Millman Archetypes** | "Outlaw Connoisseur" brand position: rebel + curator |
| **Sotheby's Digital** | Heritage-meets-tech: hybrid live bidding theater, preview→live→sold phases |
| **Farfetch / Net-a-Porter** | Editorial-as-commerce, provenance docs, condition reports |
| **Playfair Display** | Editorial serif for romance and elegance |
| **Inter** | Clean sans-serif for modern utility |
| **GSAP + ScrollTrigger** | Atmospheric scroll reveals, not data animation |

---

## DELIVERABLES

Apply this design system to the existing HYPE files:

1. **`index.html`** — Complete homepage with hero spotlight + featured lots + live now + editorial
2. **`product.html`** — Product detail with gallery, bidding panel, bid history, timer
3. **`sell.html`** — Seller form with luxury styling
4. **`style.css`** — Full CSS variable system, all component styles
5. **`script.js`** — GSAP animations, auto-rotating hero, bid flow, timer logic

Design decision authority is this document. If a choice isn't covered here, default to: **"Would Sotheby's put this on their homepage? If not, don't put it on HYPE's."**
