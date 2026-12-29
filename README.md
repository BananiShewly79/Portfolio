# Banani Shewly — Developer & Machine Learning Portfolio

Personal portfolio website for **Banani Shewly** — **Python & Machine Learning Developer, Data Analyst, and Team Leader** based in Baruipur, West Bengal, India. Built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, and custom responsive CSS.

---

## Overview

This portfolio presents Banani Shewly's professional profile, technical skills, work experience, academic credentials, and software/analytics projects in a dark **Midnight Obsidian & Royal Violet** theme (`#11071F` / `#1A0B2E` / `#7127BA` / `#A362FF`) with scroll-driven animations, interactive hover effects, and responsive navigation.

### Portfolio Sections

1. **Navigation Bar, Scroll Progress & Mobile Drawer**
   - Fixed glassmorphic header with monogram badge, active section scrollspy (`About`, `Skills`, `Experience`, `Education`, `Projects`, `Contact`), and a real-time top scroll progress bar.
   - Accessible mobile hamburger menu (`aria-label`, `aria-expanded`) with backdrop overlay.
2. **Hero Section**
   - Professional circular portrait (`/profile.jpg`) framed with animated gradient rings and floating domain badges.
   - Role summary (`Python & Machine Learning Developer · Team Leader`), availability indicator, CTA buttons (`Get In Touch`, `View Experience`), and key metrics (`4+` Years Exp., `3` Companies, `8+` Tech Skills, `9.20` B.Tech CGPA).
3. **About Me**
   - Personal career statement, location (`Baruipur, West Bengal, India`), contact details, and spoken languages (`English`, `Bengali`, `Hindi`).
   - Four highlight cards covering current leadership at **Assurex e-Consultants**, Python & ML engineering, data/BI analytics, and academic honors.
4. **Technical Skills**
   - Six animated skill cards with scroll-triggered progress bars (`IntersectionObserver`):
     - **Python Programming** (`Data Analysis`, `Predictive Modeling`, `Pandas`, `Automation`)
     - **Machine Learning** (`Classification`, `Regression`, `Feature Engineering`, `Model Evaluation`)
     - **PHP & Java** (`PHP`, `Server-Side Dev`, `Java`, `Web Applications`)
     - **Web Development** (`HTML`, `CSS`, `JavaScript`, `Interface Prototyping`)
     - **Databases & SQL** (`SQL`, `MySQL`, `SQLite`, `Star Schema`)
     - **Data Analysis & BI** (`R (RStudio)`, `Power BI`, `Tableau`, `SPSS`)
   - Additional competency pills (`Microsoft Excel`, `R (RStudio)`, `Power BI`, `Tableau`, `SPSS`, `Streamlit`, `Scikit-Learn`, `Technical Report Review`, `Quality Assurance`).
5. **Professional Experience**
   - Interactive vertical timeline detailing roles and responsibilities:
     - **Team Leader — Assurex e-Consultants** (`4 September 2023 – Present`)
     - **Team Leader — Royal Content Research and Services** (`11 Months`)
     - **Trainee Developer — Comval IT Solutions** (`7 Months`)
6. **Education**
   - **Bachelor of Technology in Computer Science and Engineering** — Greater Kolkata College of Engineering and Management (`MAKAUT`, `2019 – 2022`, `CGPA: 9.20`)
   - **Diploma in Computer Science and Technology** — South Calcutta Polytechnic (`WBSCTE`, `2016 – 2019`, `78.46%`)
7. **Featured Projects**
   - **Intelligent Business Performance & Profitability Analytics Platform** — Asymmetric featured showcase pairing a frosted-glass overview and `Platform Telemetry` KPI panel (`51,290` Global Superstore transactions, `$12.64M` revenue, `SARIMA` `9.51% MAPE`, `Random Forest` `0.979 ROC-AUC`, `SQLite` Star Schema warehouse) with a Python ETL pipeline, 8-tier RFM segmentation, a 3-page `Power BI` dashboard, and a 6-page `Streamlit` web app ([View Repository](https://github.com/BananiShewly79/Intelligent-Business-Performance-Analytics)).
   - **Library Management System** — B.Tech `PHP` & `MySQL` web application (`15 Days`) for managing library records.
   - **Car Rental System** — Diploma software project (`10 Days`) developed at South Calcutta Polytechnic.
8. **Contact**
   - Direct email (`mailto:`) and telephone (`tel:`) cards alongside a contact form wired to `mailto:bananishewly@gmail.com`.

---

## Tech Stack

- **Framework:** Next.js `^14.2.35` (App Router)
- **UI Library:** React `^18.3.1`, React DOM `^18.3.1`
- **Language:** TypeScript `^5`
- **Styling & Motion:** Custom CSS3 (`src/app/globals.css`) with CSS variables (`#11071F`–`#A362FF`), directional scroll reveals (`IntersectionObserver`), dynamic timeline fill, specular card hover sweeps, `Plus Jakarta Sans` & `Poppins` fonts (`next/font/google`), and responsive breakpoints (`960px`, `640px`)
- **Linting:** ESLint `^9` (`eslint-config-next`)

---

## Project Structure

```text
Portfolio/
├── public/
│   ├── profile.jpg          # Hero section portrait image
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── src/
│   └── app/
│       ├── favicon.ico      # Application favicon
│       ├── globals.css      # Theme tokens, animations, and responsive styles
│       ├── layout.tsx       # Root layout, SEO metadata, and OpenGraph config
│       └── page.tsx         # Portfolio sections, data, and scroll-reveal hooks
├── eslint.config.mjs        # ESLint configuration
├── next.config.js           # Next.js configuration
├── package.json             # Dependencies and npm scripts
├── tsconfig.json            # TypeScript compiler configuration
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js `18+` (recommended `20+`)
- npm

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/BananiShewly79/Portfolio.git
cd Portfolio

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the compiled production server |
| `npm run lint` | Runs ESLint checks across the codebase |

---

## Contact

- **Name:** Banani Shewly
- **Email:** [bananishewly@gmail.com](mailto:bananishewly@gmail.com)
- **Location:** Baruipur, West Bengal, India
- **Featured Project:** [Intelligent Business Performance Analytics](https://github.com/BananiShewly79/Intelligent-Business-Performance-Analytics)
