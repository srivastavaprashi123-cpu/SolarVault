from flask import Blueprint, request, jsonify
from ..state import sim_state
from ..services.energy_engine import calculate_energy_balance

energy_bp = Blueprint("smart_energy", __name__)

PRESET_SCENARIOS = {
    "high_sun_low_demand": {"sunlight_intensity": 95, "cooling_demand_kw": 1.8, "essential_demand_kw": 0.4, "battery_soc": 75},
    "low_sun_high_demand": {"sunlight_intensity": 25, "cooling_demand_kw": 3.2, "essential_demand_kw": 0.6, "battery_soc": 55},
    "battery_full": {"sunlight_intensity": 90, "cooling_demand_kw": 2.2, "essential_demand_kw": 0.5, "battery_soc": 100},
    "battery_nearly_empty": {"sunlight_intensity": 15, "cooling_demand_kw": 2.8, "essential_demand_kw": 0.6, "battery_soc": 8},
    "nighttime": {"sunlight_intensity": 0, "cooling_demand_kw": 2.0, "essential_demand_kw": 0.4, "battery_soc": 65},
}

SURPLUS_COMMUNITY_USES = [
    {"use": "Community Solar Water Pumping", "est_kw": 1.2, "description": "Illustrative drip-irrigation header tank refill"},
    {"use": "Micro Grain & Spice Milling", "est_kw": 1.5, "description": "Illustrative post-harvest value-addition unit"},
    {"use": "Village Cold-Center LED Lighting & Charging", "est_kw": 0.4, "description": "Illustrative evening sorting shed lighting"},
]


@energy_bp.route("/", methods=["GET"])
def get_energy_allocation():
    result = calculate_energy_balance(sim_state["solar"])
    return jsonify({
        "current_allocation": result,
        "available_scenarios": list(PRESET_SCENARIOS.keys()),
        "illustrative_surplus_uses": SURPLUS_COMMUNITY_USES,
    })


@energy_bp.route("/scenario/<scenario_name>", methods=["POST"])
def apply_scenario(scenario_name):
    preset = PRESET_SCENARIOS.get(scenario_name)
    if not preset:
        return jsonify({"error": "Unknown scenario"}), 404
    sim_state["solar"].update(preset)
    result = calculate_energy_balance(sim_state["solar"])
    return jsonify({"scenario": scenario_name, "allocation": result})
