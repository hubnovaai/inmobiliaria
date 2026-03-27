import React from 'react';
import { PROPERTY_TYPES, OPERATIONS, LANGUAGES, CR_GEOGRAPHY, AMENITIES } from '../../data/geography';

interface StepProps {
  formData: any;
  setFormData: (data: any) => void;
  currency?: string;
  setCurrency?: (curr: string) => void;
  selectedAmenities?: string[];
  toggleAmenity?: (amenity: string) => void;
  files?: any;
  setFiles?: (files: any) => void;
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-600 px-4 mb-2 block">{children}</label>
);

const SelectField = ({ label, value, onChange, options, className = "" }: any) => (
  <div className="space-y-2">
    <Label>{label}</Label>
    <div className="relative group">
       <select value={value} onChange={onChange} className={`w-full bg-white/5 border border-white/5 rounded-[24px] px-8 py-5 font-bold text-white outline-none focus:ring-12 focus:ring-primary-500/5 transition-all appearance-none cursor-pointer ${className}`}>
         {options.map((o: any) => <option key={o} value={o} className="bg-slate-900 text-white">{o}</option>)}
       </select>
       <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-primary-500 opacity-50 group-hover:opacity-100 transition-opacity">↓</div>
    </div>
  </div>
);

const InputField = ({ label, value, onChange, type = "text", placeholder = "", className = "" }: any) => (
  <div className="space-y-2">
    <Label>{label}</Label>
    {type === 'textarea' ? (
      <textarea 
        value={value} 
        onChange={onChange} 
        placeholder={placeholder} 
        className={`w-full bg-white/5 border border-white/5 rounded-[32px] px-10 py-7 font-bold text-white placeholder:text-slate-800 focus:ring-12 focus:ring-primary-500/5 outline-none transition-all resize-none ${className}`}
      />
    ) : (
      <input 
        type={type} 
        value={value} 
        onChange={onChange} 
        placeholder={placeholder} 
        className={`w-full bg-white/5 border border-white/5 rounded-[28px] px-10 py-6 font-bold text-white placeholder:text-slate-800 focus:ring-12 focus:ring-primary-500/5 outline-none transition-all ${className}`} 
      />
    )}
  </div>
);

export const StepLocation: React.FC<StepProps> = ({ formData, setFormData }) => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 animate-fade-in">
    <div className="lg:col-span-7 space-y-12">
      <div className="grid grid-cols-2 gap-8">
        <SelectField label="Tipología de Activo" value={formData.tipo} options={PROPERTY_TYPES} onChange={(e:any) => setFormData({...formData, tipo: e.target.value})} />
        <SelectField label="Naturaleza de Operación" value={formData.operacion} options={OPERATIONS} onChange={(e:any) => setFormData({...formData, operacion: e.target.value})} />
      </div>
      <div className="grid grid-cols-3 gap-6">
        <SelectField label="Provincia" value={formData.provincia} options={["", ...Object.keys(CR_GEOGRAPHY)]} onChange={(e:any) => setFormData({...formData, provincia: e.target.value, canton: '', distrito: ''})} />
        <SelectField label="Cantón" value={formData.canton} options={["", ...(formData.provincia ? Object.keys((CR_GEOGRAPHY as any)[formData.provincia]) : [])]} onChange={(e:any) => setFormData({...formData, canton: e.target.value, distrito: ''})} />
        <SelectField label="Distrito" value={formData.distrito} options={["", ...(formData.canton ? (CR_GEOGRAPHY as any)[formData.provincia][formData.canton] : [])]} onChange={(e:any) => setFormData({...formData, distrito: e.target.value})} />
      </div>
    </div>
    <div className="lg:col-span-5">
      <InputField label="Dirección de Autor (Detalle)" value={formData.direccion} onChange={(e:any) => setFormData({...formData, direccion: e.target.value})} placeholder="Ej: 200m Norte de la Embajada..." className="h-[212px]" type="textarea" />
    </div>
  </div>
);

export const StepPrice: React.FC<StepProps> = ({ formData, setFormData, currency, setCurrency }) => (
  <div className="space-y-14 animate-fade-in">
    <div className="glass-gold p-12 rounded-[56px] border border-white/5 shadow-3xl bg-black/20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
        <div className="space-y-6">
          <Label>Denominación de Divisa</Label>
          <div className="flex bg-white/5 rounded-[28px] p-2 border border-white/5 backdrop-blur-3xl">
            {['USD', 'CRC'].map(curr => (
              <button 
                key={curr} 
                onClick={() => setCurrency?.(curr)} 
                className={`flex-1 py-5 rounded-[20px] font-black text-[12px] tracking-[0.4em] transition-all ${currency === curr ? 'bg-primary-500 text-black shadow-2xl' : 'text-slate-600 hover:text-white'}`}
              >
                {curr === 'USD' ? 'DÓLARES' : 'COLONES'}
              </button>
            ))}
          </div>
        </div>
        <InputField label="Valor de Inversión" value={currency === 'USD' ? formData.precio_usd : formData.precio_crc} onChange={(e:any) => setFormData({...formData, [currency === 'USD' ? 'precio_usd' : 'precio_crc']: e.target.value})} placeholder="0.00" />
      </div>
    </div>
    
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
      {[
        { l: 'Estancias (Hab)', k: 'habitaciones', i: '🛏️' }, 
        { l: 'Servicios (Baños)', k: 'banos', i: '🛀' }, 
        { l: 'Niveles Elev.', k: 'niveles', i: '🏛️' }, 
        { l: 'Plazas Parking', k: 'parqueos', i: '🚗' }
      ].map((item, i) => (
        <div key={i} className="glass-gold p-10 rounded-[48px] text-center border-white/5 hover:border-primary-500/30 group transition-all duration-700 bg-black/20">
          <span className="text-3xl mb-6 block group-hover:scale-125 transition-transform">{item.i}</span>
          <Label>{item.l}</Label>
          <input 
            type="number" 
            value={(formData as any)[item.k]} 
            onChange={(e) => setFormData({...formData, [item.k]: e.target.value})} 
            className="bg-transparent border-none w-full text-center font-black text-4xl text-white outline-none focus:text-primary-500 transition-colors" 
          />
        </div>
      ))}
    </div>
  </div>
);

export const StepAmenities: React.FC<StepProps> = ({ selectedAmenities, toggleAmenity }) => {
  return (
    <div className="space-y-12 animate-fade-in">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {AMENITIES.map((amenity) => (
          <button 
            key={amenity}
            onClick={() => toggleAmenity?.(amenity)}
            className={`flex flex-col items-center justify-center p-10 rounded-[48px] border transition-all duration-500 group relative overflow-hidden ${selectedAmenities?.includes(amenity) ? 'bg-primary-500 border-transparent shadow-[0_0_50px_rgba(212,175,55,0.2)]' : 'bg-white/5 border-white/5 grayscale opacity-40 hover:opacity-100 hover:grayscale-0'}`}
          >
            <span className="text-4xl mb-6 group-hover:scale-110 transition-transform">
               {amenity === "Piscina" ? "🏊" : amenity === "Jardín" ? "🌳" : amenity === "Gimnasio" ? "🏋️" : "✨"}
            </span>
            <span className={`text-[10px] font-black uppercase tracking-[0.4em] ${selectedAmenities?.includes(amenity) ? 'text-black' : 'text-white'}`}>{amenity}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export const StepMultimedia: React.FC<StepProps> = ({ formData, setFormData, files, setFiles }) => (
  <div className="space-y-12 animate-fade-in">
     <div className="glass-gold p-12 md:p-16 rounded-[64px] text-white border border-white/5 bg-black/20 shadow-3xl">
        <InputField 
          label="Narrativa de Autor (RS Intelligence)" 
          value={formData.descripcion_extra} 
          onChange={(e:any) => setFormData({...formData, descripcion_extra: e.target.value})} 
          placeholder="Escriba los rasgos distintivos del activo para la curaduría IA..." 
          type="textarea" 
          className="h-64" 
        />
     </div>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <label className="border-2 border-dashed border-white/5 rounded-[56px] flex flex-col items-center justify-center p-16 cursor-pointer hover:border-primary-500 hover:bg-white/5 transition-all group shadow-3xl">
           <input type="file" className="hidden" onChange={(e) => setFiles?.({ ...files, cover: e.target.files?.[0] || null })} />
           <div className="w-24 h-24 rounded-[32px] bg-white/5 flex items-center justify-center text-4xl mb-8 group-hover:bg-primary-500 group-hover:text-black transition-all">
              {files?.cover ? '✅' : '📸'}
           </div>
           <p className="font-black text-slate-500 uppercase text-[11px] tracking-[0.6em] text-center">
              {files?.cover ? files.cover.name : 'Víncular Fotografía Principal (4K)'}
           </p>
        </label>
     </div>
  </div>
);

export const StepReview: React.FC<StepProps> = ({ formData, currency, selectedAmenities }) => (
  <div className="animate-fade-in max-w-5xl mx-auto">
     <div className="glass-gold rounded-[64px] overflow-hidden border border-white/5 mb-14 shadow-3xl bg-black/40 backdrop-blur-4xl">
        <div className="h-96 relative overflow-hidden group">
           <img 
             src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop" 
             className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[20s]" 
             alt="Review RS Asset" 
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
           <div className="absolute inset-0 flex flex-col justify-end p-16">
              <span className="text-primary-500 font-black uppercase tracking-[0.6em] text-[10px] mb-6">Confirmación de Registro RS</span>
              <h3 className="text-6xl md:text-7xl font-black text-white px-2 tracking-tighter leading-none">{formData.tipo} <span className="text-primary-500 italic font-serif">en</span> {formData.distrito || 'Ubicación Premium'}</h3>
              <p className="text-4xl text-primary-500 font-bold px-2 mt-6 font-serif italic">{currency === 'USD' ? `$${formData.precio_usd || '0.00'}` : `₡${formData.precio_crc || '0.00'}`}</p>
           </div>
        </div>
        <div className="p-16 grid grid-cols-2 lg:grid-cols-4 gap-12 border-t border-white/5">
           {[
             { l: 'Estancias', v: `${formData.habitaciones || 0}H / ${formData.banos || 0}B`, i: '🛏️' },
             { l: 'Superficie', v: `${formData.area_construccion || 0} m²`, i: '📏' },
             { l: 'Cantón', v: formData.canton || '-', i: '📍' },
             { l: 'Servicios', v: `${selectedAmenities?.length || 0} Activos`, i: '✨' }
           ].map((it, i) => (
             <div key={i} className="space-y-3">
                <div className="flex items-center gap-3 mb-2">
                   <span className="text-xl">{it.i}</span>
                   <Label>{it.l}</Label>
                </div>
                <p className="text-white font-black text-xl tracking-tight pl-3">{it.v}</p>
             </div>
           ))}
        </div>
     </div>
     <div className="text-center p-10 glass-gold rounded-[40px] border border-primary-500/10 mb-10">
        <p className="text-[11px] font-black text-slate-600 uppercase tracking-[0.6em]">Al procesar este registro, el activo será auditado por el sistema de curaduría RS antes de su publicación internacional.</p>
     </div>
  </div>
);
