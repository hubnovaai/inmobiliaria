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
  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">{children}</label>
);

const SelectField = ({ label, value, onChange, options, className = "" }: any) => (
  <div className="space-y-3">
    <Label>{label}</Label>
    <select value={value} onChange={onChange} className={`w-full bg-slate-100/50 border-none rounded-[20px] px-6 py-5 font-black text-slate-700 ${className}`}>
      {options.map((o: any) => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);

const InputField = ({ label, value, onChange, type = "text", placeholder = "", className = "" }: any) => (
  <div className="space-y-3">
    <Label>{label}</Label>
    <input type={type} value={value} onChange={onChange} placeholder={placeholder} className={`w-full bg-slate-950 text-white border-none rounded-[24px] px-8 py-5 font-bold focus:ring-4 focus:ring-primary-600/20 ${className}`} />
  </div>
);

export const StepLocation: React.FC<StepProps> = ({ formData, setFormData }) => (
  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-fade-in">
    <div className="lg:col-span-6 space-y-10">
      <div className="grid grid-cols-2 gap-6">
        <SelectField label="Tipo" value={formData.tipo} options={PROPERTY_TYPES} onChange={(e:any) => setFormData({...formData, tipo: e.target.value})} />
        <SelectField label="Operación" value={formData.operacion} options={OPERATIONS} onChange={(e:any) => setFormData({...formData, operacion: e.target.value})} />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <SelectField label="Provincia" value={formData.provincia} options={["", ...Object.keys(CR_GEOGRAPHY)]} onChange={(e:any) => setFormData({...formData, provincia: e.target.value, canton: '', distrito: ''})} />
        <SelectField label="Cantón" value={formData.canton} options={["", ...(formData.provincia ? Object.keys((CR_GEOGRAPHY as any)[formData.provincia]) : [])]} onChange={(e:any) => setFormData({...formData, canton: e.target.value, distrito: ''})} />
        <SelectField label="Distrito" value={formData.distrito} options={["", ...(formData.canton ? (CR_GEOGRAPHY as any)[formData.provincia][formData.canton] : [])]} onChange={(e:any) => setFormData({...formData, distrito: e.target.value})} />
      </div>
    </div>
    <div className="lg:col-span-6 space-y-6">
      <InputField label="Dirección Exacta" value={formData.direccion} onChange={(e:any) => setFormData({...formData, direccion: e.target.value})} placeholder="Ej: 200m Norte de..." />
    </div>
  </div>
);

export const StepPrice: React.FC<StepProps> = ({ formData, setFormData, currency, setCurrency }) => (
  <div className="space-y-10 animate-fade-in flex-1">
    <div className="bg-slate-950 p-6 md:p-10 rounded-[32px] border border-primary-600/10 shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
        <div className="space-y-4">
          <Label>Moneda</Label>
          <div className="flex bg-white/5 rounded-[20px] p-1.5 border border-white/5">
            {['USD', 'CRC'].map(curr => (
              <button key={curr} onClick={() => setCurrency?.(curr)} className={`flex-1 py-3.5 rounded-xl font-black text-[11px] transition-all ${currency === curr ? 'bg-primary-600 text-slate-950' : 'text-slate-500'}`}>{curr}</button>
            ))}
          </div>
        </div>
        <InputField label="Monto" value={currency === 'USD' ? formData.precio_usd : formData.precio_crc} onChange={(e:any) => setFormData({...formData, [currency === 'USD' ? 'precio_usd' : 'precio_crc']: e.target.value})} />
      </div>
    </div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[{ l: 'Hab.', k: 'habitaciones' }, { l: 'Baños', k: 'banos' }, { l: 'Niveles', k: 'niveles' }, { l: 'Parqueos', k: 'parqueos' }].map((item, i) => (
        <div key={i} className="glass p-5 rounded-[24px] text-center border-white/40 hover:bg-slate-950 group transition-all">
          <Label>{item.l}</Label>
          <input type="number" value={(formData as any)[item.k]} onChange={(e) => setFormData({...formData, [item.k]: e.target.value})} className="bg-transparent border-none w-full text-center font-black text-xl text-slate-800 group-hover:text-white" />
        </div>
      ))}
    </div>
  </div>
);

export const StepAmenities: React.FC<StepProps> = ({ selectedAmenities, toggleAmenity }) => {
  return (
    <div className="space-y-10 animate-fade-in flex-1">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {AMENITIES.map((amenity) => (
          <button 
            key={amenity}
            onClick={() => toggleAmenity?.(amenity)}
            className={`flex flex-col items-center justify-center p-6 rounded-[32px] border transition-all duration-300 ${selectedAmenities?.includes(amenity) ? 'bg-slate-950 border-transparent shadow-2xl text-primary-600' : 'bg-white border-slate-50 text-slate-400'}`}
          >
            <span className="text-2xl mb-3">{amenity === "Piscina" ? "🏊" : amenity === "Jardín" ? "🌳" : "✨"}</span>
            <span className="text-[9px] font-black uppercase tracking-widest">{amenity}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export const StepMultimedia: React.FC<StepProps> = ({ formData, setFormData, files, setFiles }) => (
  <div className="space-y-10 animate-fade-in flex-1">
     <div className="bg-slate-950 p-8 md:p-14 rounded-[48px] text-white border border-primary-600/10">
        <InputField label="Narrativa RS AI" value={formData.descripcion_extra} onChange={(e:any) => setFormData({...formData, descripcion_extra: e.target.value})} placeholder="Descripción..." type="textarea" className="h-48" />
     </div>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <label className="border-2 border-dashed border-slate-100 rounded-[42px] flex flex-col items-center justify-center p-10 cursor-pointer hover:border-primary-600 transition-all">
           <input type="file" className="hidden" onChange={(e) => setFiles?.({ ...files, cover: e.target.files?.[0] || null })} />
           <span className="text-4xl mb-4">{files?.cover ? '✅' : '📸'}</span>
           <p className="font-black text-slate-300 uppercase text-[9px] tracking-widest">{files?.cover ? files.cover.name : 'Subir Portada Principal'}</p>
        </label>
     </div>
  </div>
);

export const StepReview: React.FC<StepProps> = ({ formData, currency, selectedAmenities }) => (
  <div className="animate-fade-in flex-1">
     <div className="bg-slate-950 rounded-[48px] overflow-hidden border border-primary-600/10 mb-10 shadow-2xl">
        <div className="h-72 relative">
           <img src="/assets/villa.png" className="w-full h-full object-cover opacity-60" alt="Review" />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent flex flex-col justify-end p-10">
              <h3 className="text-4xl font-black text-white px-2 tracking-tighter">{formData.tipo} <span className="text-primary-600">—</span> {formData.distrito}</h3>
              <p className="text-2xl text-primary-600 font-bold px-2">{currency === 'USD' ? `$${formData.precio_usd}` : `₡${formData.precio_crc}`}</p>
           </div>
        </div>
        <div className="p-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
           {[
             { l: 'Espacios', v: `${formData.habitaciones}H / ${formData.banos}B` },
             { l: 'Area', v: `${formData.area_construccion}m²` },
             { l: 'Extras', v: `${selectedAmenities?.length} Amen.` }
           ].map((it, i) => (
             <div key={i}>
                <Label>{it.l}</Label>
                <p className="text-white font-black text-sm">{it.v}</p>
             </div>
           ))}
        </div>
     </div>
  </div>
);
