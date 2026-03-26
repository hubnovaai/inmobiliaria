import React, { useState } from 'react';

import { CR_GEOGRAPHY } from '../data/geography';

const PropertyForm: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [provincia, setProvincia] = useState('');
  const [canton, setCanton] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000); // Demo
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 pb-32 animate-fade-in font-sans">
      <div className="mb-16">
        <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">Nueva Propiedad</h2>
        <p className="text-slate-400 font-bold text-lg max-w-2xl">Bienes Raíces <span className="text-primary-600">Ramírez Sandi</span> — Gestión de Activos de Ultra-Lujo</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-12">
          <section>
            <h3 className="text-xs font-black uppercase tracking-[0.4em] text-primary-600 mb-8 flex items-center gap-4">
               <span className="w-10 h-px bg-primary-100"></span> 01. Datos del Activo
            </h3>
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-2">Tipo de Activo</label>
                <select className="w-full bg-slate-50 border-none rounded-[24px] px-6 py-5 font-black text-slate-700 focus:ring-8 focus:ring-primary-500/10 transition-all appearance-none cursor-pointer">
                  <option value="Casa Luxury">Casa Luxury</option>
                  <option value="Penthouse Premium">Penthouse Premium</option>
                  <option value="Terreno Residencial">Terreno Residencial</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-2">Operación</label>
                <select className="w-full bg-slate-50 border-none rounded-[24px] px-6 py-5 font-black text-slate-700 focus:ring-8 focus:ring-primary-500/10 transition-all appearance-none cursor-pointer">
                  <option value="Venta Elite">Venta Elite</option>
                  <option value="Renta Corporate">Renta Corporate</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-2">Provincia</label>
                <select 
                  value={provincia}
                  onChange={(e) => { setProvincia(e.target.value); setCanton(''); }}
                  className="w-full bg-slate-50 border-none rounded-[24px] px-6 py-5 font-black text-slate-700 focus:ring-8 focus:ring-primary-500/10 transition-all appearance-none cursor-pointer"
                >
                  <option value="">Seleccionar...</option>
                  {Object.keys(CR_GEOGRAPHY).map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-2">Cantón</label>
                <select 
                  disabled={!provincia}
                  value={canton}
                  onChange={(e) => setCanton(e.target.value)}
                  className="w-full bg-slate-50 border-none rounded-[24px] px-6 py-5 font-black text-slate-700 focus:ring-8 focus:ring-primary-500/10 transition-all appearance-none cursor-pointer disabled:opacity-30"
                >
                  <option value="">Seleccionar...</option>
                  {provincia && (CR_GEOGRAPHY as any)[provincia].map((c: string) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-3">
               <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-2">Dirección Exacta</label>
               <input type="text" placeholder="Ej: 200m Sur de la Iglesia, Escazú" className="w-full bg-slate-50 border-none rounded-[24px] px-8 py-5 font-black text-slate-700 focus:ring-8 focus:ring-primary-500/10 transition-all" />
            </div>
          </section>

          <div className="grid grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-2">Recámaras</label>
                <input type="number" defaultValue="3" className="w-full bg-slate-50 border-none rounded-[24px] px-8 py-5 font-black text-slate-700 focus:ring-8 focus:ring-primary-500/10 transition-all" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-2">Baños</label>
                <input type="number" defaultValue="2" className="w-full bg-slate-50 border-none rounded-[24px] px-8 py-5 font-black text-slate-700 focus:ring-8 focus:ring-primary-500/10 transition-all" />
              </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-10">
          <section className="flex-1 bg-slate-900 rounded-[48px] p-10 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 blur-3xl rounded-full -translate-y-10 translate-x-10" />
            <h3 className="text-xs font-black uppercase tracking-[0.4em] text-primary-400 mb-8 flex items-center gap-4 relative z-10">
               <span className="w-10 h-px bg-white/20"></span> 02. Narrativa AI
            </h3>
            <textarea 
               rows={8}
               placeholder="Describe qué hace que esta propiedad sea una pieza maestra..."
               className="w-full bg-white/5 border-white/10 rounded-[32px] p-8 font-bold text-slate-200 placeholder:text-slate-600 focus:ring-8 focus:ring-white/5 transition-all outline-none resize-none relative z-10 text-lg"
            />
            
            <button 
              type="submit"
              disabled={loading}
              className={`w-full bg-white text-slate-950 font-black py-6 rounded-[28px] mt-10 shadow-2xl transition-all transform hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center gap-4 uppercase tracking-tighter text-xl ${loading ? 'opacity-50' : ''}`}
            >
              {loading ? 'Procesando Inteligencia...' : 'Generar Ficha Maestra 🚀'}
            </button>
          </section>
          
          <div className="glass p-8 rounded-[40px] border border-slate-100 flex items-center gap-6">
             <div className="w-14 h-14 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center text-2xl shadow-sm">📑</div>
             <div>
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Resultado Esperado</p>
                <h4 className="font-black text-slate-800 tracking-tight">PDF de Alta Fidelidad en 6s</h4>
             </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PropertyForm;
