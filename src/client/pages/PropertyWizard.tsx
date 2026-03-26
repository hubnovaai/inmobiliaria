import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CR_GEOGRAPHY, LANGUAGES, PROPERTY_TYPES, OPERATIONS } from '../data/geography';

const steps = [
  { id: 1, title: 'Ubicación', icon: '📍' },
  { id: 2, title: 'Precio', icon: '💰' },
  { id: 3, title: 'Amenidades', icon: '✨' },
  { id: 4, title: 'Multimedia', icon: '🤖' },
  { id: 5, title: 'Revisión', icon: '✅' }
];

const AMENITIES = [
  "Piscina", "Jardín", "Terraza", "Gimnasio", "Seguridad 24/7", 
  "Elevador", "Cuarto de servicio", "Bodega", "Azotea", 
  "Área de Juegos", "Permite Mascotas", "Amueblado", "Aire Acondicionado"
];

const PropertyWizard: React.FC = () => {
  const { id } = useParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [currency, setCurrency] = useState('USD');
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    tipo: 'Casa Luxury',
    operacion: 'Venta Elite',
    idioma: 'Español',
    provincia: '',
    canton: '',
    distrito: '',
    direccion: '',
    precio_usd: '',
    precio_crc: '',
    habitaciones: '2',
    banos: '1',
    niveles: '1',
    area_construccion: '',
    area_terreno: '',
    parqueos: '1',
    hasPatio: false,
    hasJardin: false,
    descripcion_extra: ''
  });

  React.useEffect(() => {
    if (id) {
      fetch(`/api/propiedad/detalle/${id}`)
        .then(res => res.json())
        .then(data => {
          if (data.success !== false) {
            const p = data.property;
            setFormData({
              tipo: p.tipo_propiedad,
              operacion: p.operacion,
              idioma: p.idioma,
              provincia: p.provincia,
              canton: p.canton,
              distrito: p.distrito,
              direccion: p.direccion,
              precio_usd: p.precio_usd,
              precio_crc: p.precio_crc,
              habitaciones: p.habitaciones,
              banos: p.banos,
              niveles: p.niveles,
              area_construccion: p.area_construccion,
              area_terreno: p.area_terreno,
              parqueos: p.parqueos,
              hasPatio: p.has_patio,
              hasJardin: p.has_jardin,
              descripcion_extra: p.descripcion_extra
            });
            setSelectedAmenities(p.amenidades || []);
            setCurrency(p.currency || 'USD');
          }
        });
    }
  }, [id]);

  const [files, setFiles] = useState<{ cover: File | null; extra: File[] }>({ cover: null, extra: [] });

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  const handleFinish = async () => {
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(formData).forEach(([key, val]) => fd.append(key, val as any));
      fd.append('tipo_propiedad', formData.tipo);
      fd.append('operacion', formData.operacion);
      fd.append('amenidades', selectedAmenities.join(','));
      fd.append('currency', currency);
      fd.append('has_patio', formData.hasPatio.toString());
      fd.append('has_jardin', formData.hasJardin.toString());
      if (files.cover) fd.append('imagen_portada', files.cover);
      
      const endpoint = id ? `/api/propiedad/editar/${id}` : '/api/propiedad/procesar';
      const res = await fetch(endpoint, {
        method: 'POST',
        body: fd
      });
      const data = await res.json();
      if (data.success) {
        navigate('/propiedades');
      } else {
        alert('Error: ' + JSON.stringify(data.errors));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-24 pb-32 animate-fade-in font-sans">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-5xl font-black text-slate-950 tracking-tighter mb-4">Ramírez Sandi <span className="text-primary-600">—</span> Carga Elite</h2>
        <p className="text-slate-400 font-bold max-w-xl mx-auto px-4 text-sm md:text-base">Gestione sus activos con precisión milimétrica en una interfaz responsive premium.</p>
      </div>

      {/* Progress Bar Responsive */}
      <div className="flex justify-between items-center mb-16 md:mb-20 relative px-2 max-w-lg mx-auto">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-100 -translate-y-1/2 z-0" />
        <div 
          className="absolute top-1/2 left-0 h-px bg-primary-600 -translate-y-1/2 z-0 transition-all duration-700" 
          style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
        />
        {steps.map((step) => (
          <div key={step.id} className={`relative z-10 w-9 h-9 md:w-12 md:h-12 rounded-xl flex items-center justify-center text-sm md:text-lg transition-all duration-500 shadow-xl ${currentStep >= step.id ? 'bg-slate-950 text-primary-600 scale-110 shadow-primary-600/10' : 'bg-white text-slate-200 border border-slate-50'}`}>
             {step.icon}
          </div>
        ))}
      </div>

      <div className="glass p-6 md:p-14 rounded-[32px] md:rounded-[48px] border border-white/60 bg-white/40 shadow-2xl min-h-[500px] flex flex-col shadow-primary-600/5">
        {currentStep === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-fade-in">
             <div className="lg:col-span-6 space-y-10">
                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Tipo de Propiedad</label>
                      <select 
                        value={formData.tipo}
                        onChange={(e) => setFormData({...formData, tipo: e.target.value})}
                        className="w-full bg-slate-100/50 border-none rounded-[20px] px-6 py-5 font-black text-slate-700"
                      > 
                        {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t}</option>)} 
                      </select>
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Operación</label>
                      <select 
                        value={formData.operacion}
                        onChange={(e) => setFormData({...formData, operacion: e.target.value})}
                        className="w-full bg-slate-100/50 border-none rounded-[20px] px-6 py-5 font-black text-slate-700"
                      > 
                        {OPERATIONS.map(o => <option key={o} value={o}>{o}</option>)} 
                      </select>
                   </div>
                </div>
                <div className="space-y-3">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Idioma</label>
                   <div className="grid grid-cols-2 gap-3">
                      {LANGUAGES.slice(0, 2).map(lang => (
                        <button key={lang} onClick={() => setFormData({...formData, idioma: lang})} className={`py-4 rounded-[20px] font-black text-[10px] uppercase tracking-widest transition-all ${formData.idioma === lang ? 'bg-slate-950 text-primary-600' : 'bg-slate-50 text-slate-300'}`}>{lang}</button>
                      ))}
                   </div>
                </div>
                <div className="grid grid-cols-3 gap-3 md:gap-4">
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Provincia</label>
                      <select 
                        value={formData.provincia}
                        className="w-full bg-slate-100/50 border-none rounded-[20px] p-4 font-black text-[9px] md:text-xs text-slate-700" 
                        onChange={(e) => setFormData({...formData, provincia: e.target.value, canton: '', distrito: ''})}
                      >
                        <option value="">Prov...</option> {Object.keys(CR_GEOGRAPHY).map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Cantón</label>
                      <select 
                        value={formData.canton}
                        className="w-full bg-slate-100/50 border-none rounded-[20px] p-4 font-black text-[9px] md:text-xs text-slate-700" 
                        disabled={!formData.provincia} 
                        onChange={(e) => setFormData({...formData, canton: e.target.value, distrito: ''})}
                      >
                         <option value="">Cant...</option> {formData.provincia && Object.keys((CR_GEOGRAPHY as any)[formData.provincia]).map((c: string) => <option key={c} value={c}>{c}</option>)}
                      </select>
                   </div>
                   <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Distrito</label>
                      <select 
                        value={formData.distrito}
                        onChange={(e) => setFormData({...formData, distrito: e.target.value})}
                        className="w-full bg-slate-100/50 border-none rounded-[20px] p-4 font-black text-[9px] md:text-xs text-slate-700" 
                        disabled={!formData.canton}
                      >
                        <option value="">Dist...</option> {formData.canton && (CR_GEOGRAPHY as any)[formData.provincia][formData.canton].map((d: string) => <option key={d} value={d}>{d}</option>)}
                      </select>
                   </div>
                </div>
             </div>
             <div className="lg:col-span-6 space-y-6">
                 <div className="w-full h-48 md:h-64 rounded-[32px] bg-slate-950 border border-primary-600/10 flex items-center justify-center overflow-hidden relative group">
                    <img src="/assets/villa.png" className="w-full h-full object-cover opacity-10 grayscale" alt="Map" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                       <span className="text-4xl animate-bounce">📍</span>
                       <button className="mt-4 bg-primary-600 text-slate-950 px-4 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest">Ajustar PIN</button>
                    </div>
                 </div>
                 <div className="space-y-3">
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Dirección Exacta</label>
                   <input 
                     type="text" 
                     value={formData.direccion}
                     onChange={(e) => setFormData({...formData, direccion: e.target.value})}
                     placeholder="Ej: 200m Norte de..." 
                     className="w-full bg-slate-950 text-white border-none rounded-[24px] px-8 py-5 font-bold focus:ring-4 focus:ring-primary-600/20" 
                   />
                </div>
             </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-10 animate-fade-in flex-1">
             <div className="bg-slate-950 p-6 md:p-10 rounded-[32px] md:rounded-[40px] border border-primary-600/10 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                   <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-600 px-2">Precio & Moneda</label>
                      <div className="flex bg-white/5 rounded-[20px] p-1.5 border border-white/5">
                         <button onClick={() => setCurrency('USD')} className={`flex-1 py-3.5 rounded-xl font-black text-[11px] transition-all ${currency === 'USD' ? 'bg-primary-600 text-slate-950 shadow-lg' : 'text-slate-500 hover:text-white'}`}>USD ($)</button>
                         <button onClick={() => setCurrency('CRC')} className={`flex-1 py-3.5 rounded-xl font-black text-[11px] transition-all ${currency === 'CRC' ? 'bg-primary-600 text-slate-950 shadow-lg' : 'text-slate-500 hover:text-white'}`}>CRC (₡)</button>
                      </div>
                   </div>
                      <input 
                        type="text" 
                        placeholder="Precio de Salida" 
                        value={currency === 'USD' ? formData.precio_usd : formData.precio_crc}
                        onChange={(e) => setFormData({...formData, [currency === 'USD' ? 'precio_usd' : 'precio_crc']: e.target.value})}
                        className="w-full bg-white/5 border-none rounded-[24px] pl-14 pr-8 py-5 font-black text-2xl text-white outline-none focus:ring-4 focus:ring-primary-600/10 tracking-tighter" 
                      />
                </div>
             </div>

             <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Habitaciones', icon: '🛏️', key: 'habitaciones' },
                  { label: 'Baños', icon: '🛀', key: 'banos' },
                  { label: 'Niveles', icon: '🏢', key: 'niveles' },
                  { label: 'Parqueos', icon: '🚗', key: 'parqueos' },
                ].map((item, i) => (
                   <div key={i} className="glass p-5 rounded-[24px] text-center border-white/40 hover:bg-slate-950 group transition-all duration-300">
                      <span className="text-xl block mb-2">{item.icon}</span>
                      <label className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-1 block group-hover:text-primary-600">{item.label}</label>
                      <input 
                        type="number" 
                        value={(formData as any)[item.key]} 
                        onChange={(e) => setFormData({...formData, [item.key]: e.target.value})}
                        className="bg-transparent border-none w-full text-center font-black text-xl text-slate-800 group-hover:text-white focus:ring-0" 
                      />
                   </div>
                ))}
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 px-3">Área de Constr. (m²)</label>
                    <input type="text" value={formData.area_construccion} onChange={(e) => setFormData({...formData, area_construccion: e.target.value})} placeholder="0 m²" className="w-full bg-slate-100/50 border-none rounded-[20px] p-5 font-black text-slate-700 text-center md:text-left focus:ring-4 focus:ring-primary-600/5" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 px-3">Área de Terreno (m²)</label>
                    <input type="text" value={formData.area_terreno} onChange={(e) => setFormData({...formData, area_terreno: e.target.value})} placeholder="0 m²" className="w-full bg-slate-100/50 border-none rounded-[20px] p-5 font-black text-slate-700 text-center md:text-left focus:ring-4 focus:ring-primary-600/5" />
                  </div>
                </div>
                <div className="flex gap-4 items-end">
                   <button onClick={() => setFormData({...formData, hasPatio: !formData.hasPatio})} className={`flex-1 flex flex-col items-center justify-center gap-2 p-5 rounded-[24px] font-black text-[9px] uppercase tracking-[0.2em] transition-all border ${formData.hasPatio ? 'bg-slate-950 border-transparent text-primary-600 shadow-xl' : 'bg-white border-slate-100 text-slate-300'}`}>
                      <span className="text-xl">🏡</span> Patio
                   </button>
                   <button onClick={() => setFormData({...formData, hasJardin: !formData.hasJardin})} className={`flex-1 flex flex-col items-center justify-center gap-2 p-5 rounded-[24px] font-black text-[9px] uppercase tracking-[0.2em] transition-all border ${formData.hasJardin ? 'bg-slate-950 border-transparent text-primary-600 shadow-xl' : 'bg-white border-slate-100 text-slate-300'}`}>
                      <span className="text-xl">🌳</span> Jardín
                   </button>
                </div>
             </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-10 animate-fade-in flex-1">
             <div className="text-center mb-8">
                <span className="text-[10px] font-black text-primary-600 uppercase tracking-[0.5em]">Catálogo de Amenidades</span>
                <h3 className="text-3xl font-black text-slate-950 tracking-tighter mt-2">Seleccione los Atributos</h3>
             </div>
             
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {AMENITIES.map((amenity) => (
                  <button 
                    key={amenity}
                    onClick={() => toggleAmenity(amenity)}
                    className={`flex flex-col items-center justify-center p-6 rounded-[32px] border transition-all duration-300 group ${selectedAmenities.includes(amenity) ? 'bg-slate-950 border-transparent shadow-2xl' : 'bg-white border-slate-50 hover:border-primary-600 group'}`}
                  >
                    <span className={`text-2xl mb-3 transition-transform duration-500 ${selectedAmenities.includes(amenity) ? 'scale-125' : 'group-hover:scale-110'}`}>
                      {amenity === "Piscina" ? "🏊" : amenity === "Jardín" ? "🌳" : amenity === "Terraza" ? "🌇" : amenity === "Gimnasio" ? "🏋️" : amenity === "Seguridad 24/7" ? "👮" : amenity === "Elevador" ? "🛗" : amenity === "Cuarto de servicio" ? "🧺" : amenity === "Bodega" ? "📦" : amenity === "Azotea" ? "Roof" : amenity === "Área de Juegos" ? "🎠" : amenity === "Permite Mascotas" ? "🐾" : amenity === "Amueblado" ? "🛋️" : "❄️"}
                    </span>
                    <span className={`text-[9px] font-black uppercase tracking-widest transition-colors ${selectedAmenities.includes(amenity) ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
                      {amenity}
                    </span>
                  </button>
                ))}
             </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-10 animate-fade-in flex-1">
             <div className="bg-slate-950 p-8 md:p-14 rounded-[48px] text-white relative overflow-hidden group border border-primary-600/10">
                <div className="absolute top-0 right-0 w-80 h-80 bg-primary-600/5 blur-[120px] rounded-full -translate-y-40 translate-x-10" />
                <h3 className="text-xs font-black uppercase tracking-[0.4em] text-primary-600 mb-10 flex items-center gap-6 relative z-10">
                   Narrativa Ramírez Sandi AI <span className="w-16 h-px bg-primary-600/30"></span>
                </h3>
                <textarea 
                  rows={6} 
                  value={formData.descripcion_extra}
                  onChange={(e) => setFormData({...formData, descripcion_extra: e.target.value})}
                  placeholder="Inicie la descripción de su propiedad estrella..." 
                  className="w-full bg-white/5 border-none rounded-[32px] p-8 font-bold text-slate-200 placeholder:text-slate-800 outline-none focus:ring-8 focus:ring-primary-600/10 resize-none text-lg leading-relaxed relative z-10" 
                />
                <button className="mt-8 bg-primary-600 text-slate-950 px-10 py-4 rounded-[20px] font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-primary-600/20 active:scale-95 relative z-10 flex items-center gap-3">
                   🪄 Generar Ficha & Post RRSS
                </button>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                <div className="glass p-8 rounded-[40px] border-white/40 flex flex-col justify-between">
                   <div>
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-6">Marketing Especializado</h4>
                      <p className="text-slate-500 font-bold text-sm leading-relaxed">Nuestra IA creará automáticamente un Reel de Instagram y un carrusel de Facebook con los datos del activo.</p>
                   </div>
                   <div className="flex gap-3 mt-6">
                      <span className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer">📸</span>
                      <span className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer">🎥</span>
                      <span className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer">📄</span>
                   </div>
                </div>
                <label className="aspect-[4/5] md:aspect-auto border-2 border-dashed border-slate-100 rounded-[32px] flex flex-col items-center justify-center p-8 group hover:border-primary-600 transition-all cursor-pointer bg-slate-50/20">
                   <input type="file" className="hidden" onChange={(e) => setFiles({ ...files, cover: e.target.files?.[0] || null })} />
                   <span className="text-3xl mb-4 grayscale group-hover:grayscale-0 transition-transform duration-500">{files.cover ? '✅' : '📸'}</span>
                   <p className="font-black text-slate-300 uppercase text-[8px] tracking-[0.2em] text-center">
                     {files.cover ? files.cover.name : 'Subir Multimedia Principal'}
                   </p>
                </label>
             </div>
          </div>
        )}

        {currentStep === 5 && (
          <div className="animate-fade-in flex-1">
             <div className="bg-slate-950 rounded-[48px] overflow-hidden shadow-2xl relative mb-10 border border-primary-600/10">
                <div className="h-64 md:h-80 relative">
                   <img src="/assets/villa.png" className="w-full h-full object-cover opacity-60" alt="Final" />
                   <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent">
                      <span className="bg-primary-600 text-slate-950 px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase mb-4 inline-block">Publicación Inmediata</span>
                      <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-none">Residencia Ramírez Sandi <span className="text-primary-600 italic font-serif">Escazú</span></h3>
                   </div>
                </div>
                <div className="p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8">
                   {[
                     { l: 'Idioma', v: formData.idioma },
                     { l: 'Precio', v: currency === 'USD' ? '$1,250,000' : '₡715,000,000' },
                     { l: 'Área', v: '450 m²' },
                     { l: 'Amenidades', v: `${selectedAmenities.length} Seleccionadas` }
                   ].map((item, i) => (
                     <div key={i}>
                        <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">{item.l}</p>
                        <p className="text-white font-black text-xs md:text-sm tracking-tight">{item.v}</p>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {/* Actions Responsive */}
        <div className="mt-auto pt-10 flex flex-col md:flex-row justify-between gap-4">
           <button onClick={prevStep} disabled={currentStep === 1} className="w-full md:w-auto px-10 py-5 font-black text-[10px] uppercase tracking-widest text-slate-300 hover:text-slate-600 transition-all disabled:opacity-0 active:scale-95"> ← Paso Anterior </button>
           <button 
            onClick={currentStep === 5 ? handleFinish : nextStep}
            disabled={loading}
            className="w-full md:w-auto px-16 py-5 bg-slate-950 text-white rounded-[24px] font-black text-[10px] uppercase tracking-widest shadow-2xl hover:bg-primary-600 hover:text-slate-950 transition-all transform active:scale-95 flex items-center justify-center gap-4"
           > 
            {loading ? 'Procesando...' : (currentStep === 5 ? 'Publicar Ahora ✨' : 'Continuar →')} 
           </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyWizard;
