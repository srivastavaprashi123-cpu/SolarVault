# SolarVault — AI-Enabled Solar-Powered Community Cold Storage & Smart Energy Management System
**Tagline:** *Powering Farms, Preserving Harvests.*

> **Important Prototype Note:** This is a **software-only prototype**. All solar panel generation, battery state-of-charge, IoT chamber sensors, cooling loads, and AI demand forecasts are simulated in software for demonstration purposes.

---

## Segregated Full-Stack Architecture

The project is cleanly segregated into a **React + Vite Frontend** (6 modular pages + shared Context state) and a **Python + Flask Backend** (modular route blueprints + simulation/AI prediction services ready for ML model integration).

```text
SolarVault-Project/
├── README.md
├── ARCHITECTURE.md
├── frontend/                              # React + Vite + Tailwind CSS + Recharts
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx                        # Main router & shared state provider wrapper
│       ├── context/
│       │   └── SolarVaultContext.jsx      # Global state (solar, battery, storage, bookings)
│       ├── components/
│       │   ├── Sidebar.jsx                # Dark green/charcoal navigation sidebar
│       │   └── Header.jsx                 # Top status bar & Reset Simulation control
│       └── pages/                         # 6 Segregated Feature Modules
│           ├── MainDashboard.jsx          # 1. Main Overview, KPIs, Charts & Alerts
│           ├── SolarSimulator.jsx         # 2. Interactive Solar/Battery Simulator & Flow Diagram
│           ├── ColdStorageManager.jsx     # 3. Virtual Chamber & Produce Inventory Manager
│           ├── FarmerPortal.jsx           # 4. Self-Service Farmer Booking & Receipt Portal
│           ├── AIPredictionCentre.jsx     # 5. Simulated 24h Energy & 14d Storage Forecasting
│           └── SmartEnergyManager.jsx     # 6. Rule-Based Load Allocation & Scenario Tester
│
└── backend/                               # Python + Flask REST API & AI Simulation Engine
    ├── requirements.txt
    ├── run.py                             # Flask application entry point
    └── app/
        ├── __init__.py                    # App factory & CORS setup
        ├── state.py                       # Shared in-memory simulation store
        ├── services/
        │   ├── energy_engine.py           # Physics/rule-based solar & battery calculations
        │   └── ai_predictor.py            # Simulated AI forecaster (ML-ready interface)
        └── routes/                        # 6 Segregated Backend Blueprints
            ├── main_dashboard.py          # 1. /api/dashboard
            ├── solar_simulator.py         # 2. /api/simulator
            ├── cold_storage.py            # 3. /api/storage
            ├── farmer_portal.py           # 4. /api/bookings
            ├── ai_prediction.py           # 5. /api/predictions
            └── smart_energy.py            # 6. /api/energy-management
```

---

## Quick Start Guide

### 1. Run the Python / Flask Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python run.py
# Runs on http://localhost:5000
```

### 2. Run the React + Vite Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```
Group project