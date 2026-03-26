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
  const statusColors = {
    ACTIVA: 'bg-emerald-500 text-white',
    PENDIENTE: 'bg-primary-600 text-white',
    VENDIDA: 'bg-rose-500 text-white',
  };

  return (
    <div className="glass rounded-[40px] overflow-hidden group hover:shadow-2xl transition-all duration-500 border border-slate-100/50 bg-white/40 mb-2">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={title} />
        <div className={`absolute top-6 left-6 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest shadow-xl ${statusColors[status]}`}>
          {status}
        </div>
      </div>
      <div className="p-8">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h3>
          <div className="text-right">
            <span className="text-2xl font-black text-primary-600">${price}</span>
            <span className="text-[10px] block font-black text-slate-300 uppercase tracking-widest leading-none mt-1">USD</span>
          </div>
        </div>
        <p className="text-slate-400 text-sm font-bold flex items-center gap-2 mb-6">
          <span className="text-base">📍</span> {location}
        </p>
        <div className="flex gap-6 border-t border-slate-50 pt-6 mt-4 text-slate-500 font-bold text-xs uppercase tracking-widest">
          {features?.map((f, i) => <span key={i} className="flex items-center gap-2">{f}</span>)}
        </div>
        <div className="mt-8 flex gap-3">
          <button 
            onClick={() => navigate(`/propiedad/${id}`)}
            className="flex-1 bg-primary-600 text-white font-black py-4 rounded-3xl hover:bg-primary-700 transition-all shadow-xl shadow-primary-500/20 active:scale-[0.97]"
          >
            Ver Detalles
          </button>
          <button 
            onClick={() => navigate(`/admin/propiedad/editar/${id}`)}
            className="p-4 bg-slate-50 rounded-3xl text-slate-400 hover:bg-slate-100 transition-all active:scale-[0.97]"
          >
            ✏️
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
