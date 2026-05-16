# Hintro AI - Frontend Assignment Dashboard

A high-fidelity, highly responsive, pixel-perfect Mock Dashboard for **Hintro**. This system handles real-time transitions between multiple user states (`u1` for empty view, `u2` for active dynamic randomized data views) utilizing clean state management and persistent LocalStorage setups.

## 🔗 Live Deliverables
* **Deployment URL:**  https://hintro-dashboard-assignment.netlify.app/ 


---

## 🚀 Tech Stack

* **Core Framework:** React 18+ (Vite Bundler for ultra-fast reloading)
* **Styling Engine:** Tailwind CSS (Atomic CSS framework implementing atomic utility primitives)
* **Icon Library:** Lucide React (Streamlined SVG vectors aligning with Figma specifications)
* **HTTP Client:** Axios (For optimized request-response lifecycles)

---

## 🛠️ Project Architecture

To guarantee high scalability and modularity, components are broken down individually keeping the core page view clean and decoupled:

```text
src/
├── api.js                # Core Axios setup, Base URL initialization, time calculations
├── App.jsx               # Universal state connector, Global Modal provider
├── index.css             # Tailwind layout specifications
├── main.jsx              # Application root entry point
└── components/
    ├── Navbar.jsx        # Top contextual header (with User Selector & Logout drop-down)
    ├── Sidebar.jsx       # Vertical navigation & LocalStorage Feedback Engine
    ├── MainLayout.jsx    # Fluid CSS Grid/Flex layout mapping mobile drawers
    ├── StatCard.jsx      # Generic presentation cards for dynamic analytical stats
    ├── RecentCalls.jsx   # Contextual dynamic timeline feed for active calls
    ├── EmptyState.jsx    # Calendar connection fallback layout for fresh entities
    └── LogoutModal.jsx   # Dedicated Figma confirmation portal for session termination

## 🛠️ Local Installation

1. Repository Acuisition
 git clone [https://github.com/Asha-08/hintro-assignment.git ]
 
 cd [hintro-assignment ]

2. installtion
npm install

3.Initialize Verification Server

npm run dev

 Browser should automatically target or provide a port loop at: http://localhost:5173/

 4. Build Compilation

npm run build
