<div align="center">

# 🔴 Pramanix (প্রমাণিক্স)

**Answers that show their proof. · যে উত্তরের সাথে প্রমাণ থাকে।**

A proof-first clinical assistant for Bangladeshi doctors (*প্রমাণ = proof*).  
Built for **Aethermind National Innovation Challenge 2026**.

![Next.js](https://img.shields.io/badge/Next.js-16.5-006A4E?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-006A4E?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0E7C86?style=flat-square&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Radix_Nova-0B2B26?style=flat-square)
![i18n](https://img.shields.io/badge/Language-Bangla_%2F_English-1C7C4C?style=flat-square)

</div>

---

## Overview

**Pramanix** is a bilingual (Bangla default, English secondary) clinical assistant landing page and interactive prototype designed for Bangladeshi physicians. Every claim is grounded in a closed verified library with inline `[1]` citations, medicine safety checks (`OK` / `Check` / `Block`), and OTP + consent-gated patient records.

> **Clinical & Prototype Notice**  
> *Prototype with sample data. Supports doctors, does not replace their judgment.*

---

## Key Capabilities

| Capability | Description |
|---|---|
| **Cited Answers** | Every clinical claim displays numbered citations (`[1]`) linked to source excerpts, and abstains when no verified proof exists. |
| **Medicine Safety Checks** | Screens medicine + patient condition/allergy combinations into clear **`OK`**, **`Check`**, or **`Block`** states. |
| **Consent-First Patient Record** | Visit history unlocks only after patient OTP verification (demo code: `123456`) and explicit consent toggle. |
| **Bangla, English & Banglish** | Bangla (`bn`) is the default language with instant `BN / EN` switching in the header and footer. |
| **Privacy & Residency** | Patient data stays in Bangladesh; names and phone numbers are stripped (*de-identified*) before any AI call. |
| **Regulatory Alignment** | Treatment guidance launches only after required **DGDA** clearance. |

---

## Visual & Color System

A calm medical palette anchored by Bangladesh flag green (`#006A4E`) with the red sun (`#F42A41`) used strictly as a minimal dot motif and `Block` safety indicator (< 5% of any viewport).

| Token | Light | Dark | Usage |
|---|---|---|---|
| `--primary` | `#006A4E` | `#3DBE95` | Brand green — primary CTAs, links, headings |
| `--foreground` | `#0B2B26` | `#E8F3EF` | Deep ink — primary body & heading text |
| `--background` | `#FFFFFF` | `#0E1F1C` | Clinical white / dark surface |
| `--secondary` | `#E7F4EF` | `#15332D` | Soft mint wash — alternating sections |
| `--info` | `#0E7C86` | `#5CC6CF` | Medical teal — citation chips & focus ring |
| `--warning` | `#B26A00` | `#F2B84B` | Caution amber — `Check` safety state |
| `--success` | `#1C7C4C` | `#66D19A` | Success green — `OK` safety state |
| `--destructive` | `#F42A41` | `#FF6B7C` | Flag red — dot motif & `Block` safety state |

- **Typography**: `Noto Sans Bengali` + `Inter` (self-hosted via `@fontsource`), `18px` body text, `1.6` line height, `clamp()` fluid headings.
- **Motion & Accessibility**: Respects `prefers-reduced-motion`, WCAG AA contrast, keyboard-operable Radix/shadcn primitives, visible teal focus rings.

---

## Landing Page Architecture

1. **Header** — Sticky blurred navigation with red-dot logo, section links, `BN / EN` toggle, light/dark theme toggle, mobile `Sheet` drawer, and **Try the prototype** CTA (`/app/ask`).
2. **Hero** — Headline, subtext, primary/secondary CTAs, and an interactive phone-style chat mock with `[1]` citation `HoverCard`.
3. **Problem Strip** — Three verified context facts (*Asia News Network, 2025*).
4. **How It Works** — Four interactive steps (`Understand`, `Retrieve and cite`, `Check safety`, `Doctor decides`) with active red-dot marker.
5. **Features Grid** — Six cards covering citations, medicine safety, OTP/consent records, multilingual voice/chat, closed verified library, and six roles with admin control.
6. **Interactive Preview** — Three-tab live demo (`Ask and cite`, `Medicine safety`, `Patient record`).
7. **Safety & Privacy** — Data residency, de-identification `Tooltip`, physician-in-charge `Alert`, and expandable `Accordion`.
8. **Who It Is For** — Role tabs for Doctors, Students, Researchers, and Clinics & institutions.
9. **Roadmap** — Five-stage `Progress` stepper (Foundations → Closed pilot → Reference & records → Treatment guidance after clearance → Scale).
10. **FAQ** — Collapsible 5-question `Accordion`.
11. **Final CTA** — High-contrast primary green card linking to `/app/ask`.
12. **Footer** — Aethermind 2026 note, GitHub link, language switch, prototype disclaimer `Dialog`, and mandatory footer notice.

---

## Project Structure

```text
├── app/
│   ├── app/ask/page.tsx         # Prototype interactive route (/app/ask)
│   ├── globals.css              # Tailwind v4 tokens, light/dark variables, typography
│   ├── layout.tsx               # Root layout, fonts, SEO & Open Graph metadata
│   └── page.tsx                 # Public landing page (/)
├── components/
│   ├── demo/
│   │   └── interactive-preview.tsx
│   ├── landing/                 # All 12 landing sections + shared UI wrappers
│   ├── ui/                      # shadcn/ui (Radix Nova) primitives
│   └── providers.tsx            # ThemeProvider, LocaleProvider, TooltipProvider, Toaster
├── i18n/
│   └── request.ts               # next-intl configuration
├── messages/
│   ├── bn.json                  # Bangla copy (default)
│   └── en.json                  # English copy
└── next.config.ts
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Lint
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

---

## Quality Verification

- **Production Build & ESLint**: `npm run build` and `npm run lint` pass with 0 errors.
- **Playwright**: Verified default Bangla rendering, `BN / EN` language switch, light/dark theme toggle, interactive preview tabs, zero console/page errors, and zero horizontal overflow at `390px`, `768px`, and `1440px`.
- **Lighthouse**: Accessibility `96`, Best Practices `100`, SEO `100`.

---

<div align="center">

*Prototype with sample data. Supports doctors, does not replace their judgment.*

</div>
