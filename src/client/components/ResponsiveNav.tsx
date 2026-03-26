import React, { useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';

const ResponsiveNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const publicLinks = [
    { to: '/', label: 'Inicio' },
    { to: '/#quienes-somos', label: 'Quienes Somos' },
    { to: '/login', label: 'Iniciar Sesión' },
  ];

  const adminLinks = [
    { to: '/admin', label: 'Dashboard' },
    { to: '/propiedades', label: 'Inventario' },
    { to: '/admin/property/new', label: 'Añadir +' },
  ];

  const isAgentRoute = location.pathname.startsWith('/admin') || location.pathname === '/propiedades' || location.pathname.startsWith('/admin/property');
  const links = isAgentRoute ? adminLinks : publicLinks;

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/80 backdrop-blur-2xl border-b border-slate-50 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center text-slate-950 font-sans">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-[12px] bg-slate-950 flex items-center justify-center text-primary-600 text-sm font-black shadow-lg shadow-black/20 border border-primary-600/20 group-hover:scale-110 transition-transform">RS</div>
          <h1 className="text-xs font-black uppercase tracking-[0.3em] text-slate-900 hidden sm:block">Bienes Raíces <span className="text-primary-600 underline decoration-primary-600/30 decoration-4 underline-offset-4">Ramírez Sandi</span></h1>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {links.map(link => (
            <NavLink 
              key={link.to} 
              to={link.to} 
              className={({ isActive }) => `text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:text-primary-600 ${isActive ? 'text-primary-600' : 'text-slate-400'}`}
            >
              {link.label}
            </NavLink>
          ))}
          <div className="h-6 w-px bg-slate-100 mx-2" />
          <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 cursor-pointer hover:bg-white transition-all">👤</div>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 focus:outline-none"
        >
          <div className={`w-6 h-0.5 bg-slate-950 rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-6 h-0.5 bg-slate-950 rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
          <div className={`w-6 h-0.5 bg-slate-950 rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-20 left-0 right-0 bg-white border-b border-slate-100 shadow-2xl transition-all duration-500 overflow-hidden ${isOpen ? 'max-h-[500px] py-10 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col items-center gap-8 px-6">
          {links.map(link => (
            <NavLink 
              key={link.to} 
              to={link.to} 
              onClick={() => setIsOpen(false)}
              className="text-2xl font-black text-slate-950 tracking-tighter hover:text-primary-600 transition-all uppercase"
            >
              {link.label}
            </NavLink>
          ))}
          {isAgentRoute ? (
             <button onClick={() => navigate('/login')} className="w-full bg-slate-950 text-white text-center py-5 rounded-[24px] font-black uppercase tracking-widest text-xs">
                Cerrar Sesión
             </button>
          ) : (
             <Link to="/login" onClick={() => setIsOpen(false)} className="w-full bg-primary-600 text-slate-950 text-center py-5 rounded-[24px] font-black uppercase tracking-widest text-xs shadow-xl shadow-primary-600/20">
                Iniciar Sesión 🗝️
             </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default ResponsiveNav;
