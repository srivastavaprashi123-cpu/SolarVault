from flask import Blueprint, jsonify
from ..state import sim_state
from ..services.ai_predictor import predict_energy_24h, predict_storage_demand

prediction_bp = Blueprint("ai_prediction", __name__)


@prediction_bp.route("/", methods=["GET"])
def get_predictions():
    occupied_kg = sum(item["quantity_kg"] for item in sim_state["inventory"])
    total_kg = sim_state["chamber"]["total_capacity_kg"]
    occupancy_pct = round((occupied_kg / total_kg) * 100, 1)

    energy_forecast = predict_energy_24h(sim_state["solar"], occupancy_pct)
    storage_forecast = predict_storage_demand(occupied_kg, total_kg)

    return jsonify({
        "energy_prediction": energy_forecast,
        "storage_prediction": storage_forecast,
    })
