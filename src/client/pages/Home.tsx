import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { PROPERTY_TYPES, OPERATION_TYPES } from '../constants/propertyConstants';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [operation, setOperation] = useState<'Venta' | 'Alquiler'>('Venta');
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (selectedType) params.set('tipo', selectedType);
    params.set('operacion', operation);
    navigate(`/propiedades?${params.toString()}`);
  };

  return (
    <div className="min-h-screen font-sans overflow-x-hidden text-white bg-slate-950">
      {/* Hero */}
      <section className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <img
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop"
            className="w-full h-full object-cover opacity-40 filter brightness-75 scale-105 hover:scale-100 transition-transform duration-[20s] ease-out"
            alt="Residencia de Lujo 4K"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-black/60" />

        {/* Headline content */}
        <div className="relative z-10 text-center px-5 pt-28 md:pt-36">
          <div className="flex justify-center mb-8 animate-fade-in">
            <div className="h-px w-12 md:w-20 bg-primary-500/30 self-center" />
            <span className="mx-4 md:mx-8 text-primary-500 font-extrabold text-[10px] uppercase tracking-[0.8em] md:tracking-[1.2em]">Inmobiliaria de Autor</span>
            <div className="h-px w-12 md:w-20 bg-primary-500/30 self-center" />
          </div>
          <h1 className="text-6xl sm:text-8xl md:text-[11rem] font-black text-white tracking-tighter leading-[0.75] mb-8 md:mb-12 animate-fade-in">
            RS <br />
            <span className="text-primary-500 italic font-serif tracking-tighter">Legado.</span>
          </h1>
          <p className="text-slate-400 font-medium text-lg md:text-2xl max-w-2xl mx-auto animate-fade-in leading-relaxed">
            Bienes Raíces <span className="text-white font-black">Ramírez Sandi</span>
          </p>
          <p className="mt-4 text-white font-black text-xl md:text-2xl italic font-serif tracking-tight animate-fade-in">
            ¡Comprometidos con la Excelencia!
          </p>
        </div>

        {/* ── BUSCADOR ───────────────────────────────────────── */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-8 pb-0 mt-12">
          <div className="glass-gold rounded-t-[40px] border border-white/10 border-b-0 p-6 md:p-10 backdrop-blur-2xl bg-black/60 shadow-[0_-20px_80px_rgba(0,0,0,0.6)]">

            {/* Venta / Alquiler toggle */}
            <div className="flex items-center gap-2 mb-6">
              {OPERATION_TYPES.map(op => (
                <button
                  key={op}
                  onClick={() => setOperation(op)}
                  className={`px-8 py-3 rounded-[14px] font-black text-[11px] uppercase tracking-[0.5em] transition-all ${
                    operation === op
                      ? 'bg-primary-500 text-black shadow-lg shadow-primary-500/20'
                      : 'bg-white/5 text-slate-500 border border-white/5 hover:text-white'
                  }`}
                >
                  {op}
                </button>
              ))}
              <span className="ml-auto hidden sm:block text-[9px] font-black uppercase tracking-[0.6em] text-slate-700">
                Seleccione tipo y busque
              </span>
            </div>

            {/* Property type pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {PROPERTY_TYPES.map(type => (
                <button
                  key={type}
                  onClick={() => setSelectedType(prev => prev === type ? null : type)}
                  className={`px-5 py-2.5 rounded-full font-black text-[10px] uppercase tracking-[0.3em] transition-all border ${
                    selectedType === type
                      ? 'bg-primary-500 text-black border-primary-500 shadow-lg shadow-primary-500/20'
                      : 'bg-white/5 border-white/5 text-slate-500 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Search bar */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 group">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-hover:text-primary-500 transition-colors">🔍</span>
                <input
                  type="text"
                  placeholder="Buscar por zona, provincia o código..."
                  className="w-full bg-white/5 border border-white/5 rounded-[18px] pl-12 pr-6 py-5 font-bold text-sm text-white placeholder:text-slate-700 outline-none focus:border-primary-500/40 focus:ring-4 focus:ring-primary-500/10 transition-all"
                />
              </div>
              <button
                onClick={handleSearch}
                className="w-full sm:w-auto px-10 py-5 bg-primary-500 text-black rounded-[18px] font-black text-[11px] uppercase tracking-[0.5em] hover:bg-white transition-all active:scale-95 shadow-xl shadow-primary-500/10 flex-shrink-0"
              >
                Buscar Activos
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quienes Somos */}
      <section id="quienes-somos" className="py-24 md:py-48 relative overflow-hidden bg-black">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(212,175,55,0.06)_0%,transparent_100%)]" />
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center">
          {/* Image col */}
          <div className="relative">
            <div className="aspect-[4/5] md:aspect-[4/6] rounded-[24px] md:rounded-[32px] overflow-hidden shadow-2xl border border-white/5 md:rotate-[-2deg] hover:rotate-0 transition-all duration-1000">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
                className="w-full h-full object-cover filter contrast-125 brightness-75 hover:brightness-100 transition-all duration-1000"
                alt="Interiorismo de Lujo 4K"
              />
            </div>
            {/* Quote overlay — hidden on very small screens */}
            <div className="hidden sm:block absolute -bottom-12 -right-4 md:-bottom-20 md:-right-12 glass-gold p-8 md:p-12 rounded-[36px] md:rounded-[56px] shadow-xl border border-primary-500/20 max-w-xs backdrop-blur-xl md:rotate-[3deg]">
              <span className="text-primary-500 text-5xl md:text-7xl font-serif block mb-4 md:mb-8">"</span>
              <p className="font-bold text-base md:text-xl leading-relaxed italic text-white/95">Custodiamos el legado inmobiliario de las familias más influyentes de la región.</p>
              <div className="mt-8 flex items-center gap-4 md:gap-8">
                <div className="w-10 md:w-16 h-px bg-primary-500" />
                <p className="text-[10px] font-black uppercase tracking-[0.5em] md:tracking-[0.7em] text-primary-500">Dirección RS</p>
              </div>
            </div>
          </div>

          {/* Text col */}
          <div className="space-y-10 md:space-y-16 relative mt-8 sm:mt-16 lg:mt-0">
            <div className="space-y-4 md:space-y-8">
              <span className="text-[11px] font-black text-primary-500 uppercase tracking-[0.7em] md:tracking-[0.9em] block border-l-4 border-primary-500 pl-5 md:pl-8">Nuestra Estirpe</span>
              <h2 className="text-5xl sm:text-7xl md:text-[9rem] font-black text-white tracking-tighter leading-[0.85]">
                Elegancia <br /> <span className="text-primary-500 italic font-serif tracking-tight">Soberana.</span>
              </h2>
            </div>

            <p className="text-slate-400 font-medium text-lg md:text-xl leading-relaxed">
              En <span className="text-white font-black">Ramírez Sandí Bienes Raíces</span>, no solo gestionamos propiedades; materializamos legados. Somos un equipo de élite, rigurosamente capacitado para brindar asesoría de alto impacto en la compra, venta y arrendamiento de activos inmobiliarios.
            </p>
            <p className="text-slate-500 font-medium text-base md:text-lg leading-relaxed">
              Creemos que la excelencia es el camino, por ello aplicamos un estándar de servicio superior, diseñado para convertir cada visión en una realidad tangible y rentable. Con más de <span className="text-white font-black">5 años de experiencia</span> consolidando patrimonios, estamos listos para asesorarle al más alto nivel.
            </p>

            <div className="grid grid-cols-2 gap-8 md:gap-16 pt-4 border-t border-white/5">
              <div className="space-y-3">
                <h4 className="text-4xl md:text-5xl font-black text-white tracking-tighter">+5</h4>
                <p className="text-[10px] font-black text-primary-500 uppercase tracking-[0.5em]">Años de Experiencia</p>
              </div>
              <div className="space-y-3">
                <h4 className="text-4xl md:text-5xl font-black text-white tracking-tighter">VIP</h4>
                <p className="text-[10px] font-black text-primary-500 uppercase tracking-[0.5em]">Asesoría de Élite</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-24 md:py-40 px-5 text-white border-t border-white/5 relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[3px] bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          <div className="w-20 h-20 md:w-28 md:h-28 rounded-[28px] md:rounded-[36px] bg-primary-500 flex items-center justify-center text-black text-3xl md:text-4xl font-black mb-10 md:mb-16 shadow-[0_0_60px_rgba(212,175,55,0.4)]">RS</div>
          <h3 className="text-3xl md:text-5xl font-black tracking-tighter mb-6 leading-none italic font-serif text-primary-500">Bienes Raíces Ramírez Sandi</h3>
          <p className="text-slate-500 font-bold max-w-xl mx-auto mb-14 text-base md:text-xl leading-relaxed">
            La autoridad en activos de ultra-lujo en Costa Rica. Gestión discreta, estratégica y personalizada para el inversor global.
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-[11px] font-black uppercase tracking-[0.5em] md:tracking-[0.7em] text-slate-600">
            <span className="hover:text-primary-500 transition-all cursor-pointer">Instagram</span>
            <span className="hover:text-primary-500 transition-all cursor-pointer">LinkedIn</span>
            <span
              onClick={() => navigate('/login')}
              className="hover:text-primary-500 transition-all cursor-pointer border-l border-white/10 pl-8 ml-2"
            >Acceso Agentes 🗝️</span>
          </div>
          <div className="mt-16 pt-10 border-t border-white/5 w-full text-[10px] font-bold text-slate-800 uppercase tracking-[0.8em] md:tracking-[1.2em]">
            © 2026 Grupo Ramírez Sandi. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
