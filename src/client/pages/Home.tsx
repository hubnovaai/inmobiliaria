import React from 'react';

const Home: React.FC = () => {

  return (
    <div className="bg-white min-h-screen font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-slate-950">
           <img 
             src="/assets/villa.png" 
             className="w-full h-full object-cover opacity-40 filter grayscale scale-110 hover:scale-100 transition-transform duration-[10s]" 
             alt="Hero" 
             onError={(e) => {
               const target = e.target as HTMLImageElement;
               target.onerror = null; 
               target.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop';
               target.className += ' opacity-20';
             }}
           />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-white" />
        
         <div className="relative z-10 text-center px-4 max-w-4xl">
           <span className="text-primary-600 font-black text-[9px] md:text-xs uppercase tracking-[0.6em] mb-4 md:mb-6 block animate-fade-in-up">Costa Rica Luxury Real Estate</span>
           <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-6 md:mb-8 animate-fade-in-up delay-100">
             Encuentre su <br /> 
             <span className="text-primary-600 italic font-serif">Legado Inmobiliario.</span>
           </h1>
           <p className="text-slate-300 font-bold text-lg md:text-xl max-w-2xl mx-auto opacity-70 animate-fade-in-up delay-200">
             Bienes Raíces Ramírez Sandi: Curaduría de los activos más exclusivos de la región.
           </p>
        </div>
      </section>

      {/* Quienes Somos (Experience / Brand Section) */}
      <section id="quienes-somos" className="py-40 bg-white relative overflow-hidden">
         <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 opacity-50" />
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
               <div className="aspect-square rounded-[64px] overflow-hidden shadow-2xl rotate-2">
                  <img 
                    src="/assets/residencia.png" 
                    className="w-full h-full object-cover grayscale" 
                    alt="Experience" 
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop';
                    }}
                  />
               </div>
               <div className="absolute -bottom-10 -right-10 bg-slate-950 text-white p-12 rounded-[48px] shadow-2xl border border-primary-600/20 max-w-xs md:-rotate-2">
                  <span className="text-primary-600 text-5xl font-serif block mb-4">“</span>
                  <p className="font-bold text-lg leading-relaxed italic">No vendemos metros cuadrados, aseguramos herencias arquitectónicas para las próximas generaciones.</p>
                  <p className="mt-6 text-[10px] font-black uppercase tracking-widest opacity-40">Ramírez Sandi CEO</p>
               </div>
            </div>
            <div className="space-y-10">
               <span className="text-[10px] font-black text-primary-600 uppercase tracking-[0.4em] mb-4 block">Nuestra Promesa</span>
               <h2 className="text-5xl md:text-7xl font-black text-slate-950 tracking-tighter leading-none">Excelencia en cada <br /> <span className="text-primary-600 italic font-serif">transacción.</span></h2>
               <p className="text-slate-400 font-bold text-lg leading-relaxed max-w-lg">
                  Nuestra firma se especializa en activos que trascienden lo ordinario. Cada propiedad en nuestro portafolio ha pasado por un riguroso proceso de auditoría estética y legal.
               </p>
               <div className="grid grid-cols-2 gap-10 pt-10">
                  <div>
                     <h4 className="text-5xl font-black text-slate-950 mb-2">+15</h4>
                     <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Años de Liderazgo</p>
                  </div>
                  <div>
                     <h4 className="text-5xl font-black text-slate-950 mb-2">500+</h4>
                     <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Activos Vendidos</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Footer Branding */}
      <footer className="bg-slate-950 py-32 px-6 text-white border-t border-primary-600/10">
         <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-[20px] bg-white flex items-center justify-center text-slate-950 text-xl font-black mb-8 shadow-2xl">RS</div>
            <h3 className="text-2xl font-black tracking-tighter mb-4">Bienes Raíces <span className="text-primary-600 italic font-serif">Ramírez Sandi</span></h3>
            <p className="text-slate-500 font-bold max-w-md mx-auto mb-12">Liderazgo y exclusividad en el mercado inmobiliario de Costa Rica. Gestión de activos de ultra-lujo.</p>
            <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
               <span className="hover:text-primary-600 transition-colors cursor-pointer">Instagram</span>
               <span className="hover:text-primary-600 transition-colors cursor-pointer">LinkedIn</span>
               <span className="hover:text-primary-600 transition-colors cursor-pointer">Newsletter</span>
            </div>
            <div className="mt-20 pt-10 border-t border-white/5 w-full text-[9px] font-bold text-slate-700 uppercase tracking-widest">
               © 2026 Ramírez Sandi Group. All rights reserved.
            </div>
         </div>
      </footer>
    </div>
  );
};

export default Home;
