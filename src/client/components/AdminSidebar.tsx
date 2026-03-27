import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const navItems = [
  { to: '/admin',        label: 'Dashboard',     icon: '▣', exact: true },
  { to: '/propiedades',  label: 'Propiedades',   icon: '🏛️' },
  { to: '/admin/leads',  label: 'Leads',         icon: '👥' },
  { to: '/admin/config', label: 'Configuración', icon: '⚙️' },
];

const AdminSidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-5 py-7 cursor-pointer group flex-shrink-0"
        onClick={() => { navigate('/admin'); setMobileOpen(false); }}
      >
        <div className="w-10 h-10 flex-shrink-0 bg-primary-500 rounded-[12px] flex items-center justify-center text-black font-black text-base shadow-[0_0_20px_rgba(212,175,55,0.25)] group-hover:scale-110 transition-transform">
          RS
        </div>
        {(!collapsed || mobileOpen) && (
          <div className="overflow-hidden">
            <span className="text-white font-black tracking-[0.2em] uppercase text-xs block">
              Ramírez <span className="text-primary-500">Sandi</span>
            </span>
            <span className="text-slate-600 text-[9px] font-black uppercase tracking-[0.4em] block mt-0.5">
              Portal Interno
            </span>
          </div>
        )}
      </div>

      <div className="mx-4 h-px bg-white/5 flex-shrink-0" />

      {/* Nav Items */}
      <nav className="flex flex-col gap-1 px-3 pt-6 flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.exact}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3.5 rounded-[16px] font-black text-[11px] uppercase tracking-[0.35em] transition-all duration-300 ${
                isActive
                  ? 'bg-primary-500 text-black shadow-[0_0_24px_rgba(212,175,55,0.2)]'
                  : 'text-slate-500 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <span className="text-lg flex-shrink-0">{item.icon}</span>
            {(!collapsed || mobileOpen) && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom: Toggle + Logout */}
      <div className="px-3 pb-6 flex flex-col gap-2 border-t border-white/5 pt-4 flex-shrink-0">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden md:flex items-center gap-3 px-4 py-3 rounded-[16px] text-slate-700 hover:text-white hover:bg-white/5 transition-all font-black text-[11px] uppercase tracking-widest"
        >
          <span className="text-base">{collapsed ? '▶' : '◀'}</span>
          {!collapsed && <span>Colapsar</span>}
        </button>
        <button
          onClick={() => { navigate('/login'); setMobileOpen(false); }}
          className="flex items-center gap-3 px-4 py-3 rounded-[16px] text-slate-700 hover:text-rose-400 hover:bg-rose-500/5 transition-all font-black text-[11px] uppercase tracking-widest"
        >
          <span className="text-base">⏻</span>
          {(!collapsed || mobileOpen) && <span>Cerrar Sesión</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* ── Mobile top bar ── */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 py-4 bg-black border-b border-white/5">
        <div className="flex items-center gap-3" onClick={() => navigate('/admin')}>
          <div className="w-9 h-9 bg-primary-500 rounded-[10px] flex items-center justify-center text-black font-black text-sm">RS</div>
          <span className="text-white font-black tracking-[0.2em] uppercase text-xs">Ramírez <span className="text-primary-500">Sandi</span></span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="w-10 h-10 flex flex-col items-center justify-center gap-1.5"
        >
          <div className={`w-5 h-px bg-white rounded-full transition-all ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <div className={`w-5 h-px bg-white rounded-full transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-px bg-white rounded-full transition-all ${mobileOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* ── Mobile drawer overlay ── */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div className={`md:hidden fixed top-0 left-0 bottom-0 z-50 w-72 bg-black border-r border-white/5 flex flex-col transform transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <SidebarContent />
      </div>

      {/* ── Desktop sidebar ── */}
      <aside className={`hidden md:flex flex-col bg-black border-r border-white/5 min-h-screen flex-shrink-0 transition-all duration-500 ${collapsed ? 'w-20' : 'w-64'}`}>
        <SidebarContent />
      </aside>
    </>
  );
};

export default AdminSidebar;
