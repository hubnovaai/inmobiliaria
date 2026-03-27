import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { getProperties } from '../services/api';

const Properties: React.FC = () => {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProperties();
        setProperties(data);
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="animate-fade-in font-sans text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-6">
        <div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-[0.9]">
            Portafolio <br /><span className="text-primary-500 italic font-serif tracking-tight">VIP CR.</span>
          </h1>
          <p className="text-slate-500 font-bold text-base mt-3">Control maestro del catálogo de{' '}
            <span className="text-white">Ramírez Sandi Group.</span>
          </p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="flex-1 sm:w-72 relative group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-hover:text-primary-500 transition-colors">🔍</span>
            <input
              type="text"
              placeholder="Buscar activo..."
              className="w-full bg-white/5 border border-white/5 rounded-[20px] px-10 py-4 font-bold text-sm outline-none focus:ring-4 focus:ring-primary-500/10 transition-all text-white placeholder:text-slate-700"
            />
          </div>
          <button className="bg-primary-500 text-black px-6 py-4 rounded-[20px] font-black text-xs uppercase tracking-widest hover:bg-white transition-all">
            + Nuevo
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
        {loading ? (
          <div className="col-span-full py-32 text-center animate-pulse">
            <div className="w-16 h-16 rounded-full border-2 border-primary-500/20 border-t-primary-500 animate-spin mx-auto mb-8" />
            <p className="text-primary-500 font-black uppercase tracking-[0.6em] text-xs">Sincronizando Libro Maestro...</p>
          </div>
        ) : properties.map((prop, i) => (
          <div key={i} className="group relative">
            <PropertyCard
              {...prop}
              title={prop.tipo_propiedad + ' en ' + prop.distrito}
              image={prop.portada || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=600&auto=format&fit=crop'}
              price={prop.precio_usd || prop.precio_crc}
              location={prop.provincia + ', ' + prop.canton}
              status={prop.status || 'ACTIVA'}
              features={[prop.habitaciones + ' HAB', prop.banos + ' B', prop.area_construccion + ' m²']}
            />
            {/* Admin overlay */}
            <div className="absolute top-4 right-4 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 z-30">
              <button 
                onClick={() => window.open(`http://localhost:3000/api/propiedad/pdf/${prop.id || i}`, '_blank')} 
                title="Dossier PDF Signature" 
                className="w-10 h-10 glass-gold rounded-2xl flex items-center justify-center text-lg hover:bg-primary-500 hover:text-black transition-all border border-primary-500/20 shadow-xl"
              >
                📄
              </button>
              <button onClick={() => alert('AI Marketing content...')} title="AI" className="w-10 h-10 glass-gold rounded-2xl flex items-center justify-center text-lg hover:bg-primary-500 hover:text-black transition-all border border-primary-500/20">📱</button>
              <button onClick={() => navigate(`/admin/property/edit/${prop.id}`)} title="Editar" className="w-10 h-10 glass-gold rounded-2xl flex items-center justify-center text-lg hover:bg-primary-500 hover:text-black transition-all border border-primary-500/20">✏️</button>
              <button onClick={() => confirm('¿Desvincular activo?') && alert('Eliminando...')} className="w-10 h-10 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-2xl flex items-center justify-center text-lg hover:bg-rose-500 hover:text-white transition-all">🗑️</button>
            </div>
          </div>
        ))}

        {/* Add new */}
        <div
          onClick={() => navigate('/admin/property/new')}
          className="min-h-[320px] rounded-[48px] border-2 border-dashed border-white/5 flex flex-col items-center justify-center p-10 group hover:border-primary-500/30 hover:bg-white/5 transition-all cursor-pointer"
        >
          <div className="w-20 h-20 rounded-[24px] bg-white/5 border border-white/5 flex items-center justify-center text-4xl mb-6 group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-black transition-all duration-700">✨</div>
          <p className="font-black text-slate-600 uppercase text-xs tracking-[0.5em] text-center group-hover:text-white transition-colors">Vincular Nuevo<br />Patrimonio Élite</p>
        </div>
      </div>
    </div>
  );
};

export default Properties;
