import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StepLocation, StepPrice, StepAmenities, StepMultimedia, StepReview } from '../components/wizard/WizardSteps';

const steps = [
  { id: 1, title: 'Ubicación', icon: '📍' },
  { id: 2, title: 'Precio', icon: '💰' },
  { id: 3, title: 'Amenidades', icon: '✨' },
  { id: 4, title: 'Multimedia', icon: '🤖' },
  { id: 5, title: 'Revisión', icon: '✅' }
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
        {currentStep === 1 && <StepLocation formData={formData} setFormData={setFormData} />}
        {currentStep === 2 && <StepPrice formData={formData} setFormData={setFormData} currency={currency} setCurrency={setCurrency} />}
        {currentStep === 3 && <StepAmenities formData={formData} setFormData={setFormData} selectedAmenities={selectedAmenities} toggleAmenity={toggleAmenity} />}
        {currentStep === 4 && <StepMultimedia formData={formData} setFormData={setFormData} files={files} setFiles={setFiles} />}
        {currentStep === 5 && <StepReview formData={formData} setFormData={setFormData} currency={currency} selectedAmenities={selectedAmenities} />}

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
