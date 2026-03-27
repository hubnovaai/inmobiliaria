import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StepLocation, StepPrice, StepAmenities, StepMultimedia, StepReview } from '../components/wizard/WizardSteps';
import { processProperty, getPropertyDetail } from '../services/api';
import { PROPERTY_TYPES, OPERATION_TYPES } from '../constants/propertyConstants';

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
    tipo: PROPERTY_TYPES[0],       // 'Casas' — matches DB enum
    operacion: OPERATION_TYPES[0], // 'Venta' — matches DB enum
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

  const [files, setFiles] = useState<{ cover: File | null; extra: File[] }>({ cover: null, extra: [] });

  useEffect(() => {
    if (id) {
      const fetchDetail = async () => {
         const data = await getPropertyDetail(id);
         if (data && data.property) {
            const p = data.property;
            setFormData({
               ...formData,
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
      };
      fetchDetail();
    }
  }, [id]);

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
      
      const res = await processProperty(fd);
      if (res.success) {
        navigate('/propiedades');
      } else {
        alert('Error: ' + JSON.stringify(res.errors || res.message));
      }
    } catch (err) {
      console.error(err);
      alert('Error crítico de conexión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in font-sans text-white">
      {/* Header */}
      <div className="text-center mb-10 md:mb-20">
        <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.6em] mb-4 block border-b border-primary-500/10 pb-4 max-w-xs mx-auto">Protocolo de Carga Estructurada</span>
        <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter mb-5 leading-none italic font-serif">
          Curaduría de <br /><span className="text-primary-500 not-italic font-sans">Nuevos Activos.</span>
        </h2>
        <p className="text-slate-600 font-bold max-w-xl mx-auto text-base leading-relaxed">
          Gestione la entrada de activos al ecosistema digital de <span className="text-white">Ramírez Sandi.</span>
        </p>
      </div>

      {/* Progress Bar */}
      <div className="flex justify-between items-center mb-10 md:mb-24 relative px-2 max-w-3xl mx-auto">
        <div className="absolute top-5 left-0 right-0 h-px bg-white/5 z-0" />
        <div
          className="absolute top-5 left-0 h-[2px] bg-primary-500 z-0 transition-all duration-1000 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
        />
        {steps.map((step) => (
          <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-10 h-10 md:w-14 md:h-14 rounded-[16px] md:rounded-[24px] flex items-center justify-center text-base md:text-xl transition-all duration-700 shadow-xl ${currentStep >= step.id ? 'bg-primary-500 text-black scale-105 md:scale-110' : 'bg-black/40 text-slate-700 border border-white/5'}`}>
              {step.icon}
            </div>
            <span className={`hidden sm:block text-[9px] font-black uppercase tracking-[0.4em] transition-colors duration-500 ${currentStep === step.id ? 'text-primary-500' : 'text-slate-800'}`}>
              {step.title}
            </span>
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="glass-gold p-6 md:p-16 rounded-[40px] md:rounded-[64px] border border-white/5 bg-black/40 shadow-xl min-h-[400px] flex flex-col backdrop-blur-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none" />
        <div className="relative z-10 flex-1 flex flex-col">
          {currentStep === 1 && <StepLocation formData={formData} setFormData={setFormData} />}
          {currentStep === 2 && <StepPrice formData={formData} setFormData={setFormData} currency={currency} setCurrency={setCurrency} />}
          {currentStep === 3 && <StepAmenities formData={formData} setFormData={setFormData} selectedAmenities={selectedAmenities} toggleAmenity={toggleAmenity} />}
          {currentStep === 4 && <StepMultimedia formData={formData} setFormData={setFormData} files={files} setFiles={setFiles} />}
          {currentStep === 5 && <StepReview formData={formData} setFormData={setFormData} currency={currency} selectedAmenities={selectedAmenities} />}
        </div>

        {/* Navigation */}
        <div className="mt-10 md:mt-20 pt-8 flex flex-col-reverse sm:flex-row justify-between gap-4 border-t border-white/5 relative z-10">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="w-full sm:w-auto px-10 py-5 font-black text-[11px] uppercase tracking-[0.5em] text-slate-700 hover:text-white transition-all disabled:opacity-0 active:scale-95 italic font-serif"
          >
            ← Paso Anterior
          </button>
          <button
            onClick={currentStep === 5 ? handleFinish : nextStep}
            disabled={loading}
            className="w-full sm:w-auto px-14 py-5 bg-primary-500 text-black rounded-[24px] font-black text-[11px] uppercase tracking-[0.5em] shadow-xl shadow-primary-500/10 hover:bg-white transition-all active:scale-95 flex items-center justify-center gap-4"
          >
            {loading ? 'Sincronizando...' : (currentStep === 5 ? 'Vincular al Portafolio ✨' : 'Continuar →')}
          </button>
        </div>
      </div>

      <div className="mt-10 text-center">
        <p className="text-[10px] font-black text-slate-800 uppercase tracking-[0.8em]">Ramírez Sandi Internal System • v2.0</p>
      </div>
    </div>
  );
};

export default PropertyWizard;
