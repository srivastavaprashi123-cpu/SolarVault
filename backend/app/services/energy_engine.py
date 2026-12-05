def calculate_energy_balance(solar_cfg: dict) -> dict:
    """
    Deterministic energy balance and priority dispatch engine (1-hour simulation interval).
    Priority:
      1. Cold storage cooling + Essential community loads
      2. Battery charging (if surplus > 0 and battery < 100%)
      3. Secondary community loads (if surplus remains and battery == 100%)
      4. Battery discharge (if solar < demand)
      5. Load shedding alert (if solar + battery < demand)
    """
    cap = float(solar_cfg["panel_capacity_kw"])
    sun = float(solar_cfg["sunlight_intensity"])
    soc = float(solar_cfg["battery_soc"])
    bat_kwh = float(solar_cfg["battery_capacity_kwh"])
    eff = float(solar_cfg["efficiency"])
    cooling_kw = float(solar_cfg["cooling_demand_kw"])
    essential_kw = float(solar_cfg["essential_demand_kw"])

    solar_gen_kw = round(cap * (sun / 100.0), 2)
    total_demand_kw = round(cooling_kw + essential_kw, 2)
    net_kw = round(solar_gen_kw - total_demand_kw, 2)

    battery_charge_kw = 0.0
    battery_discharge_kw = 0.0
    community_surplus_kw = 0.0
    unmet_demand_kw = 0.0
    next_soc = soc
    status = "Optimal — Solar Surplus"
    decisions = []

    if net_kw >= 0:
        decisions.append(f"Solar ({solar_gen_kw} kW) fully powers Cold Storage ({cooling_kw} kW) and Essential Loads ({essential_kw} kW).")
        remaining_kw = net_kw
        headroom_kwh = ((100.0 - soc) / 100.0) * bat_kwh

        if remaining_kw > 0 and headroom_kwh > 0.01:
            max_charge_kw = min(remaining_kw, headroom_kwh / eff, 5.0)
            battery_charge_kw = round(max_charge_kw, 2)
            added_kwh = battery_charge_kw * eff
            next_soc = min(100.0, round(soc + (added_kwh / bat_kwh) * 100.0, 1))
            remaining_kw = round(remaining_kw - battery_charge_kw, 2)
            decisions.append(f"Directing {battery_charge_kw} kW to charge battery bank (SoC: {soc}% -> {next_soc}%).")

        if remaining_kw > 0:
            community_surplus_kw = remaining_kw
            status = "Surplus Available for Community Uses"
            decisions.append(f"Battery full or charge limit reached. {community_surplus_kw} kW available for community water pumping, lighting, or grain milling.")
    else:
        deficit_kw = abs(net_kw)
        available_kwh = (soc / 100.0) * bat_kwh * eff
        if available_kwh >= deficit_kw:
            battery_discharge_kw = round(deficit_kw, 2)
            used_kwh = battery_discharge_kw / eff
            next_soc = max(0.0, round(soc - (used_kwh / bat_kwh) * 100.0, 1))
            status = "Battery Supporting Loads"
            decisions.append(f"Solar deficit of {deficit_kw} kW covered by battery discharge ({battery_discharge_kw} kW). New SoC: {next_soc}%.")
        else:
            battery_discharge_kw = round(available_kwh, 2)
            next_soc = 0.0
            unmet_demand_kw = round(deficit_kw - battery_discharge_kw, 2)
            status = "CRITICAL DEFICIT — Shed Non-Essential Loads"
            decisions.append(f"Insufficient solar and battery reserve. Unmet load: {unmet_demand_kw} kW. Shedding non-essential community loads to protect cold storage.")

    return {
        "solar_generation_kw": solar_gen_kw,
        "total_demand_kw": total_demand_kw,
        "net_surplus_kw": net_kw,
        "battery_charge_kw": battery_charge_kw,
        "battery_discharge_kw": battery_discharge_kw,
        "community_surplus_kw": community_surplus_kw,
        "unmet_demand_kw": unmet_demand_kw,
        "projected_next_hour_soc": next_soc,
        "status": status,
        "decisions": decisions,
        "assumptions": {
            "interval_hours": 1.0,
            "battery_capacity_kwh": bat_kwh,
            "round_trip_efficiency": eff,
        },
    }
