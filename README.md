# DeCypher

**Understand every crypto transaction before you sign.**

DeCypher is a browser extension concept that intercepts crypto transactions and translates smart contract calldata into clear, human-readable explanations in real time using a local LLM. It classifies risk levels and highlights dangerous permissions like unlimited token approvals.

> **Note:** This is a near-complete website mockup created for a school assignment.

---

## Features

- **Real-time Transaction Decoding** - Translates complex calldata into plain English
- **Risk Classification System** - Color-coded alerts (Green/Yellow/Orange/Red)
- **Unlimited Approval Detection** - Warns users about dangerous token permissions
- **Privacy-First Design** - All processing happens locally, no data transmitted
- **Multi-Chain Support** - Works with Ethereum, Polygon, and Arbitrum

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Language:** TypeScript
- **Animations:** Custom CSS animations

---

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/decipher-web.git

# Navigate to project directory
cd decipher-web

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles and CSS variables
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main landing page
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Hero section with CTAs
│   ├── TryDeCypher.tsx  # Interactive transaction decoder
│   ├── WhyThisMatters.tsx
│   ├── Problem.tsx      # Problem statement section
│   ├── Solution.tsx     # Before/after comparison
│   ├── HowItWorks.tsx   # 3-step process
│   ├── RiskAlerts.tsx   # Risk level cards
│   ├── PowerUsers.tsx   # Advanced user features
│   ├── BuiltForPrivacy.tsx
│   ├── Privacy.tsx      # Privacy features
│   ├── Compatibility.tsx
│   ├── Demo.tsx         # Mock extension UI
│   ├── Pricing.tsx      # Pricing tiers
│   ├── FinalCTA.tsx     # Final call-to-action
│   ├── Footer.tsx       # Site footer
│   └── PrototypeBanner.tsx
```

---

## Transaction Decoder

The "Try DeCypher" section includes real signature-based decoding:

| Signature | Function | Risk Level |
|-----------|----------|------------|
| `0xa9059cbb` | ERC20 transfer | Safe |
| `0x095ea7b3` | Token approval | Medium/Critical |
| `0x23b872dd` | transferFrom | Medium |
| `0xa22cb465` | setApprovalForAll | Critical |

### Test Calldata Examples

**Standard Transfer:**
```
0xa9059cbb000000000000000000000000abcdef1234567890abcdef1234567890abcdef120000000000000000000000000000000000000000000000000000000000000064
```

**Unlimited Approval (Critical):**
```
0x095ea7b3000000000000000000000000abcdef1234567890abcdef1234567890abcdef12ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
```

---

## Design System

### Colors

- **Background:** `#030712` (Deep navy/black)
- **Accent:** `#6366f1` (Indigo)
- **Safe:** `#22c55e` (Green)
- **Caution:** `#eab308` (Yellow)
- **Warning:** `#f97316` (Orange)
- **Danger:** `#ef4444` (Red)

### Typography

- Font: Geist Sans / Geist Mono
- Clean, minimal hierarchy
- Generous whitespace

---

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## License

This project was created for educational purposes.

---

## Acknowledgments

- Design inspired by Stripe, Linear, and modern Web3 applications
- Icons from Lucide React
- Built with Next.js and Tailwind CSS
