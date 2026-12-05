import React from 'react';
import { RotateCcw } from 'lucide-react';
import { useSolarVault } from '../context/SolarVaultContext';

export default function Header({ title }) {
  const { energyMetrics, resetSimulation } = useSolarVault();

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">{title}</h1>
        <p className="text-xs text-slate-500">Community Solar Cold Storage • Simulated Telemetry Active</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          {energyMetrics.status}
        </span>
        <button
          onClick={resetSimulation}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Simulation
        </button>
      </div>
    </header>
  );
}
