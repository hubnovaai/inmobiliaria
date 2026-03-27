import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

// Public pages
import Home from './pages/Home';
import Login from './pages/Login';
import PropertyDetails from './pages/PropertyDetails';
import Contact from './pages/Contact';

// Admin pages
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import PropertyWizard from './pages/PropertyWizard';
import Leads from './pages/Leads';
import Configuracion from './pages/Configuracion';

// Components
import ResponsiveNav from './components/ResponsiveNav';
import AdminSidebar from './components/AdminSidebar';

// ─── Hash scroll handler ─────────────────────────────────────────────────────
const ScrollToHash = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);
  return null;
};

// ─── Public layout (top nav) ─────────────────────────────────────────────────
const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen bg-slate-950 font-sans text-white selection:bg-primary-500/30">
    <ResponsiveNav />
    <main className="relative z-10">{children}</main>
  </div>
);

// ─── Admin layout (sidebar + content) ────────────────────────────────────────
const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex min-h-screen bg-slate-950 font-sans text-white selection:bg-primary-500/30">
    <AdminSidebar />
    <main className="flex-1 overflow-y-auto p-4 md:p-10 pt-20 md:pt-10">{children}</main>
  </div>
);

// ─── Root app ────────────────────────────────────────────────────────────────
const App: React.FC = () => (
  <Router>
    <ScrollToHash />
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
      <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
      <Route path="/propiedad/:id" element={<PublicLayout><PropertyDetails /></PublicLayout>} />

      {/* Admin routes — all use AdminLayout */}
      <Route path="/admin" element={<AdminLayout><Dashboard /></AdminLayout>} />
      <Route path="/propiedades" element={<AdminLayout><Properties /></AdminLayout>} />
      <Route path="/admin/leads" element={<AdminLayout><Leads /></AdminLayout>} />
      <Route path="/admin/config" element={<AdminLayout><Configuracion /></AdminLayout>} />
      <Route path="/admin/propiedad/nueva" element={<AdminLayout><PropertyWizard /></AdminLayout>} />
      <Route path="/admin/propiedad/editar/:id" element={<AdminLayout><PropertyWizard /></AdminLayout>} />
      {/* English aliases */}
      <Route path="/admin/property/new" element={<AdminLayout><PropertyWizard /></AdminLayout>} />
      <Route path="/admin/property/edit/:id" element={<AdminLayout><PropertyWizard /></AdminLayout>} />
    </Routes>
  </Router>
);

export default App;
