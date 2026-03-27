import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in text-white font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-6">
        <div>
          <span className="text-primary-500 font-black uppercase tracking-[0.5em] text-[10px] mb-3 block border-l-2 border-primary-500 pl-3">Panel de Control Élite</span>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">
            Bienvenido,<br /> <span className="text-primary-500 italic font-serif tracking-tight">Agente.</span>
          </h1>
        </div>
        <button
          onClick={() => navigate('/admin/property/new')}
          className="bg-primary-500 text-black px-8 py-4 rounded-[20px] font-black text-xs uppercase tracking-[0.4em] hover:bg-white transition-all active:scale-95 shadow-xl shadow-primary-500/10 w-full sm:w-auto text-center"
        >
          Vincular Activo ✨
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        {[
          { label: 'Valor de Cartera', value: '$420M', sub: '+12.5% este mes', icon: '💎' },
          { label: 'Activos en Cierre', value: '18', sub: 'Próximos 30 días', icon: '📝' },
          { label: 'Inversores VIP', value: '450', sub: 'Nivel Platino', icon: '⚜️' }
        ].map((stat, i) => (
          <div key={i} className="glass-gold p-8 rounded-[36px] border border-white/5 shadow-xl group hover:border-primary-500/30 transition-all">
            <div className="flex justify-between items-start mb-6">
              <span className="text-3xl group-hover:scale-110 transition-transform">{stat.icon}</span>
              <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.5em] bg-white/5 px-3 py-1 rounded-full border border-white/5">Métrica RS</span>
            </div>
            <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.6em] mb-2">{stat.label}</h3>
            <p className="text-5xl font-black text-white tracking-tighter mb-2">{stat.value}</p>
            <p className="text-[10px] font-bold text-slate-700 uppercase tracking-[0.4em] italic">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Activity + Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 glass-gold rounded-[40px] p-8 md:p-12 border border-white/5 shadow-xl">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl md:text-2xl font-black tracking-tighter">
              Actividad de <span className="text-primary-500 italic font-serif tracking-tight">Mercado Élite</span>
            </h3>
            <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] hidden sm:block">Últimos 12 Meses</span>
          </div>
          <div className="h-48 md:h-64 flex items-end gap-2 md:gap-4">
            {[40, 70, 45, 90, 65, 80, 50, 60, 85, 95, 75, 100].map((h, i) => (
              <div key={i} className="flex-1 bg-white/5 rounded-t-xl relative group cursor-pointer overflow-hidden">
                <div
                  className="absolute bottom-0 left-0 right-0 bg-primary-500/15 group-hover:bg-primary-500 transition-all duration-700"
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 glass-gold rounded-[40px] p-8 md:p-12 border border-white/5 shadow-xl">
          <h3 className="text-lg md:text-xl font-black tracking-tighter mb-8">
            Próximos <span className="text-primary-500 italic font-serif">Cierres</span>
          </h3>
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-[16px] bg-white/5 border border-white/10 flex items-center justify-center text-lg group-hover:bg-primary-500 group-hover:text-black transition-all flex-shrink-0">📅</div>
                <div>
                  <p className="text-sm font-black text-white tracking-tight">Firma Escritura Escazú</p>
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mt-1">Mañana • 10:30 AM</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 bg-white/5 border border-white/5 hover:bg-white hover:text-black transition-all py-4 rounded-[18px] text-[10px] font-black uppercase tracking-[0.4em]">
            Ver Agenda Completa
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
