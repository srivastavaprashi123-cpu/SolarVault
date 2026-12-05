from flask import Blueprint, jsonify
from ..state import sim_state
from ..services.energy_engine import calculate_energy_balance

dashboard_bp = Blueprint("main_dashboard", __name__)


@dashboard_bp.route("/", methods=["GET"])
def get_dashboard_overview():
    energy = calculate_energy_balance(sim_state["solar"])
    occupied_kg = sum(item["quantity_kg"] for item in sim_state["inventory"])
    total_kg = sim_state["chamber"]["total_capacity_kg"]
    occupancy_pct = round((occupied_kg / total_kg) * 100, 1)

    alerts = []
    if occupancy_pct >= 85:
        alerts.append({"level": "warning", "message": f"Cold storage occupancy at {occupancy_pct}% — approaching capacity limit."})
    if not (sim_state["chamber"]["safe_min_c"] <= sim_state["chamber"]["temperature_c"] <= sim_state["chamber"]["safe_max_c"]):
        alerts.append({"level": "critical", "message": f"Chamber temperature ({sim_state['chamber']['temperature_c']}°C) outside safe range!"})
    if energy["unmet_demand_kw"] > 0:
        alerts.append({"level": "critical", "message": f"Energy deficit of {energy['unmet_demand_kw']} kW! Shedding non-essential loads."})
    if not alerts:
        alerts.append({"level": "info", "message": "All simulated solar, battery, and cold-room subsystems operating within nominal parameters."})

    return jsonify({
        "kpis": {
            "solar_generation_kw": energy["solar_generation_kw"],
            "current_consumption_kw": energy["total_demand_kw"],
            "battery_soc_pct": sim_state["solar"]["battery_soc"],
            "available_surplus_kw": energy["net_surplus_kw"],
            "chamber_temp_c": sim_state["chamber"]["temperature_c"],
            "storage_occupancy_pct": occupancy_pct,
            "system_status": energy["status"],
        },
        "energy_distribution": [
            {"name": "Cold Storage Cooling", "kw": sim_state["solar"]["cooling_demand_kw"]},
            {"name": "Essential Community Loads", "kw": sim_state["solar"]["essential_demand_kw"]},
            {"name": "Battery Charging", "kw": energy["battery_charge_kw"]},
            {"name": "Community Surplus", "kw": energy["community_surplus_kw"]},
        ],
        "alerts": alerts,
    })
