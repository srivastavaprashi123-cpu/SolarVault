import random
from flask import Blueprint, request, jsonify
from ..state import sim_state
from .cold_storage import CROP_GUIDELINES

farmer_bp = Blueprint("farmer_portal", __name__)


@farmer_bp.route("/", methods=["GET", "POST"])
def handle_bookings():
    if request.method == "GET":
        return jsonify({"bookings": sim_state["inventory"]})

    data = request.get_json(silent=True) or {}
    farmer = str(data.get("farmer", "")).strip()
    crop = str(data.get("crop", "Tomatoes")).strip()
    quantity_kg = float(data.get("quantity_kg", 0))
    duration_days = int(data.get("duration_days", 7))

    if not farmer or quantity_kg <= 0:
        return jsonify({"error": "Farmer name and positive produce quantity are required."}), 400

    occupied_kg = sum(item["quantity_kg"] for item in sim_state["inventory"])
    available_kg = sim_state["chamber"]["total_capacity_kg"] - occupied_kg
    if quantity_kg > available_kg:
        return jsonify({"error": f"Insufficient storage space. Only {available_kg} kg available."}), 400

    guide = CROP_GUIDELINES.get(crop, {"min_c": 2, "max_c": 8})
    booking = {
        "id": f"SV-2026-{random.randint(2000, 9999)}",
        "farmer": farmer,
        "crop": crop,
        "quantity_kg": quantity_kg,
        "duration_days": duration_days,
        "status": "Confirmed",
        "optimal_temp": f"{guide['min_c']}–{guide['max_c']}°C",
    }
    sim_state["inventory"].insert(0, booking)
    return jsonify({"message": "Storage booking confirmed.", "booking": booking}), 201
