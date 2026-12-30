# FITLOG — Workout Library

A dark, no-nonsense gym companion built with Next.js. Browse a curated library of strength lifts, inspect form instructions and key specs, lock exercises into today's plan (up to 5 lifts), and track total workout minutes and calories in real time.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![DaisyUI](https://img.shields.io/badge/DaisyUI-5-5a0ef8)

---

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| **Next.js 16 (App Router)** | Routing, layouts, image optimization, and production builds |
| **React 19** | Interactive UI, client state, and Context API |
| **Tailwind CSS v4** | Utility-first responsive styling |
| **DaisyUI 5** | UI components (navbar, badges, buttons, spinners, toasts) |
| **Google Fonts (`Oswald` & `Geist`)** | Bold condensed display headings and clean body typography |
| **FitLog REST API** | Live workout library and individual lift data |

---

## ✨ Key Features

1. **Workout Library Grid (`/`):** Fetches 12 exercises from the FitLog API with a loading skeleton/spinner state and displays them in a responsive 3×4 grid with muscle-group tags, equipment, duration, calories, and rating.
2. **Detailed Lift Breakdown (`/workouts/[id]`):** Two-column workout detail page featuring a full-height illustration, key specs (`Equipment`, `Difficulty`, `Sets`, `Reps`, `Duration`, `Calories`, `Rating`), and step-by-step instructions.
3. **Today's Plan & Saved Lists (`/my-plan`):** Add workouts to **Today's Plan** (capped at 5 lifts) or **Saved** for later, with `localStorage` persistence across page reloads and live **Plan** / **Saved** counters in the navbar.
4. **Live Metrics, Sorting & Completion Tracking:** Automatically calculates total exercises, minutes, and calories; supports sorting by **Duration**, **Calories**, or **Rating**; and lets you mark lifts as done or remove them with instant toast feedback.
5. **Responsive Dark UI & Custom 404:** Adapts cleanly across mobile, tablet, and desktop screens, includes smooth anchor scrolling from the hero CTA to `#library`, and handles invalid routes with a custom 404 page.

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Lint and build for production
npm run lint && npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.
