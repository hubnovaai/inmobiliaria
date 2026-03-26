import React from 'react';
import { useParams, Link } from 'react-router-dom';

const PropertyDetails: React.FC = () => {
  const { id } = useParams();

  // Mock property data
  const property = {
    title: "Penthouse RS SkyView",
    price: "$1,200,000",
    location: "Escazú Centro, San José",
    beds: 3,
    baths: 3.5,
    area: "350 m²",
    image: "/assets/penthouse.png",
    description: "Una joya arquitectónica suspendida sobre el valle central. Este penthouse redefine el lujo urbano con acabados en mármol italiano, ventanales de piso a techo y una terraza privada de 100 m² con vista de 360 grados.",
    amenities: ["Seguridad 24/7", "Piscina Infinite", "Gimnasio", "Azotea", "Elevador con Clave"]
  };

  return (
    <div className="bg-white min-h-screen font-sans animate-fade-in">
      {/* Gallery / Hero */}
      <div className="h-[60vh] md:h-[70vh] relative">
         <div className="absolute inset-0 bg-slate-900">
            <img src={property.image} className="w-full h-full object-cover opacity-80" alt={property.title} />
         </div>
         <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/40 to-transparent p-6 md:p-20">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-10">
               <div>
                  <span className="bg-primary-600 text-slate-950 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase mb-6 inline-block shadow-2xl">Activo Signature RS</span>
                  <h1 className="text-5xl md:text-7xl font-black text-slate-950 tracking-tighter leading-none mb-4">{property.title}</h1>
                  <p className="text-lg md:text-2xl font-bold text-slate-400">{property.location}</p>
               </div>
               <div className="bg-slate-950 p-8 md:p-12 rounded-[48px] text-center shadow-2xl border border-primary-600/10 min-w-[300px] mb-[-40px] md:mb-0 relative z-20">
                  <span className="text-[10px] font-black text-primary-600 uppercase tracking-[0.4em] mb-4 block">Precio Elite</span>
                  <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter">{property.price}</h2>
                  <button className="w-full mt-10 bg-primary-600 text-slate-950 font-black py-5 rounded-[24px] uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl shadow-primary-600/20 active:scale-95">Solicitar Dosier 📑</button>
               </div>
            </div>
         </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-32 grid grid-cols-1 lg:grid-cols-12 gap-20">
         <div className="lg:col-span-8 space-y-20">
            {/* Features Bar */}
            <div className="flex flex-wrap gap-10 border-b border-slate-50 pb-12">
               {[
                 { l: 'Habitaciones', v: property.beds, i: '🛏️' },
                 { l: 'Baños', v: property.baths, i: '🛀' },
                 { l: 'Metraje', v: property.area, i: '📏' },
                 { l: 'Estilo', v: 'Modern', i: '🏛️' }
               ].map((f, i) => (
                 <div key={i} className="flex flex-col gap-2">
                    <span className="text-2xl">{f.i}</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">{f.l}</span>
                    <span className="font-black text-slate-950 text-xl tracking-tight">{f.v}</span>
                 </div>
               ))}
            </div>

            {/* Description */}
            <div className="space-y-8">
               <h3 className="text-3xl font-black text-slate-950 tracking-tighter">Sobre la Propiedad</h3>
               <p className="text-xl text-slate-500 font-bold leading-relaxed max-w-3xl">{property.description}</p>
            </div>

            {/* Amenities Grid */}
            <div className="space-y-10">
               <h3 className="text-3xl font-black text-slate-950 tracking-tighter">Amenidades & Servicios</h3>
               <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {property.amenities.map((a, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 rounded-[24px] bg-slate-50 border border-slate-100 group hover:border-primary-600 transition-all">
                       <span className="w-2 h-2 rounded-full bg-primary-600"></span>
                       <span className="font-black text-[10px] uppercase tracking-widest text-slate-600">{a}</span>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         {/* Sidebar / Concierge */}
         <div className="lg:col-span-4">
            <div className="bg-slate-50 p-10 rounded-[48px] border border-slate-100 sticky top-32">
               <div className="text-center mb-10">
                  <div className="w-20 h-20 rounded-full bg-slate-200 mx-auto mb-6 border-4 border-white shadow-xl overflow-hidden grayscale">
                     <img src="/assets/avatar.png" className="w-full h-full object-cover" alt="Agent" />
                  </div>
                  <h4 className="text-xl font-black text-slate-950 tracking-tight">Especialista RS</h4>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-2">Agente de Cierre Directo</p>
               </div>
               <div className="space-y-4">
                  <input type="text" placeholder="Su Nombre" className="w-full bg-white border-none rounded-[20px] px-6 py-4 font-bold text-sm shadow-sm" />
                  <input type="email" placeholder="Correo Electrónico" className="w-full bg-white border-none rounded-[20px] px-6 py-4 font-bold text-sm shadow-sm" />
                  <button className="w-full bg-slate-950 text-white font-black py-5 rounded-[24px] uppercase tracking-widest text-xs hover:bg-primary-600 hover:text-slate-950 transition-all shadow-xl">Programar Visita Privada</button>
               </div>
               <div className="mt-8 text-center">
                  <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Atención Exclusiva 24/7</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
