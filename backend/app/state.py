import copy

DEFAULT_STATE = {
    "solar": {
        "panel_capacity_kw": 5.0,
        "sunlight_intensity": 80,      # % -> 4.0 kW initial generation
        "battery_soc": 68.0,           # % of 20 kWh bank
        "battery_capacity_kwh": 20.0,
        "efficiency": 0.92,
        "cooling_demand_kw": 2.5,
        "essential_demand_kw": 0.5,
    },
    "chamber": {
        "total_capacity_kg": 5000,
        "temperature_c": 4.2,
        "humidity_pct": 86,
        "safe_min_c": 2.0,
        "safe_max_c": 8.0,
        "cooling_active": True,
    },
    "inventory": [
        {"id": "SV-2026-1041", "farmer": "Rameshwar Patel", "crop": "Tomatoes", "quantity_kg": 1150, "duration_days": 10, "status": "Active", "optimal_temp": "7–10°C"},
        {"id": "SV-2026-1042", "farmer": "Sunita Devi", "crop": "Potatoes", "quantity_kg": 1400, "duration_days": 30, "status": "Active", "optimal_temp": "4–7°C"},
        {"id": "SV-2026-1043", "farmer": "Mahesh Mohanty", "crop": "Onions", "quantity_kg": 650, "duration_days": 21, "status": "Active", "optimal_temp": "1–4°C"},
        {"id": "SV-2026-1044", "farmer": "Lakshmi Narayanan", "crop": "Mangoes", "quantity_kg": 400, "duration_days": 14, "status": "Active", "optimal_temp": "10–13°C"},
    ],
}

sim_state = copy.deepcopy(DEFAULT_STATE)


def reset_state():
    global sim_state
    sim_state = copy.deepcopy(DEFAULT_STATE)
    return sim_state
