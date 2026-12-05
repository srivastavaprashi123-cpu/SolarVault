import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { useSolarVault } from '../context/SolarVaultContext';

const COLORS = ['#10b981', '#0ea5e9', '#f59e0b', '#8b5cf6'];

export default function MainDashboard() {
  const { solar, chamber, energyMetrics, storageMetrics } = useSolarVault();

  const kpis = [
    { label: 'Solar Generated (Sim)', value: `${energyMetrics.generationKw} kW`, sub: `${solar.sunlightIntensity}% sunlight` },
    { label: 'Current Consumption', value: `${energyMetrics.totalDemandKw} kW`, sub: `Cooling ${solar.coolingDemandKw} kW` },
    { label: 'Battery Charge', value: `${solar.batterySoc}%`, sub: `Next hr: ${energyMetrics.nextSoc}%` },
    { label: 'Available Surplus', value: `${energyMetrics.netSurplusKw} kW`, sub: energyMetrics.netSurplusKw >= 0 ? 'Net positive' : 'Deficit' },
    { label: 'Cold Storage Temp', value: `${chamber.temperatureC}°C`, sub: `Humidity ${chamber.humidityPct}%` },
    { label: 'Storage Occupancy', value: `${storageMetrics.occupancyPct}%`, sub: `${storageMetrics.occupiedKg} / ${chamber.totalCapacityKg} kg` },
  ];

  const trendData = [
    { time: '08:00', solar: Number((energyMetrics.generationKw * 0.45).toFixed(2)), demand: 2.4 },
    { time: '10:00', solar: Number((energyMetrics.generationKw * 0.8).toFixed(2)), demand: 2.8 },
    { time: '12:00', solar: energyMetrics.generationKw, demand: energyMetrics.totalDemandKw },
    { time: '14:00', solar: Number((energyMetrics.generationKw * 0.92).toFixed(2)), demand: Number((energyMetrics.totalDemandKw + 0.2).toFixed(2)) },
    { time: '16:00', solar: Number((energyMetrics.generationKw * 0.55).toFixed(2)), demand: energyMetrics.totalDemandKw },
  ];

  const distData = [
    { name: 'Cold Storage Cooling', value: solar.coolingDemandKw },
    { name: 'Essential Loads', value: solar.essentialDemandKw },
    { name: 'Battery Charging', value: energyMetrics.batteryChargeKw || 0.01 },
    { name: 'Community Surplus', value: energyMetrics.communitySurplusKw || 0.01 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-xs font-medium text-slate-500">{k.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{k.value}</p>
            <p className="text-xs text-emerald-700 mt-1">{k.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-sm font-bold text-slate-800 mb-4">Solar Generation vs. Consumption (Simulated)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <XAxis dataKey="time" />
                <YAxis unit=" kW" />
                <Tooltip />
                <Area type="monotone" dataKey="solar" stroke="#10b981" fill="#10b981" fillOpacity={0.25} name="Solar (kW)" />
                <Area type="monotone" dataKey="demand" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.2} name="Demand (kW)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-sm font-bold text-slate-800 mb-4">Real-Time Energy Distribution (kW)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={distData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} label>
                  {distData.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
