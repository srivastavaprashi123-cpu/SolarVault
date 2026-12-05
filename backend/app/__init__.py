from flask import Flask
from flask_cors import CORS

from .routes.main_dashboard import dashboard_bp
from .routes.solar_simulator import simulator_bp
from .routes.cold_storage import storage_bp
from .routes.farmer_portal import farmer_bp
from .routes.ai_prediction import prediction_bp
from .routes.smart_energy import energy_bp


def create_app():
    app = Flask(__name__)
    CORS(app)

    # Register the 6 segregated feature modules
    app.register_blueprint(dashboard_bp, url_prefix="/api/dashboard")
    app.register_blueprint(simulator_bp, url_prefix="/api/simulator")
    app.register_blueprint(storage_bp, url_prefix="/api/storage")
    app.register_blueprint(farmer_bp, url_prefix="/api/bookings")
    app.register_blueprint(prediction_bp, url_prefix="/api/predictions")
    app.register_blueprint(energy_bp, url_prefix="/api/energy-management")

    @app.route("/api/health")
    def health():
        return {"status": "ok", "mode": "software-only-simulation"}

    return app
