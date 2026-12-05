import React from 'react';
import { useSolarVault } from '../context/SolarVaultContext';

const SCENARIOS = [
  { id: 'high', label: '1. High Sunlight & Low Demand', config: { sunlightIntensity: 95, coolingDemandKw: 1.8, essentialDemandKw: 0.4, batterySoc: 72 }, reason: 'Abundant PV generation covers all cooling & essential loads and charges the battery bank.' },
  { id: 'low', label: '2. Low Sunlight & High Demand', config: { sunlightIntensity: 25, coolingDemandKw: 3.2, essentialDemandKw: 0.6, batterySoc: 60 }, reason: 'PV generation is insufficient; the battery discharges seamlessly to protect cold storage temperature.' },
  { id: 'full', label: '3. Battery Fully Charged (100%)', config: { sunlightIntensity: 90, coolingDemandKw: 2.2, essentialDemandKw: 0.5, batterySoc: 100 }, reason: 'Battery cannot accept additional charge; excess solar is routed to secondary community loads.' },
  { id: 'empty', label: '4. Battery Almost Empty (8%)', config: { sunlightIntensity: 15, coolingDemandKw: 2.8, essentialDemandKw: 0.6, batterySoc: 8 }, reason: 'Critical reserve alert triggered; non-essential loads are shed to preserve compressor runtime.' },
  { id: 'night', label: '5. Solar Unavailable (Nighttime)', config: { sunlightIntensity: 0, coolingDemandKw: 2.0, essentialDemandKw: 0.4, batterySoc: 65 }, reason: 'Zero PV input; system relies 100% on stored battery energy until morning irradiance.' },
];

export default function SmartEnergyManager() {
  const { setSolar, energyMetrics } = useSolarVault();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            onClick={() => setSolar((prev) => ({ ...prev, ...s.config }))}
            className="text-left bg-white p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 transition shadow-sm"
          >
            <p className="font-bold text-sm text-slate-900">{s.label}</p>
            <p className="text-xs text-slate-600 mt-1.5">{s.reason}</p>
          </button>
        ))}
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h2 className="text-base font-bold mb-2">Possible Community Uses for Remaining Surplus ({energyMetrics.communitySurplusKw} kW)</h2>
        <p className="text-xs text-slate-500 mb-4">Illustrative secondary loads (not physically connected hardware):</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {['Community LED Lighting', 'Solar Drip Water Pumping', 'Micro Grain/Spice Mill', 'Farmer Tool & Battery Charging'].map((use) => (
            <div key={use} className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 font-medium text-emerald-900">
              {use}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
