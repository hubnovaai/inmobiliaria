import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const PropertyDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const property = {
    title: 'Residencia Amanecer Escazú',
    price: '$3.85M',
    location: 'Jaboncillos, Escazú, San José',
    beds: 5,
    baths: 6.5,
    area: '1,250 m²',
    description: 'Una obra maestra arquitectónica que redefine el lujo living en el corazón de Escazú. Diseñada para capturar las vistas panorámicas del Valle Central mientras ofrece una privacidad absoluta.',
    amenities: ['Cava de Vinos Privada', 'Gimnasio de Alto Rendimiento', 'Piscina Infinita', 'Seguridad Diplomática', 'Domótica Total', 'Cine Privado'],
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600&auto=format&fit=crop'
  };

  return (
    <div className="bg-slate-950 min-h-screen font-sans animate-fade-in text-white">
      {/* Hero */}
      <div className="h-[55vh] md:h-[75vh] relative overflow-hidden">
        <div className="absolute inset-0 bg-black group">
          <img
            src={property.image}
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[20s]"
            alt={property.title}
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-5 md:p-20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8">
            <div>
              <span className="bg-primary-500 text-black px-5 py-2 rounded-[16px] text-[10px] font-black tracking-[0.4em] uppercase mb-5 inline-block">Activo Signature RS</span>
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.85] mb-4">{property.title}</h1>
              <p className="text-base md:text-2xl font-bold text-slate-500 italic font-serif">{property.location}</p>
            </div>
            {/* Price card — stacks below on mobile */}
            <div className="glass-gold p-8 md:p-12 rounded-[40px] text-center shadow-xl border border-white/5 w-full md:w-auto md:min-w-[300px] bg-black/50 backdrop-blur-xl">
              <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.6em] mb-4 block opacity-60">Inversión Élite</span>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6">{property.price}</h2>
              <button className="w-full bg-primary-500 text-black font-black py-5 rounded-[24px] uppercase tracking-[0.4em] text-[10px] hover:bg-white transition-all active:scale-95">
                Solicitar Dossier 📑
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-24">
        <div className="lg:col-span-8 space-y-16">
          {/* Features */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 border-b border-white/5 pb-12">
            {[
              { l: 'Habitaciones', v: property.beds, i: '🛏️' },
              { l: 'Baños', v: property.baths, i: '🛀' },
              { l: 'Metraje', v: property.area, i: '📏' },
              { l: 'Arquitectura', v: 'Modernista', i: '🏛️' }
            ].map((f, i) => (
              <div key={i} className="flex flex-col gap-3">
                <span className="text-3xl">{f.i}</span>
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-600">{f.l}</span>
                <span className="font-black text-white text-2xl md:text-3xl tracking-tighter">{f.v}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="space-y-6">
            <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-none">
              Sobre el <span className="text-primary-500 italic font-serif">Activo Patrimonial.</span>
            </h3>
            <p className="text-lg md:text-2xl text-slate-500 font-bold leading-relaxed">{property.description}</p>
          </div>

          {/* Amenities */}
          <div className="space-y-8">
            <h3 className="text-3xl md:text-4xl font-black text-white tracking-tighter">Detalles de Exclusividad</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {property.amenities.map((a, i) => (
                <div key={i} className="flex items-center gap-4 p-5 rounded-[24px] bg-white/5 border border-white/5 group hover:border-primary-500 transition-all">
                  <span className="w-3 h-3 rounded-full bg-primary-500 flex-shrink-0" />
                  <span className="font-black text-[11px] uppercase tracking-[0.4em] text-slate-500 group-hover:text-white transition-colors">{a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar contact */}
        <div className="lg:col-span-4">
          <div className="glass-gold p-8 md:p-12 rounded-[40px] border border-white/5 lg:sticky lg:top-10 shadow-xl bg-black/30 backdrop-blur-2xl">
            <div className="text-center mb-8">
              <div className="w-20 h-20 rounded-full bg-white/5 mx-auto mb-6 border border-white/10 flex items-center justify-center text-3xl">👤</div>
              <h4 className="text-2xl font-black text-white tracking-tighter italic font-serif">Asesor RS de Autor</h4>
              <p className="text-[10px] font-black text-primary-500 uppercase tracking-[0.5em] mt-2">Curaduría de Activos VIP</p>
            </div>
            <div className="space-y-4">
              <input type="text" placeholder="Nombre completo" className="w-full bg-white/5 border border-white/5 rounded-[20px] px-8 py-5 font-bold text-base text-white placeholder:text-slate-700 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all" />
              <input type="email" placeholder="Correo electrónico" className="w-full bg-white/5 border border-white/5 rounded-[20px] px-8 py-5 font-bold text-base text-white placeholder:text-slate-700 focus:ring-4 focus:ring-primary-500/10 outline-none transition-all" />
              <button className="w-full bg-primary-500 text-black font-black py-5 rounded-[24px] uppercase tracking-[0.4em] text-[10px] hover:bg-white transition-all active:scale-95 mb-4">
                Coordinar Visita Privada
              </button>
              <button 
                onClick={() => window.open(`http://localhost:3000/api/propiedad/pdf/${id}`, '_blank')}
                className="w-full bg-white/5 border border-primary-500/20 text-primary-500 font-black py-4 rounded-[20px] uppercase tracking-[0.3em] text-[9px] hover:bg-primary-500/10 transition-all flex items-center justify-center gap-2"
              >
                <span>📄</span> Descargar Dossier Signature
              </button>
            </div>
            <div className="mt-10 text-center">
              <span className="text-[9px] font-black text-slate-700 uppercase tracking-[0.8em]">Protocolo de Discreción RS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
