# N7 Banking — Landing Page

Pixel-matched React implementation of the N7 modern banking Figma design.

## Tech Stack

- **Vite** — fast dev server & build tool
- **React 18** — UI library
- **Tailwind CSS** — utility-first styling
- **Framer Motion** — scroll animations & micro-interactions
- **Lucide React** — clean icon set

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
n7-banking/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Fixed top nav with blur backdrop
│   │   ├── Hero.jsx            # Hero with floating bank cards + glow
│   │   ├── Solutions.jsx       # 5-card solutions grid
│   │   ├── CloudBanking.jsx    # Cloud-based core banking + dashboard mock
│   │   ├── EfficientBanking.jsx # Features list with reports image
│   │   ├── CTABanner.jsx       # Reusable "Take advantage" banner
│   │   ├── MarqueeStrip.jsx    # Animated "Say to the new way" strip
│   │   ├── DigitalBanking.jsx  # Light-themed phones showcase (3 phones)
│   │   ├── Insights.jsx        # Fintech blog cards
│   │   ├── CaseStudies.jsx     # Case study slider with X-pattern
│   │   └── Footer.jsx          # Giant N7 logo + office addresses + links
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # Tailwind + custom utilities
├── index.html
├── package.json
├── tailwind.config.js          # N7 brand color palette
├── postcss.config.js
└── vite.config.js
```

## Design System

### Colors (from Tailwind config)

| Token | Hex | Usage |
|-------|-----|-------|
| `n7-bg` | `#020817` | Main dark background |
| `n7-surface` | `#0a1428` | Card surfaces |
| `n7-card` | `#0d1b35` | Card backgrounds |
| `n7-border` | `#1a2845` | Borders & dividers |
| `n7-blue` | `#1e7fff` | Primary brand blue |
| `n7-blue-bright` | `#3a9bff` | Accent / highlights |
| `n7-blue-glow` | `#0066ff` | Glow effects |
| `n7-text` | `#e6edf7` | Body text |
| `n7-muted` | `#8b9ab8` | Muted text |
| `n7-dim` | `#5a6b8c` | Dim text |

### Typography

- **Display font:** Manrope (300–800) — headlines & numbers
- **Body font:** Inter (300–600) — paragraphs & UI text

### Animations

- Page-load staggered reveals via Framer Motion
- Scroll-triggered fades on every section (`whileInView`)
- Hero card float loop (`animate y: [0, -12, 0]`)
- Marquee infinite scroll
- Hover lifts on cards (`whileHover y: -4`)

## Customization

- **Replace text content:** edit the data arrays at the top of each component file
- **Swap icons:** change Lucide imports in each component
- **Adjust brand colors:** modify `tailwind.config.js`
- **Add real images:** drop into `src/assets/` and import in components

## Browser Support

Modern evergreen browsers (Chrome, Safari, Firefox, Edge). No IE.
