# 🚀 TaskFlow: SaaS Angular Dashboard

A modern, production-ready, and scalable **Angular** Task Manager Dashboard. Rebuilt to act as a **SaaS MVP** demonstrating enterprise-grade Angular patterns, Material Design, reactive state, and beautiful data visualization.

---

## ✨ Enterprise Features Implemented

### 📊 SaaS Dashboard (`/dashboard`)
- **Material Cards:** Modern gradient statistics cards with sleek hover animations
- **Data Visualization:** Integrated `Chart.js` (via `ng2-charts`) to show a doughnut chart of task completion statuses
- **Progress Tracking:** Live Angular Material Progress Bar for project completion percentage
- **Recent Activity:** A fast-rendering recent tasks list showing latest interactions
- **Material Sidenav Shell:** A permanent left sidebar and top navbar layout.

### 📋 Advanced Task Manager (`/tasks`)
- **Data Table:** Replaced standard lists with an **Angular Material Data Table (`mat-table`)**
- **Rich Columns:** Task ID, Title, Status (Chips), Priority (Icons), Due Date, and Actions
- **Smart Filtering:** Angular Material Button Toggles mapped to reactive stream filters
- **Action Suite:** Delete and Toggle Complete behaviors embedded into table rows
- **Material Form:** Floating-label `MatInput` for creating new tasks

### 🧱 Professional Architecture
- **Lazy Animations & Modules:** Configured `@angular/platform-browser/animations/async`
- **Shared Module Pattern:** Grouped all 18+ Material components into a single `shared/material.module.ts` for clean imports.
- **Smart / Dumb Components:** Feature components (`task-list`, `dashboard`) manage state via the `task.service`, while using Material primitives for display.
- **Upgraded API Model:** Enhanced JSONPlaceholder API payloads with dynamic "Priority" and "Due Date" fields for UI realism.
- **Control Flow:** Exclusively utilizes Angular 17+ `@if` / `@for` templates.

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **Angular 21** | Frontend Architecture & Standalone APIs |
| **Angular Material** | UI Library, Tables, Dialogs, Cards |
| **Chart.js & ng2-charts**| Dashboard Data Visualization |
| **TypeScript** | Strict typing for Models & Services |
| **RxJS** | Reactive state (`BehaviorSubject`) |
| **SCSS** | Global styles & overrides |

---

## 📁 Scalable Folder Structure

```
src/app/
├── core/                  # Interceptors, Singletons, Guards (Prepared)
├── shared/                
│   └── material.module.ts # Centralized Material UI Exports
├── models/
│   └── task.model.ts      # Enriched Task Interface
├── services/
│   └── task.service.ts    # API Hydration + Reactive State Engine
├── components/
│   ├── sidebar/           # Layout: Left navigation
│   ├── navbar/            # Layout: Top toolbar with user profile
│   ├── dashboard/         # Logic: Charts, Cards, Progress Box
│   ├── task-list/         # Logic: Material Data Table, Filters
│   └── add-task/          # UI: Material Form Field for creation
├── app.ts                 # Shell: MatSidenavContainer Wrapper
├── app.routes.ts          # Routing Logic
└── app.config.ts          # Providers (Router, Animations, HttpClient)
```

---

## ⚙️ How to Run

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- npm v9+

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/task-manager-dashboard.git
cd task-manager-dashboard

# 2. Install dependencies (Including Material & Chart.js)
npm install

# 3. Start the development server
ng serve
```

Then open [http://localhost:4200](http://localhost:4200) in your browser.

---

## 🌐 Mock API Engine

This project uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) to fetch real HTTP data, but uses RxJS `map` to intelligently inject realistic SaaS metadata (Random valid Due Dates, and High/Medium/Low Priority tags) seamlessly before it hits the UI.

---

## 📸 Screenshots

> _Placeholders for your GitHub showcase_

| Dashboard Overview | Material Task Table |
|---|---|
| _(screenshot)_ | _(screenshot)_ |

---

## 🧑‍💻 Author

Built, refactored, and upgraded to showcase senior-level Angular architectural skills for enterprise roles.

---

## 📄 License

MIT
