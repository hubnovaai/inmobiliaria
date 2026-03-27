import React, { useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';

const ResponsiveNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const publicLinks = [
    { to: '/', label: 'Inicio' },
    { to: '/#propiedades', label: 'Propiedades' },
    { to: '/#quienes-somos', label: 'Nosotros' },
    { to: '/contact', label: 'Contacto' },
  ];

  const adminLinks = [
    { to: '/admin', label: 'Panel Control' },
    { to: '/propiedades', label: 'Inventario' },
    { to: '/admin/property/new', label: 'Nuevo Activo' },
  ];

  const isAgentRoute = location.pathname.startsWith('/admin') || location.pathname === '/propiedades' || location.pathname.startsWith('/admin/property');
  const links = isAgentRoute ? adminLinks : publicLinks;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'py-4' : 'py-10'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className={`glass-gold rounded-[32px] px-10 py-5 flex justify-between items-center border border-white/5 shadow-3xl transition-all duration-500 ${scrolled ? 'bg-black/90 backdrop-blur-3xl' : 'bg-transparent'}`}>
          {/* Logo */}
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => navigate('/')}>
            <div className="w-12 h-12 bg-primary-500 rounded-[14px] flex items-center justify-center text-black font-black text-xl shadow-[0_0_30px_rgba(212,175,55,0.3)] group-hover:scale-110 transition-transform">RS</div>
            <div className="hidden md:block">
              <span className="text-white font-black tracking-[0.3em] uppercase block text-sm">Ramírez <span className="text-primary-500">Sandi</span></span>
              <span className="text-slate-600 text-[8px] font-black uppercase tracking-[0.5em] block mt-1">Legado Inmobiliario</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-14">
            {links.map((link) => (
              <NavLink 
                key={link.to} 
                to={link.to} 
                className={({ isActive }) => `text-[10px] font-black uppercase tracking-[0.5em] transition-all hover:text-primary-500 ${isActive ? 'text-primary-500' : 'text-slate-500'}`}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Action */}
          <div className="flex items-center gap-6">
            {!isAgentRoute && (
              <button 
                onClick={() => navigate('/login')}
                className="bg-white text-black px-10 py-4 rounded-[18px] font-black text-[10px] uppercase tracking-[0.4em] hover:bg-primary-500 transition-all active:scale-95 shadow-3xl"
              >
                Agentes 🗝️
              </button>
            )}
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 focus:outline-none"
          >
            <div className={`w-6 h-px bg-white rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <div className={`w-6 h-px bg-white rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
            <div className={`w-6 h-px bg-white rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu (Obsidian Style) */}
      <div className={`md:hidden absolute top-32 left-6 right-6 glass-gold rounded-[40px] shadow-3xl transition-all duration-500 overflow-hidden border border-white/5 ${isOpen ? 'max-h-[600px] py-14 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col items-center gap-12 px-10">
          {links.map(link => (
            <NavLink 
              key={link.to} 
              to={link.to} 
              onClick={() => setIsOpen(false)}
              className="text-3xl font-black text-white tracking-tighter hover:text-primary-500 transition-all uppercase italic font-serif"
            >
              {link.label}
            </NavLink>
          ))}
          <div className="w-full h-px bg-white/5" />
          {isAgentRoute ? (
             <button onClick={() => navigate('/login')} className="w-full bg-slate-900 border border-white/5 text-white text-center py-6 rounded-[28px] font-black uppercase tracking-[0.4em] text-[10px]">
                Cerrar Sesión
             </button>
          ) : (
             <button onClick={() => {navigate('/login'); setIsOpen(false);}} className="w-full bg-primary-500 text-black text-center py-6 rounded-[28px] font-black uppercase tracking-[0.4em] text-[10px] shadow-2xl shadow-primary-500/10">
                Acceso Agente 🗝️
             </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default ResponsiveNav;
