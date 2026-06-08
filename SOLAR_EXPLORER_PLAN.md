# 🌌 Solar System Explorer

A professional, interactive dashboard for exploring our celestial neighborhood. This project serves as a strategic bridge for developers transitioning from **Core React** to **React Three Fiber (R3F)**.

## 🎯 Project Vision
The Solar System Explorer isn't just an info-site; it's a data-driven dashboard. It focuses on the architectural pattern of using **React State** to drive a **Multi-Visual Interface**. The project is split into two distinct phases: 
1. **The 2D Engine**: Mastering API integration, asynchronous state, and complex UI layouts.
2. **The 3D Canvas**: Integrating R3F to replace static visuals with interactive 3D models.

---

## 🚀 Core Features

### 1. Dynamic Planetary Dashboard
- **State-Driven Navigation**: Selecting a planet from a sidebar updates the entire application context.
- **Asynchronous Data Fetching**: Integration with a Planetary API to retrieve real-time astronomical data (mass, gravity, mean temperature, etc.).
- **Lifecycle Management**: Robust handling of 'Loading', 'Error', and 'Success' states during data fetching.

### 2. Comparison Engine (Dual-State)
- A specialized mode allowing users to compare two celestial bodies side-by-side.
- Logic-heavy calculations for percentage differences in gravity, size, and distance from the sun.

### 3. Interactive Sidebar & Search
- A high-performance filtering system to quickly locate planets, moons, or dwarf planets.
- Categorized navigation (Inner Planets vs. Outer Giants).

---

## 🛠️ Technical Stack (The "Bridge" Architecture)
- **Framework**: React (Vite)
- **State Management**: Context API (Global Selection) + local `useState` (UI toggles).
- **Asynchronous Logic**: `useEffect` + `fetch` (with AbortController for cleanups).
- **Styling**: Vanilla CSS (Premium Dark Theme to match the Space aesthetic).
- **Future Integration**: `react-three-fiber` + `drei` + `three.js`.

---

## 📖 Learning Objectives
By building this, you will master:
1. **The API Lifecycle**: How to prevent memory leaks and handle slow network connections.
2. **Prop Drilling vs. Context**: Deciding when to share "Planet Selection" globally vs. locally.
3. **Data Transformation**: Sanitizing raw API data (strings/numbers) into user-friendly dashboard metrics.
4. **Conditional Rendering**: Swapping between 2D images and 3D Canvases based on asset availability.

---

## 📂 Planned Directory Structure
```text
src/
├── components/       # Reusable UI (Card, Sidebar, ComparisonTable)
├── context/          # PlanetContext (The "Source of Truth")
├── hooks/            # useFetch (Custom hook for API calls)
├── services/         # API endpoint definitions
└── assets/           # Textures and fallback planet imagery
```

---

## 🛰️ Phase 1 Goals: The 2D Engine
- [ ] Initialize project with a premium dark-matter theme.
- [ ] Build a custom `useFetch` hook to handle the Solar System API.
- [ ] Implement a global `PlanetContext` to synchronize the sidebar with the main display.
- [ ] Create a "Fact Sheet" component that dynamically renders planetary metrics.

---
*Created as part of the React-to-R3F Mastery Path.*
