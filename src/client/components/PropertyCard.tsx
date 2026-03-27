import React from 'react';
import { useNavigate } from 'react-router-dom';

interface PropertyCardProps {
  id: string;
  title: string;
  price: string;
  location: string;
  image: string;
  status: 'ACTIVA' | 'PENDIENTE' | 'VENDIDA';
  features: string[];
}

const PropertyCard: React.FC<PropertyCardProps> = ({ id, title, price, location, image, status, features }) => {
  const navigate = useNavigate();
  
  const statusLabels: Record<string, string> = {
    ACTIVA: 'DISPONIBLE',
    PENDIENTE: 'EN NEGOCIACIÓN',
    VENDIDA: 'ADQUIRIDA',
  };

  const statusColors: Record<string, string> = {
    ACTIVA: 'bg-primary-500 text-black shadow-[0_0_20px_rgba(212,175,55,0.3)]',
    PENDIENTE: 'bg-slate-800 text-primary-500 border border-primary-500/20',
    VENDIDA: 'bg-black text-slate-700 border border-white/5',
  };

  return (
    <div 
      className="glass-gold overflow-hidden rounded-[40px] border border-white/5 transition-all duration-700 group relative shadow-3xl bg-black/40 backdrop-blur-3xl hover:border-primary-500/30 cursor-pointer"
      onClick={() => navigate(`/propiedad/${id || 'test'}`)}
    >
      {/* 4K Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={image || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1000&auto=format&fit=crop'} 
          className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0 filter brightness-90 group-hover:brightness-100"
          alt={title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
        
        {/* Status Tag */}
        <div className="absolute top-8 left-8 z-20">
           <span className={`${statusColors[status] || statusColors.ACTIVA} px-5 py-2 rounded-[14px] text-[9px] font-black uppercase tracking-[0.4em] inline-block backdrop-blur-md`}>
              {statusLabels[status] || 'DISPONIBLE'}
           </span>
        </div>

        {/* Price & Title Overlay */}
        <div className="absolute bottom-10 inset-x-10 z-20">
           <h3 className="text-3xl font-black text-white tracking-tighter leading-tight mb-3 group-hover:text-primary-500 transition-colors">{title}</h3>
           <div className="flex items-baseline gap-3">
              <span className="text-primary-500 font-black text-3xl tracking-tight font-serif italic">{price}</span>
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">Inversión</span>
           </div>
        </div>
      </div>

      {/* Details Bar */}
      <div className="p-10 space-y-8 bg-black/20">
         <div className="flex justify-between items-center border-b border-white/5 pb-8">
            <div className="flex gap-8">
               {features?.map((f, i) => (
                 <div key={i} className="flex flex-col gap-1">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600">Rasgo</span>
                    <span className="text-[11px] font-black text-white uppercase tracking-wider">{f}</span>
                 </div>
               ))}
            </div>
         </div>
         <div className="flex justify-between items-center pt-2">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-[14px] bg-white/5 border border-white/5 flex items-center justify-center text-lg shadow-2xl">📍</div>
               <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">{location}</span>
            </div>
            <button className="text-primary-500 font-black text-[10px] uppercase tracking-[0.5em] hover:text-white transition-all transform group-hover:translate-x-2">
               Explorar Activo →
            </button>
         </div>
      </div>
    </div>
  );
};

export default PropertyCard;
