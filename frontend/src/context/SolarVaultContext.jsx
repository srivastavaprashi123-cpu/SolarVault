import React, { createContext, useContext, useState, useMemo } from 'react';

const SolarVaultContext = createContext(null);

export const INITIAL_SOLAR = {
  panelCapacityKw: 5.0,
  sunlightIntensity: 80, // 4.0 kW initial generation
  batterySoc: 68,
  batteryCapacityKwh: 20,
  efficiency: 0.92,
  coolingDemandKw: 2.5,
  essentialDemandKw: 0.5,
};

export const INITIAL_CHAMBER = {
  totalCapacityKg: 5000,
  temperatureC: 4.2,
  humidityPct: 86,
  safeMinC: 2.0,
  safeMaxC: 8.0,
};

export const INITIAL_INVENTORY = [
  { id: 'SV-2026-1041', farmer: 'Rameshwar Patel', crop: 'Tomatoes', quantityKg: 1150, durationDays: 10, status: 'Active', optimalTemp: '7–10°C' },
  { id: 'SV-2026-1042', farmer: 'Sunita Devi', crop: 'Potatoes', quantityKg: 1400, durationDays: 30, status: 'Active', optimalTemp: '4–7°C' },
  { id: 'SV-2026-1043', farmer: 'Mahesh Mohanty', crop: 'Onions', quantityKg: 650, durationDays: 21, status: 'Active', optimalTemp: '1–4°C' },
  { id: 'SV-2026-1044', farmer: 'Lakshmi Narayanan', crop: 'Mangoes', quantityKg: 400, durationDays: 14, status: 'Active', optimalTemp: '10–13°C' },
];

export function SolarVaultProvider({ children }) {
  const [solar, setSolar] = useState(INITIAL_SOLAR);
  const [chamber, setChamber] = useState(INITIAL_CHAMBER);
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);

  const energyMetrics = useMemo(() => {
    const generationKw = Number(((solar.panelCapacityKw * solar.sunlightIntensity) / 100).toFixed(2));
    const totalDemandKw = Number((solar.coolingDemandKw + solar.essentialDemandKw).toFixed(2));
    const netSurplusKw = Number((generationKw - totalDemandKw).toFixed(2));

    let batteryChargeKw = 0;
    let batteryDischargeKw = 0;
    let communitySurplusKw = 0;
    let unmetDemandKw = 0;
    let nextSoc = solar.batterySoc;
    let status = 'Optimal — Solar Surplus';

    if (netSurplusKw >= 0) {
      let rem = netSurplusKw;
      const headroomKwh = ((100 - solar.batterySoc) / 100) * solar.batteryCapacityKwh;
      if (rem > 0 && headroomKwh > 0.01) {
        batteryChargeKw = Number(Math.min(rem, headroomKwh / solar.efficiency, 5.0).toFixed(2));
        nextSoc = Math.min(100, Number((solar.batterySoc + ((batteryChargeKw * solar.efficiency) / solar.batteryCapacityKwh) * 100).toFixed(1)));
        rem = Number((rem - batteryChargeKw).toFixed(2));
      }
      if (rem > 0) {
        communitySurplusKw = rem;
        status = 'Battery Full — Community Surplus Active';
      }
    } else {
      const deficit = Math.abs(netSurplusKw);
      const availKwh = (solar.batterySoc / 100) * solar.batteryCapacityKwh * solar.efficiency;
      if (availKwh >= deficit) {
        batteryDischargeKw = Number(deficit.toFixed(2));
        nextSoc = Math.max(0, Number((solar.batterySoc - (batteryDischargeKw / solar.efficiency / solar.batteryCapacityKwh) * 100).toFixed(1)));
        status = 'Battery Supporting Loads';
      } else {
        batteryDischargeKw = Number(availKwh.toFixed(2));
        nextSoc = 0;
        unmetDemandKw = Number((deficit - batteryDischargeKw).toFixed(2));
        status = 'CRITICAL DEFICIT — Shed Non-Essential Loads';
      }
    }

    return {
      generationKw,
      totalDemandKw,
      netSurplusKw,
      batteryChargeKw,
      batteryDischargeKw,
      communitySurplusKw,
      unmetDemandKw,
      nextSoc,
      status,
    };
  }, [solar]);

  const storageMetrics = useMemo(() => {
    const occupiedKg = inventory.reduce((sum, item) => sum + item.quantityKg, 0);
    const availableKg = Math.max(0, chamber.totalCapacityKg - occupiedKg);
    const occupancyPct = Number(((occupiedKg / chamber.totalCapacityKg) * 100).toFixed(1));
    return { occupiedKg, availableKg, occupancyPct };
  }, [inventory, chamber.totalCapacityKg]);

  const addBooking = (booking) => {
    setInventory((prev) => [booking, ...prev]);
  };

  const resetSimulation = () => {
    setSolar(INITIAL_SOLAR);
    setChamber(INITIAL_CHAMBER);
    setInventory(INITIAL_INVENTORY);
  };

  return (
    <SolarVaultContext.Provider
      value={{
        solar,
        setSolar,
        chamber,
        setChamber,
        inventory,
        addBooking,
        energyMetrics,
        storageMetrics,
        resetSimulation,
      }}
    >
      {children}
    </SolarVaultContext.Provider>
  );
}

export const useSolarVault = () => useContext(SolarVaultContext);
