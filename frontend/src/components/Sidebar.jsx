import React from 'react';
import { LayoutDashboard, Sun, ThermometerSnowflake, Tractor, BrainCircuit, Zap } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Main Dashboard', icon: LayoutDashboard },
  { id: 'simulator', label: 'Solar Energy Simulator', icon: Sun },
  { id: 'storage', label: 'Cold Storage Management', icon: ThermometerSnowflake },
  { id: 'farmer', label: 'Farmer Portal', icon: Tractor },
  { id: 'ai', label: 'AI Prediction Centre', icon: BrainCircuit },
  { id: 'smart-energy', label: 'Smart Energy Management', icon: Zap },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="w-64 bg-emerald-950 text-emerald-50 flex flex-col min-h-screen p-4 shrink-0">
      <div className="mb-8 px-2 pt-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-xl">
          <Sun className="w-7 h-7" />
          <span>SolarVault</span>
        </div>
        <p className="text-xs text-emerald-300/80 mt-1">Powering Farms, Preserving Harvests.</p>
      </div>

      <nav className="space-y-1.5 flex-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activePage === id;
          return (
            <button
              key={id}
              onClick={() => setActivePage(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                active
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-emerald-200 hover:bg-emerald-900/70 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-left">{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-6 p-3 rounded-xl bg-emerald-900/60 border border-emerald-800 text-xs text-emerald-200">
        <p className="font-semibold text-emerald-300">Software-Only Prototype</p>
        <p className="mt-1 opacity-85">All PV arrays, batteries, IoT chamber sensors & AI forecasts are simulated.</p>
      </div>
    </aside>
  );
}
