import React from 'react';
import { useSolarVault } from '../context/SolarVaultContext';

export default function ColdStorageManager() {
  const { chamber, setChamber, inventory, storageMetrics } = useSolarVault();
  const tempAlert = chamber.temperatureC < chamber.safeMinC || chamber.temperatureC > chamber.safeMaxC;

  return (
    <div className="space-y-6">
      {tempAlert && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium">
          Warning: Simulated chamber temperature ({chamber.temperatureC}°C) is outside the safe operating range ({chamber.safeMinC}–{chamber.safeMaxC}°C).
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-500">Occupied / Total Capacity</p>
          <p className="text-xl font-bold mt-1">{storageMetrics.occupiedKg} / {chamber.totalCapacityKg} kg ({storageMetrics.occupancyPct}%)</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-500">Simulated Chamber Temp</p>
          <input
            type="range"
            min="-2"
            max="16"
            step="0.2"
            value={chamber.temperatureC}
            onChange={(e) => setChamber((prev) => ({ ...prev, temperatureC: Number(e.target.value) }))}
            className="w-full accent-emerald-600 mt-2"
          />
          <p className="text-sm font-bold mt-1">{chamber.temperatureC}°C (Illustrative Sensor)</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200">
          <p className="text-xs text-slate-500">Available Space</p>
          <p className="text-xl font-bold text-emerald-700 mt-1">{storageMetrics.availableKg} kg</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 font-bold text-sm">Stored Agricultural Produce Lots</div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
            <tr>
              <th className="px-6 py-3">Booking ID</th>
              <th className="px-6 py-3">Farmer</th>
              <th className="px-6 py-3">Crop</th>
              <th className="px-6 py-3">Quantity</th>
              <th className="px-6 py-3">Duration</th>
              <th className="px-6 py-3">Illustrative Temp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {inventory.map((row) => (
              <tr key={row.id}>
                <td className="px-6 py-3 font-mono text-xs">{row.id}</td>
                <td className="px-6 py-3 font-medium">{row.farmer}</td>
                <td className="px-6 py-3">{row.crop}</td>
                <td className="px-6 py-3">{row.quantityKg} kg</td>
                <td className="px-6 py-3">{row.durationDays} days</td>
                <td className="px-6 py-3 text-slate-500">{row.optimalTemp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
