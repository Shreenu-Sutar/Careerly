# Job Portal – Frontend Redesign (React + Tailwind CSS + shadcn/ui + Framer Motion)

## Overview

This repository contains the **backend (Node.js/Express)** and **frontend (React)** code for a MERN-based **Job Portal Application**. The redesign focuses on delivering a **vibrant, Gen Z–centered UI** with bold palettes, playful typography, and smooth animations, while **keeping backend APIs, routes, and authentication logic untouched**.

---

## Backend Structure (Attached Folder – `Server/`)

* **Controllers** (`/controllers`) → Handle CRUD logic for jobs, applications, users, companies.
* **Middlewares** (`/middlewares`) → Authentication (`authUser.js`) and file upload handling (`multer.js`).
* **Models** (`/models`) → MongoDB schema definitions for jobs, users, companies, and applications.
* **Routes** (`/routes`) → API endpoints consumed by the frontend.
* **Entry Point** (`index.js`) → Express server initialization, middleware setup, MongoDB connection.

> **Note**: This redesign does not alter backend functionality, models, or routes.

---

## Frontend Redesign Goals

* **Target Audience:** Gen Z job seekers (vibrant, engaging, modern aesthetic).
* **Framework & Libraries:**

  * **React.js** (with hooks & context)
  * **Tailwind CSS** (utility-first styling)
  * **shadcn/ui** (prebuilt accessible components)
  * **Framer Motion** (smooth animations & transitions)

### ✨ New Design Features

1. **Themes & Colors:**

   * Neon gradients & pastel palettes.
   * Dual theme (Light 🌞 / Dark 🌙) with toggle.
   * Persistent theme storage (`localStorage`).

2. **Typography:**

   * Playful, bold fonts (e.g., Poppins, Clash Display, or Inter).
   * Clear hierarchy (headline > subhead > body).

3. **Animations & Interactions:**

   * Framer Motion for smooth page transitions.
   * Micro-animations for buttons, hover effects, and modals.
   * Animated navigation bar with highlight indicators.

4. **UI/UX Enhancements:**

   * Modern job cards with hover states.
   * Animated modal popups for job apply/view.
   * Responsive mobile-first design.
   * Accessible color contrast & reduced-motion support.

---

## Frontend Code Organization

```
frontend/
│── src/
│   ├── components/         # Reusable UI components (Buttons, Modals, Navbar, JobCards)
│   ├── context/            # Theme provider & context
│   ├── pages/              # Main views (Home, Jobs, Applications, Profile, Auth)
│   ├── hooks/              # Custom hooks (e.g., useTheme, useAuth)
│   ├── utils/              # Helper functions (API calls, formatters)
│   ├── App.js              # Main routing setup
│   └── index.js            # Entry point
```

### Key Modules

* **Theme Context:** Handles light/dark mode switching with persistence.
* **Axios Setup:** API calls to backend remain unchanged.
* **Protected Routes:** JWT authentication logic preserved.
* **Motion Wrappers:** Animate pages & transitions globally.

---

## Running the Project

### Backend (Server)

```bash
cd Server
npm install
npm run dev
```

### Frontend (Client)

```bash
cd Client
npm install
npm start
```

---

## Accessibility & Responsiveness

* High contrast themes for readability.
* Font size scaling for accessibility.
* Responsive layouts (desktop, tablet, mobile).
* Respects user `prefers-reduced-motion`.

---

## Deployment

* **Frontend:** Vercel / Netlify
* **Backend:** Vercel / Railway / Render
* **Database:** MongoDB Atlas

---

## Visual Direction (Optional)

👉 Suggested Moodboard / Mockups:

* Neon gradients (purple, cyan, pink).
* Glassmorphism overlays.
* Minimal but bold cards.

---

## Contribution

1. Fork the repo.
2. Create a new feature branch (`feature/redesign-ui`).
3. Commit changes and push.
4. Create a pull request.

---

## License

This project is licensed under the **MIT License**.
