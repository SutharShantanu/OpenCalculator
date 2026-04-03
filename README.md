# OpenCalculator

OpenCalculator is a modern, fast, and responsive utility application designed to help you quickly perform calculations and unit conversions. Built with the latest web technologies, it focuses on performance, accessibility, and a delightful user experience.

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Roadmap](#roadmap)
- [Installation](#installation)
- [Usage](#usage)
- [License](#license)

---

## Features

- **Standard Calculations** — Seamless arithmetic operations
- **Comprehensive Unit Converters** — Switch effortlessly between Currency, Temperature, Length, Weight, and more!
- **Responsive UI** — Works beautifully on desktop, tablet, and mobile browsers
- **Keyboard Accessible** — Built with ARIA roles & accessibility best practices
- **Customizable Themes** — Light/Dark mode support seamlessly adapting to system preferences
- **Minimalist Design** — Utilizing polished, standardized Shadcn UI components for an unparalleled look

---

## Tech Stack

**Core Framework**
- [Next.js](https://nextjs.org/) with **Turbopack** for ultra-fast dev builds
- [React 19](https://react.dev/) & [React DOM](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/) for type safety

**UI & Styling**
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) — Accessible UI components
- [Radix UI](https://www.radix-ui.com/) — Headless, accessible primitives
- [Lucide React](https://lucide.dev/) for robust iconography
- [Class Variance Authority](https://cva.style/) & `clsx` for utility composition
- [next-themes](https://www.npmjs.com/package/next-themes) for automatic theme switching

---

## Architecture

```
app/
  ├─ components/
  │  ├─ ui/           # Reusable Shadcn UI primitives
  │  ├─ calculator/   # Core calculator logic and Tool Panels
  ├─ globals.css      # Core tailwind setup & variables
  ├─ layout.tsx       # App shell & Providers 
  ├─ page.tsx         # Main entry, Tabs manager for tools
```

---

## Roadmap

- [ ] History log for calculations
- [ ] Offline support via PWA & localStorage caching
- [ ] Financial loan and mortgage calculators
- [ ] Real-time API connections for Live Currency Rates
- [ ] Advanced Graphing capabilities 

---

## Installation

1. Clone the repo
   ```bash
   git clone <repository_url>
   cd OpenCalculator
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start development server
   ```bash
   npm run dev
   ```

4. Visit the app in your browser at:
   ```
   http://localhost:3000
   ```

---

## Usage

- Utilize the calculator via on-screen buttons or hardware keyboard.
- Toggle tabs at the top navigation to switch to Currency, Temperature, and various Unit conversions.
- Select the `From` and `To` units dynamically to see values translate safely.
- Toggle between dark and light themes using the Sun/Moon icons at the top right header.

