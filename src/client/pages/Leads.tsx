import React from 'react';

const leads = [
  { name: 'Carlos Mora', email: 'carlos@ejemplo.com', phone: '+506 8888-0001', propiedad: 'Residencia Escazú', status: 'Nuevo', date: '26 Mar 2026' },
  { name: 'Daniela Salas', email: 'daniela@ejemplo.com', phone: '+506 8888-0002', propiedad: 'Penthouse Santa Ana', status: 'En Seguimiento', date: '25 Mar 2026' },
  { name: 'Rodrigo Vega', email: 'rodrigo@ejemplo.com', phone: '+506 8888-0003', propiedad: 'Villa Guanacaste', status: 'Cerrado', date: '24 Mar 2026' },
];

const statusColors: Record<string, string> = {
  'Nuevo': 'bg-primary-500/10 text-primary-500 border border-primary-500/20',
  'En Seguimiento': 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  'Cerrado': 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
};

const Leads: React.FC = () => (
  <div className="animate-fade-in">
    {/* Header */}
    <div className="mb-10">
      <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.6em] mb-3 block">CRM Interno</span>
      <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-none">
        Gestión de <span className="text-primary-500 italic font-serif">Leads.</span>
      </h1>
      <p className="text-slate-600 text-sm font-bold mt-3">Prospectos e interesados en activos del portafolio.</p>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-3 gap-4 md:gap-6 mb-10">
      {[
        { label: 'Total', value: '128', icon: '👥' },
        { label: 'Seguimiento', value: '34', icon: '📡' },
        { label: 'Cierres', value: '12', icon: '✅' },
      ].map((s, i) => (
        <div key={i} className="glass-gold rounded-[28px] p-5 md:p-8 border border-white/5">
          <span className="text-2xl mb-3 block">{s.icon}</span>
          <p className="text-3xl md:text-4xl font-black tracking-tighter text-white">{s.value}</p>
          <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 mt-1">{s.label}</p>
        </div>
      ))}
    </div>

    {/* Table — scrollable on mobile */}
    <div className="glass-gold rounded-[36px] border border-white/5 overflow-hidden">
      <div className="px-6 md:px-10 py-6 border-b border-white/5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <h3 className="font-black text-white tracking-tighter text-lg md:text-xl">Prospectos Activos</h3>
        <button className="bg-primary-500 text-black px-6 py-3 rounded-[14px] font-black text-[10px] uppercase tracking-[0.4em] hover:bg-white transition-all w-full sm:w-auto text-center">
          + Nuevo Lead
        </button>
      </div>

      {/* Mobile: card list */}
      <div className="sm:hidden divide-y divide-white/5">
        {leads.map((lead, i) => (
          <div key={i} className="p-5 space-y-2">
            <div className="flex justify-between items-start">
              <p className="font-black text-white">{lead.name}</p>
              <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ml-2 flex-shrink-0 ${statusColors[lead.status]}`}>{lead.status}</span>
            </div>
            <p className="text-xs text-slate-500">{lead.email} • {lead.phone}</p>
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{lead.propiedad} — {lead.date}</p>
          </div>
        ))}
      </div>

      {/* Desktop: full table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {['Nombre', 'Contacto', 'Propiedad', 'Estado', 'Fecha'].map(h => (
                <th key={h} className="px-8 py-4 text-left text-[9px] font-black uppercase tracking-[0.5em] text-slate-600">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer">
                <td className="px-8 py-5 font-black text-white text-sm">{lead.name}</td>
                <td className="px-8 py-5">
                  <p className="text-xs font-bold text-slate-400">{lead.email}</p>
                  <p className="text-[10px] font-black text-slate-600 mt-1">{lead.phone}</p>
                </td>
                <td className="px-8 py-5 text-xs font-bold text-slate-400">{lead.propiedad}</td>
                <td className="px-8 py-5">
                  <span className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.4em] ${statusColors[lead.status]}`}>{lead.status}</span>
                </td>
                <td className="px-8 py-5 text-[10px] font-black text-slate-600 uppercase tracking-widest">{lead.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default Leads;
