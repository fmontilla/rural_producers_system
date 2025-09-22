import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/templates/Layout';
import Dashboard from './pages/Dashboard';
import ProducersPage from './pages/ProducersPage';
import FarmsPage from './pages/FarmsPage';
import CropsPage from './pages/CropsPage';

const AppRouter: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/producers" element={<ProducersPage />} />
        <Route path="/farms" element={<FarmsPage />} />
        <Route path="/crops" element={<CropsPage />} />
        {/* Add more routes as needed */}
      </Routes>
    </Layout>
  );
};

export default AppRouter;
