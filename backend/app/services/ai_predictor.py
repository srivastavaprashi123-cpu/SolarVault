import math


def predict_energy_24h(solar_cfg: dict, occupancy_pct: float) -> dict:
    """
    Simulated AI-style 24-hour energy demand and solar forecast.
    Structured so a trained scikit-learn / PyTorch regression model can replace the heuristic loop.
    """
    cap = float(solar_cfg["panel_capacity_kw"])
    base_cooling = float(solar_cfg["cooling_demand_kw"])
    essential = float(solar_cfg["essential_demand_kw"])

    hourly = []
    shortage_hours = []
    charge_windows = []

    for hour in range(24):
        # Diurnal solar curve peaking around 12:00-13:00
        if 6 <= hour <= 18:
            solar_factor = math.sin(((hour - 6) / 12.0) * math.pi)
            est_solar = round(cap * 0.92 * (solar_factor ** 1.15), 2)
        else:
            est_solar = 0.0

        # Afternoon ambient heat + occupancy thermal load
        ambient_boost = 0.45 * math.sin(((hour - 8) / 14.0) * math.pi) if 8 <= hour <= 20 else -0.2
        occupancy_factor = 0.85 + (occupancy_pct / 100.0) * 0.3
        est_demand = round(max(1.2, (base_cooling + ambient_boost) * occupancy_factor + essential), 2)

        if est_solar > est_demand + 0.8:
            charge_windows.append(f"{hour:02d}:00")
        elif est_solar == 0 and hour in (20, 21, 22, 23, 0, 1, 2, 3, 4, 5):
            shortage_hours.append(f"{hour:02d}:00")

        hourly.append({
            "hour": f"{hour:02d}:00",
            "predicted_solar_kw": est_solar,
            "predicted_demand_kw": est_demand,
            "confidence_low_kw": round(est_demand * 0.9, 2),
            "confidence_high_kw": round(est_demand * 1.12, 2),
        })

    return {
        "model_type": "Simulated AI-Style Heuristic Forecaster (ML-Ready Interface)",
        "confidence_label": "Simulated Estimate (±10% synthetic band)",
        "hourly_forecast": hourly,
        "recommended_charging_window": f"{charge_windows[0]} – {charge_windows[-1]}" if charge_windows else "Insufficient surplus window",
        "night_battery_reliance_hours": len(shortage_hours),
        "recommendations": [
            f"Pre-cool chamber by 0.8°C between {charge_windows[0] if charge_windows else '10:00'} and 14:00 using peak solar surplus.",
            "Ensure battery bank reaches >= 85% SoC before 17:30 to sustain overnight compressor cycles without grid backup.",
        ],
    }


def predict_storage_demand(occupied_kg: float, total_kg: float) -> dict:
    """
    Simulated 14-day harvest storage demand projection based on seasonal crop arrival trends.
    """
    forecast_days = []
    projected = occupied_kg
    overflow_day = None

    for day in range(1, 15):
        # Simulated seasonal harvest inflow (e.g., tomato/mango arrival surge)
        net_inflow = 140 if day % 3 != 0 else -60
        projected = max(500, projected + net_inflow)
        if projected >= total_kg * 0.92 and overflow_day is None:
            overflow_day = f"Day +{day}"
        forecast_days.append({
            "day": f"Day +{day}",
            "projected_kg": round(projected),
            "capacity_kg": total_kg,
            "occupancy_pct": round((projected / total_kg) * 100, 1),
        })

    return {
        "model_type": "Simulated Seasonal Harvest Forecaster (Non-Production Sample Data)",
        "forecast_14d": forecast_days,
        "capacity_warning_day": overflow_day or "No overflow within 14 days",
        "recommendations": [
            f"Storage projected to exceed 92% threshold around {overflow_day}." if overflow_day else "Storage headroom remains healthy for the next 14 days.",
            "Notify farmers with 21+ day potato/onion lots to schedule staggered market dispatch.",
        ],
    }
