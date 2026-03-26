import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import PropertyForm from './pages/PropertyForm';
import ResponsiveNav from './components/ResponsiveNav';
import PropertyWizard from './pages/PropertyWizard';

import PropertyDetails from './pages/PropertyDetails';
import { useEffect } from 'react';

const ScrollToHash = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return null;
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-white font-interface text-slate-950 selection:bg-primary-100 selection:text-primary-900">
      <ResponsiveNav />
      <main className="relative z-10 pt-20">{children}</main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToHash />
      <Layout>
          <Routes>
            {/* Rutas Públicas */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/propiedad/:id" element={<PropertyDetails />} />

            {/* Rutas Administrativas (Agentes) */}
            <Route path="/admin" element={<Dashboard />} />
            <Route path="/propiedades" element={<Properties />} />
            <Route path="/admin/propiedad/nueva" element={<PropertyWizard />} />
            <Route path="/admin/propiedad/editar/:id" element={<PropertyWizard />} />
            {/* Alias en inglés para compatibilidad */}
            <Route path="/admin/property/new" element={<PropertyWizard />} />
            <Route path="/admin/property/edit/:id" element={<PropertyWizard />} />
          </Routes>
      </Layout>
    </Router>
  );
};

export default App;
