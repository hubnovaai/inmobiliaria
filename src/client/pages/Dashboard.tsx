import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 pb-32 animate-fade-in">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter">Bienvenido, Agente Élite</h1>
          <p className="text-slate-400 font-bold mt-2 text-lg">Bienes Raíces <span className="text-primary-600">Ramírez Sandi</span> — Gestión de Activos</p>
        </div>
        <div className="w-16 h-16 rounded-[24px] overflow-hidden border-4 border-white shadow-2xl rotate-3">
           <img src="/assets/avatar.png" className="w-full h-full object-cover" alt="Agent Avatar" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {[
          { label: 'Mi Cartera', value: '24', detail: 'Activos en Gestión', color: 'primary', path: '/propiedades' },
          { label: 'Visitas', value: '8', detail: 'Programadas Hoy', color: 'emerald', path: '#' },
          { label: 'Leads', value: '12', detail: 'Clientes Potenciales', color: 'rose', path: '#' }
        ].map((stat, i) => (
          <div 
            key={i} 
            onClick={() => stat.path !== '#' && navigate(stat.path)}
            className={`glass p-8 rounded-[40px] shadow-sm hover:shadow-xl transition-all border border-white/50 bg-white/30 backdrop-blur-3xl group ${stat.path !== '#' ? 'cursor-pointer' : ''}`}
          >
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-4 block group-hover:text-primary-600 transition-colors uppercase">{stat.label}</span>
             <h2 className="text-5xl font-black text-slate-900 group-hover:scale-105 transition-transform origin-left">{stat.value}</h2>
             <p className="text-sm text-slate-400 font-black mt-2 uppercase tracking-widest">{stat.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-8 glass p-10 rounded-[48px] border border-white/60 bg-white/40 shadow-sm">
          <div className="flex justify-between items-center mb-12">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">Actividad de Mercado</h3>
            <span className="bg-slate-50 text-slate-400 px-5 py-2 rounded-2xl font-black text-[10px] tracking-widest uppercase">Tiempo Real</span>
          </div>
          <div className="flex items-end justify-between h-56 gap-4">
            {[25, 40, 35, 70, 45, 90].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                <div 
                  className={`w-full rounded-2xl transition-all duration-700 ease-out cursor-pointer ${i === 5 ? 'bg-primary-600 shadow-2xl shadow-primary-600/40 scale-105' : 'bg-slate-100 group-hover:bg-slate-200'}`} 
                  style={{ height: `${h}%` }}
                />
                <span className={`text-[10px] font-black tracking-widest uppercase transition-colors ${i === 5 ? 'text-primary-600 font-black' : 'text-slate-300'}`}>
                  {['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 bg-slate-950 p-10 rounded-[48px] text-white flex flex-col justify-between shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] relative overflow-hidden group border border-primary-600/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/10 rounded-full -translate-y-12 translate-x-12 blur-3xl group-hover:bg-primary-600/20 transition-all duration-700" />
          <div className="relative z-10">
            <h3 className="text-3xl font-black leading-tight mb-6 tracking-tight">Liderazgo <br /><span className="text-primary-600 italic font-serif">Inmobiliario.</span></h3>
            <p className="opacity-50 text-base font-bold leading-relaxed mb-4 tracking-wide">Optimice su tiempo con nuestro nuevo asistente inteligente de carga.</p>
          </div>
          <button 
            onClick={() => navigate('/admin/propiedad/nueva')}
            className="relative z-10 w-full bg-primary-600 text-slate-950 font-black py-5 rounded-[24px] shadow-2xl hover:scale-105 transition-all transform active:scale-95 flex items-center justify-center gap-3"
          >
            <span className="text-xl">✨</span> Iniciar Asistente
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
