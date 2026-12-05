import React, { useState } from 'react';
import { useSolarVault } from '../context/SolarVaultContext';

const CROP_TEMPS = {
  Tomatoes: '7–10°C',
  Potatoes: '4–7°C',
  Onions: '1–4°C',
  Mangoes: '10–13°C',
  'Other Vegetables': '2–6°C',
};

export default function FarmerPortal() {
  const { storageMetrics, addBooking, inventory } = useSolarVault();
  const [farmer, setFarmer] = useState('');
  const [crop, setCrop] = useState('Tomatoes');
  const [quantityKg, setQuantityKg] = useState(250);
  const [durationDays, setDurationDays] = useState(14);
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!farmer.trim() || quantityKg <= 0) {
      setError('Please enter a valid farmer name and produce weight.');
      return;
    }
    if (quantityKg > storageMetrics.availableKg) {
      setError(`Only ${storageMetrics.availableKg} kg of space remains in cold storage.`);
      return;
    }
    const newBooking = {
      id: `SV-2026-${Math.floor(2000 + Math.random() * 7999)}`,
      farmer: farmer.trim(),
      crop,
      quantityKg: Number(quantityKg),
      durationDays: Number(durationDays),
      status: 'Confirmed',
      optimalTemp: CROP_TEMPS[crop],
    };
    addBooking(newBooking);
    setReceipt(newBooking);
    setFarmer('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
        <h2 className="text-base font-bold">Book Cold Storage Space</h2>
        {error && <p className="text-xs text-red-600 bg-red-50 p-3 rounded-lg">{error}</p>}
        {receipt && (
          <div className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl">
            Booking Confirmed! ID: <strong>{receipt.id}</strong> ({receipt.quantityKg} kg {receipt.crop})
          </div>
        )}
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Farmer Name</label>
          <input value={farmer} onChange={(e) => setFarmer(e.target.value)} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" placeholder="e.g., Bikram Behera" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Crop Type</label>
          <select value={crop} onChange={(e) => setCrop(e.target.value)} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm">
            {Object.keys(CROP_TEMPS).map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Quantity (kg)</label>
            <input type="number" min="10" max={storageMetrics.availableKg} value={quantityKg} onChange={(e) => setQuantityKg(e.target.value)} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Duration (Days)</label>
            <input type="number" min="1" max="90" value={durationDays} onChange={(e) => setDurationDays(e.target.value)} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm" />
          </div>
        </div>
        <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm transition">
          Submit Storage Booking ({storageMetrics.availableKg} kg free)
        </button>
      </form>

      <div className="bg-white p-6 rounded-2xl border border-slate-200">
        <h2 className="text-base font-bold mb-4">Recent Booking History</h2>
        <div className="space-y-2.5">
          {inventory.slice(0, 6).map((b) => (
            <div key={b.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-slate-800">{b.farmer} — {b.crop}</p>
                <p className="text-slate-500">{b.id} • {b.durationDays} days</p>
              </div>
              <span className="font-bold text-emerald-700">{b.quantityKg} kg</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
