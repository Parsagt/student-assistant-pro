# Student Assistant Pro – Ultimate Edition

A production-grade, mobile-first university student management application built with React, Tailwind CSS, Framer Motion, Recharts, and Capacitor for Android APK export.

## Features

- **Authentication** – Login, Register, Forgot Password with persistent sessions
- **Dashboard** – GPA summary, task progress ring, exam countdowns, weekly charts
- **Courses** – Full CRUD with search, filter, and detail pages
- **Tasks** – Kanban board with drag & drop, priorities, and deadlines
- **Exams** – Countdown timers and calendar integration
- **Notes** – Tag system with instant search
- **GPA Calculator** – Weighted GPA with live charts
- **Calendar** – Monthly and weekly views
- **Analytics** – Performance dashboards
- **Profile** – Editable student info with mock avatar upload
- **Settings** – Dark mode, animations toggle, data export/reset

## Tech Stack

- React 19 + Vite
- React Router DOM
- Context API + Custom Hooks
- Tailwind CSS v4
- Framer Motion
- Recharts
- @hello-pangea/dnd (drag & drop)
- Capacitor.js (Android APK)

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open `http://localhost:5173` in your browser. Use any email with a password of 6+ characters to sign in (mock auth).

## Android APK Build (Capacitor)

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Android Studio](https://developer.android.com/studio) with Android SDK
- Java JDK 17+

### Build Steps

```bash
# 1. Install dependencies
npm install

# 2. Build the web app
npm run build

# 3. Add Android platform (first time only)
npx cap add android

# 4. Sync web assets to native project
npx cap sync

# 5. Open in Android Studio
npx cap open android
```

### Generate APK in Android Studio

1. Wait for Gradle sync to complete
2. Go to **Build → Build Bundle(s) / APK(s) → Build APK(s)**
3. APK can be generated in a compatible Android build environment using Capacitor.

### Shortcut Scripts

```bash
# Build + sync in one command
npm run cap:build

# Open Android Studio
npm run cap:open:android
```

## Project Structure

```
src/
├── components/     # UI and layout components
├── pages/          # Route pages
├── context/        # Auth, Theme, Data, App contexts
├── hooks/          # useAuth, useTheme, useTasks, etc.
├── services/       # storageService (localStorage layer)
├── utils/          # GPA, date, helpers
├── data/           # Mock seed data
├── styles/         # Global CSS + Tailwind
├── App.jsx
├── routes.jsx
└── main.jsx
```

## Architecture

All data operations go through `storageService.js` — no direct `localStorage` calls in components. State is managed via:

- `AuthContext` – User session
- `ThemeContext` – Dark/light mode + animations
- `DataContext` – Courses, tasks, exams, notes, GPA
- `AppContext` – Splash screen, toasts, modals

## License

MIT
