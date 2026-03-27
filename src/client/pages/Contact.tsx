import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: conectar con backend o servicio de email
    setSent(true);
  };

  const contacts = [
    { icon: '📍', label: 'Dirección', value: 'San José, Costa Rica' },
    { icon: '📞', label: 'Teléfono', value: '+506 8000-0001' },
    { icon: '✉️', label: 'Correo', value: 'info@ramirezsandi.com' },
    { icon: '📱', label: 'WhatsApp', value: '+506 8000-0001' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-white">
      {/* Hero strip */}
      <section className="relative h-56 md:h-72 flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
            className="w-full h-full object-cover opacity-25 scale-105"
            alt="Contacto"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-slate-950" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 pb-10 md:pb-16 w-full">
          <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.6em] mb-3 block">Estamos para servirle</span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none">
            Contáctenos <span className="text-primary-500 italic font-serif">.</span>
          </h1>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">

        {/* Left: form + contact info */}
        <div className="lg:col-span-5 space-y-10">
          {/* Contact cards */}
          <div className="grid grid-cols-2 gap-4">
            {contacts.map((c, i) => (
              <div key={i} className="glass-gold rounded-[24px] border border-white/5 p-6">
                <span className="text-2xl block mb-3">{c.icon}</span>
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-600 mb-1">{c.label}</p>
                <p className="text-sm font-bold text-white">{c.value}</p>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="glass-gold rounded-[36px] border border-white/5 p-8 md:p-10">
            <h2 className="text-2xl font-black tracking-tighter mb-8 text-white">
              Envíenos un <span className="text-primary-500 italic font-serif">Mensaje.</span>
            </h2>

            {sent ? (
              <div className="text-center py-12">
                <span className="text-5xl block mb-6">✅</span>
                <p className="font-black text-white tracking-tighter text-2xl mb-3">¡Mensaje enviado!</p>
                <p className="text-slate-500 text-sm font-bold">Le contactaremos a la brevedad posible.</p>
                <button onClick={() => setSent(false)} className="mt-8 text-[10px] font-black uppercase tracking-[0.5em] text-primary-500 hover:text-white transition-colors">
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { key: 'name',    label: 'Nombre completo',    type: 'text',  placeholder: 'Ej. Juan Pérez' },
                  { key: 'email',   label: 'Correo electrónico', type: 'email', placeholder: 'correo@ejemplo.com' },
                  { key: 'phone',   label: 'Teléfono (opcional)',type: 'tel',   placeholder: '+506 8000-0000' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-[9px] font-black uppercase tracking-[0.5em] text-slate-600 mb-1.5">{f.label}</label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form]}
                      onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                      className="w-full bg-white/5 border border-white/5 rounded-[16px] px-6 py-4 font-bold text-white text-sm outline-none focus:border-primary-500/40 focus:ring-4 focus:ring-primary-500/10 transition-all placeholder:text-slate-800"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-[0.5em] text-slate-600 mb-1.5">Mensaje</label>
                  <textarea
                    rows={4}
                    placeholder="Cuéntenos cómo podemos ayudarle..."
                    value={form.message}
                    onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                    className="w-full bg-white/5 border border-white/5 rounded-[16px] px-6 py-4 font-bold text-white text-sm outline-none focus:border-primary-500/40 focus:ring-4 focus:ring-primary-500/10 transition-all placeholder:text-slate-800 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary-500 text-black py-5 rounded-[18px] font-black text-[11px] uppercase tracking-[0.5em] hover:bg-white transition-all active:scale-95 shadow-xl shadow-primary-500/10"
                >
                  Enviar Mensaje ✉️
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right: Google Maps */}
        <div className="lg:col-span-7">
          <div className="rounded-[36px] overflow-hidden border border-white/5 shadow-xl h-96 md:h-full min-h-[400px] md:min-h-[600px]">
            <iframe
              title="Ubicación Ramírez Sandí Bienes Raíces"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125414.10636063327!2d-84.13529895!3d9.9280694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa0e343ce4b5aa3%3A0x7e8c1f2a13ca456!2sSan%20Jos%C3%A9%2C%20Costa%20Rica!5e0!3m2!1ses!2scr!4v1711123456789"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.8)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
