import React from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AppRoutes from './routes/AppRoutes';
import { useCTA } from './hooks/useCTA';

const App: React.FC = () => {
  const cta = useCTA({ defaultSource: 'hero' });

  const handleNavbarCTA = () => {
    void cta.triggerCTA('hero');
  };

  return (
    <div className="app-root">
      <Navbar onPrimaryCTAClick={handleNavbarCTA} />
      <AppRoutes />
      <Footer />
    </div>
  );
};

export default App;


