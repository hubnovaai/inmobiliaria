import React from 'react';
import { useNavigate } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';

const Properties: React.FC = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch('/api/propiedad/lista')
      .then(res => res.json())
      .then(data => {
        setProperties(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 pb-32 animate-fade-in font-sans">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-950 tracking-tighter">Gestión de Activos</h1>
          <p className="text-slate-400 font-bold mt-2">Control centralizado del catálogo de <span className="text-primary-600">Ramírez Sandi.</span></p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <div className="flex-1 md:w-64 relative group">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-hover:text-primary-600 transition-colors">🔍</span>
              <input type="text" placeholder="Buscar por código..." className="w-full bg-slate-50 border-none rounded-2xl px-14 py-4 font-bold text-sm outline-none focus:ring-4 focus:ring-primary-600/5 transition-all" />
           </div>
           <button className="bg-slate-950 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-primary-600 hover:text-slate-950 transition-all active:scale-95">Filtrar</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
           <div className="col-span-full py-20 text-center animate-pulse">
              <span className="text-4xl">💎</span>
              <p className="text-slate-400 font-bold mt-4 uppercase tracking-[0.4em]">Sincronizando Portafolio...</p>
           </div>
        ) : properties.map((prop, i) => (
          <div key={i} className="group relative">
             <PropertyCard 
               {...prop} 
               title={prop.tipo_propiedad + ' en ' + prop.distrito}
               image={prop.portada || '/assets/villa.png'}
               price={prop.precio_usd || prop.precio_crc}
               location={prop.provincia + ', ' + prop.canton}
               status={prop.status || 'ACTIVA'}
               features={[prop.habitaciones + ' Hab', prop.banos + ' B', prop.area_construccion + ' m²']}
             />
             {/* Admin Overlay Actions */}
             <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0 z-20">
                <button onClick={() => alert('Generando PDF Maestro... (Próximamente)')} title="Descargar PDF" className="w-10 h-10 bg-white shadow-2xl rounded-xl flex items-center justify-center text-lg hover:bg-primary-600 hover:text-slate-950 transition-all">📄</button>
                <button onClick={() => alert('Creando Narrativa para RRSS con AI... (Próximamente)')} title="Generar Post RRSS" className="w-10 h-10 bg-white shadow-2xl rounded-xl flex items-center justify-center text-lg hover:bg-primary-600 hover:text-slate-950 transition-all">📱</button>
                <button onClick={() => navigate(`/admin/propiedad/editar/${prop.id}`)} title="Editar" className="w-10 h-10 bg-white shadow-2xl rounded-xl flex items-center justify-center text-lg hover:bg-primary-600 hover:text-slate-950 transition-all">✏️</button>
                <button onClick={() => confirm('¿Está seguro de eliminar este activo de la cartera?') && alert('Eliminando...')} title="Eliminar" className="w-10 h-10 bg-rose-500 text-white shadow-2xl rounded-xl flex items-center justify-center text-lg hover:bg-rose-600 transition-all">🗑️</button>
             </div>
             {/* Status Badge */}
             <div className="absolute top-4 left-4 z-20">
                <span className="bg-slate-950 text-primary-600 px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest shadow-2xl border border-primary-600/20">Activo</span>
             </div>
          </div>
        ))}

        {/* Add Button Inside Grid */}
        <div className="aspect-[4/5] md:aspect-auto rounded-[48px] border-4 border-dashed border-slate-50 flex flex-col items-center justify-center p-12 group hover:border-primary-600/20 hover:bg-primary-600/5 transition-all cursor-pointer">
           <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">✨</div>
           <p className="font-black text-slate-300 uppercase text-xs tracking-[0.3em] text-center">Incorporar Nuevo Activo Élite</p>
        </div>
      </div>
    </div>
  );
};

export default Properties;
