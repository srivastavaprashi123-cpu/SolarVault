import React from 'react';
import { useSolarVault } from '../context/SolarVaultContext';

export default function SolarSimulator() {
  const { solar, setSolar, energyMetrics } = useSolarVault();

  const updateField = (field, value) => {
    setSolar((prev) => ({ ...prev, [field]: Number(value) }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
        <h2 className="text-base font-bold text-slate-900">Interactive Energy Controls (Simulated)</h2>

        {[
          { label: 'Sunlight Intensity (%)', field: 'sunlightIntensity', min: 0, max: 100, step: 1, unit: '%' },
          { label: 'Solar Panel Capacity (kW)', field: 'panelCapacityKw', min: 1, max: 15, step: 0.5, unit: ' kW' },
          { label: 'Battery Charge Level (%)', field: 'batterySoc', min: 0, max: 100, step: 1, unit: '%' },
          { label: 'Cooling System Demand (kW)', field: 'coolingDemandKw', min: 0.5, max: 6, step: 0.1, unit: ' kW' },
          { label: 'Essential Community Demand (kW)', field: 'essentialDemandKw', min: 0.1, max: 3, step: 0.1, unit: ' kW' },
        ].map((ctrl) => (
          <div key={ctrl.field}>
            <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
              <span>{ctrl.label}</span>
              <span className="font-bold text-emerald-700">{solar[ctrl.field]}{ctrl.unit}</span>
            </div>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={ctrl.step}
              value={solar[ctrl.field]}
              onChange={(e) => updateField(ctrl.field, e.target.value)}
              className="w-full accent-emerald-600"
            />
          </div>
        ))}

        <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200">
          Assumptions: 1-hour simulation step • 20 kWh LiFePO4 battery bank • 92% round-trip efficiency.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900">Priority Energy Flow & Allocation</h2>
        <div className="space-y-3 text-sm">
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex justify-between">
            <span>1. Cold Storage Cooling Priority</span>
            <strong>{solar.coolingDemandKw} kW</strong>
          </div>
          <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 flex justify-between">
            <span>2. Essential Community Loads</span>
            <strong>{solar.essentialDemandKw} kW</strong>
          </div>
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex justify-between">
            <span>3. Battery Bank ({energyMetrics.batteryChargeKw > 0 ? 'Charging' : energyMetrics.batteryDischargeKw > 0 ? 'Discharging' : 'Idle'})</span>
            <strong>
              {energyMetrics.batteryChargeKw > 0
                ? `+${energyMetrics.batteryChargeKw} kW`
                : energyMetrics.batteryDischargeKw > 0
                ? `-${energyMetrics.batteryDischargeKw} kW`
                : '0.0 kW'}
            </strong>
          </div>
          <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 flex justify-between">
            <span>4. Additional Community Surplus</span>
            <strong>{energyMetrics.communitySurplusKw} kW</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
