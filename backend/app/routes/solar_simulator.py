from flask import Blueprint, request, jsonify
from ..state import sim_state, reset_state
from ..services.energy_engine import calculate_energy_balance

simulator_bp = Blueprint("solar_simulator", __name__)


@simulator_bp.route("/", methods=["GET", "POST"])
def simulate_energy():
    if request.method == "POST":
        payload = request.get_json(silent=True) or {}
        for key in ["sunlight_intensity", "panel_capacity_kw", "battery_soc", "cooling_demand_kw", "essential_demand_kw"]:
            if key in payload:
                sim_state["solar"][key] = float(payload[key])
        # Clamp battery SoC safely between 0 and 100
        sim_state["solar"]["battery_soc"] = max(0.0, min(100.0, sim_state["solar"]["battery_soc"]))

    result = calculate_energy_balance(sim_state["solar"])
    return jsonify({
        "inputs": sim_state["solar"],
        "simulation": result,
    })


@simulator_bp.route("/reset", methods=["POST"])
def reset_simulation():
    state = reset_state()
    return jsonify({"message": "Simulation restored to default values.", "state": state})
