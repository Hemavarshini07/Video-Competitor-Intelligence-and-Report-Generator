import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LandingPage from './pages/LandingPage';
import LoadingPage from './pages/LoadingPage';
import DashboardPage from './pages/DashboardPage';

const AppContent = () => {
  const { screen } = useApp();

  switch (screen) {
    case 'loading':
      return <LoadingPage />;
    case 'dashboard':
      return <DashboardPage />;
    case 'landing':
    default:
      return <LandingPage />;
  }
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
