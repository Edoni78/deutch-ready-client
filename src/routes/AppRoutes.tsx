import React from 'react';
import LandingPage from '../pages/LandingPage';

const AppRoutes: React.FC = () => {
  // Routing is centralized here so a real router can be added later
  // without touching the page or layout components.
  return <LandingPage />;
};

export default AppRoutes;

