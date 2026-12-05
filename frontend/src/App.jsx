import React, { useState } from 'react';
import { SolarVaultProvider } from './context/SolarVaultContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MainDashboard from './pages/MainDashboard';
import SolarSimulator from './pages/SolarSimulator';
import ColdStorageManager from './pages/ColdStorageManager';
import FarmerPortal from './pages/FarmerPortal';
import AIPredictionCentre from './pages/AIPredictionCentre';
import SmartEnergyManager from './pages/SmartEnergyManager';

const PAGE_TITLES = {
  dashboard: 'Main Dashboard',
  simulator: 'Solar Energy Simulator',
  storage: 'Cold Storage Management',
  farmer: 'Farmer Portal',
  ai: 'AI Prediction Centre',
  'smart-energy': 'Smart Energy Management',
};

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'simulator':
        return <SolarSimulator />;
      case 'storage':
        return <ColdStorageManager />;
      case 'farmer':
        return <FarmerPortal />;
      case 'ai':
        return <AIPredictionCentre />;
      case 'smart-energy':
        return <SmartEnergyManager />;
      case 'dashboard':
      default:
        return <MainDashboard />;
    }
  };

  return (
    <SolarVaultProvider>
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <div className="flex-1 flex flex-col min-w-0">
          <Header title={PAGE_TITLES[activePage]} />
          <main className="p-6 flex-1">{renderPage()}</main>
        </div>
      </div>
    </SolarVaultProvider>
  );
}
