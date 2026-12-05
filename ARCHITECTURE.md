# SolarVault System Architecture & AI/ML Stack

## 1. Software & Programming Languages
- **JavaScript (ES6+):** Core frontend UI logic, real-time reactive state updates, and client-side fallback simulation.
- **Python 3.10+:** Backend REST API, energy allocation rule engine, and AI/ML prediction service layer.
- **HTML5 & CSS3 (Tailwind CSS):** Responsive layout and green/dark agricultural dashboard theme.

## 2. Platforms & Frameworks
- **Frontend:** React 18, Vite, Tailwind CSS, Recharts (data visualization), Lucide React (iconography).
- **Backend:** Flask, Flask-CORS, modular Blueprints per feature module.

## 3. AI / ML & Virtual IoT Components
- **Virtual IoT Simulation Layer (`energy_engine.py` & `SolarVaultContext.jsx`):**
  - Simulates 5 kW PV array (`Generation = Capacity * Sunlight%`), 20 kWh LiFePO4 battery bank (92% round-trip efficiency, 0–100% bounds), and DHT22/DS18B20 cold-room sensors.
- **AI Prediction Centre (`ai_predictor.py`):**
  - Currently runs a **simulated AI-style forecasting engine** combining diurnal solar irradiance curves, thermal cooling load heuristics, and seasonal harvest multipliers, complete with confidence intervals.
  - **ML-Ready Integration:** Structured with clean `predict_energy_24h()` and `predict_storage_demand()` interfaces so `scikit-learn` (Random Forest / Gradient Boosting) or `PyTorch` / `Prophet` `.pkl` models can be dropped in without changing frontend API contracts.
