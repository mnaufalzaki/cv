<div align="center">

# CV & Web Portfolio (naufalzaki.tech)

**Curriculum Vitae (PDF) and bilingual Next.js static portfolio website for Muhammad Naufal Zaki.**

[![Live Site](https://img.shields.io/badge/Live-naufalzaki.tech-0A66C2?style=flat-square&logo=googlechrome&logoColor=white)](https://naufalzaki.tech)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.4-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4.2-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**[View CV (PDF)](Muhammad%20Naufal%20Zaki_CV%20.pdf)** · **[Visit naufalzaki.tech](https://naufalzaki.tech)** · [Web Portfolio Technical Guide](Web%20Portofolio/README.md)

</div>

---

## Overview

This repository hosts two assets for **Muhammad Naufal Zaki** (Information Systems, Universitas Airlangga):

1. **Curriculum Vitae (`Muhammad Naufal Zaki_CV .pdf`):** Printable, up-to-date resume PDF.
2. **Web Portfolio (`Web Portofolio/`):** Self-contained Next.js 16 + TypeScript static site powering [naufalzaki.tech](https://naufalzaki.tech), featuring bilingual EN/ID switching, dark/light themes, a GSAP + `ascii-reveal` intro sequence, and an interactive personal spaces drawer.

## Repository Structure

```text
cv/
├── Muhammad Naufal Zaki_CV .pdf   # Latest printable CV
├── README.md                      # Repository overview
└── Web Portofolio/                # Next.js 16 static portfolio source code
    ├── app/                       # Routes (/, /projects/), portfolio-data.ts, globals.css
    ├── components/                # PortfolioPage, PortfolioIntro, UI components
    ├── lib/                       # Site config, motion timelines, metadata utilities
    ├── public/                    # Optimized profile images, OG image, downloadable CV
    ├── tests/                     # Node native tests for preferences and intro behavior
    ├── package.json
    └── README.md                  # Detailed local dev, animation, and audit docs
```

## Tech Stack (Web Portfolio)

| Layer | Technology |
|---|---|
| Framework | Next.js 16.4 (Static Export to `out/`), React 19.2, TypeScript 5.9 |
| Styling | Tailwind CSS 4.2, Radix UI, Lucide Icons, Geist & Caveat fonts |
| Motion | GSAP 3.15, `ascii-reveal` 0.3.0 |
| Testing & Quality | ESLint 9, TypeScript strict check, `node --test` |

## Quick Start (Web Portfolio)

**Requirements:** Node.js `>= 22.13.0` and `npm`.

```bash
git clone https://github.com/mnaufalzaki/cv.git
cd "cv/Web Portofolio"
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. For production static build and local preview:

```bash
npm run build
npm run preview
```

For environment variables, animation specifications, personal spaces configuration, and verification tests, see [Web Portofolio/README.md](Web%20Portofolio/README.md).

## Contact

- **Portfolio:** [naufalzaki.tech](https://naufalzaki.tech)
- **LinkedIn:** [linkedin.com/in/naufalz](https://linkedin.com/in/naufalz)
- **GitHub:** [@mnaufalzaki](https://github.com/mnaufalzaki)
