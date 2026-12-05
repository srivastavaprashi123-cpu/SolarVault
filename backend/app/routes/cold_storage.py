from flask import Blueprint, request, jsonify
from ..state import sim_state

storage_bp = Blueprint("cold_storage", __name__)

CROP_GUIDELINES = {
    "Tomatoes": {"min_c": 7, "max_c": 10, "humidity": "85–90%"},
    "Potatoes": {"min_c": 4, "max_c": 7, "humidity": "90–95%"},
    "Onions": {"min_c": 1, "max_c": 4, "humidity": "65–70%"},
    "Mangoes": {"min_c": 10, "max_c": 13, "humidity": "85–90%"},
    "Other Vegetables": {"min_c": 2, "max_c": 6, "humidity": "90–95%"},
}


@storage_bp.route("/", methods=["GET"])
def get_storage():
    occupied_kg = sum(item["quantity_kg"] for item in sim_state["inventory"])
    total_kg = sim_state["chamber"]["total_capacity_kg"]
    return jsonify({
        "chamber": sim_state["chamber"],
        "total_capacity_kg": total_kg,
        "occupied_capacity_kg": occupied_kg,
        "available_capacity_kg": total_kg - occupied_kg,
        "occupancy_pct": round((occupied_kg / total_kg) * 100, 1),
        "crop_guidelines": CROP_GUIDELINES,
        "inventory": sim_state["inventory"],
    })


@storage_bp.route("/sensors", methods=["POST"])
def update_chamber_sensors():
    payload = request.get_json(silent=True) or {}
    if "temperature_c" in payload:
        sim_state["chamber"]["temperature_c"] = float(payload["temperature_c"])
    if "humidity_pct" in payload:
        sim_state["chamber"]["humidity_pct"] = float(payload["humidity_pct"])
    return jsonify({"chamber": sim_state["chamber"]})
