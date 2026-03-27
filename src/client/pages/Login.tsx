import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login for MVP
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden font-sans selection:bg-primary-500/30">
      {/* Background 4K Visual */}
      <div className="absolute inset-0 z-0">
         <img 
           src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop" 
           className="w-full h-full object-cover opacity-20 filter grayscale contrast-125 scale-110" 
           alt="Acceso VIP" 
         />
         <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-950/90 to-black/80" />
      </div>

      <div className="relative z-10 w-full max-w-xl animate-fade-in">
        <div className="glass-gold p-16 md:p-20 rounded-[64px] border border-white/5 shadow-3xl text-center backdrop-blur-4xl bg-black/40">
           {/* Logo Branding */}
           <div className="w-24 h-24 bg-primary-500 rounded-[30px] flex items-center justify-center text-black font-black text-3xl mx-auto mb-14 shadow-[0_0_60px_rgba(212,175,55,0.3)]">RS</div>
           
           <div className="mb-16">
              <span className="text-[11px] font-black text-primary-500 uppercase tracking-[0.7em] mb-4 block opacity-70">Acceso Restringido</span>
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none italic font-serif">Portal de <br/> <span className="text-primary-500 not-italic font-sans underline decoration-primary-500/20 underline-offset-8">Agentes RS.</span></h1>
           </div>

           <form onSubmit={handleLogin} className="space-y-10">
              <div className="text-left space-y-4">
                 <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.6em] ml-8">Credencial Maestro</label>
                 <input 
                   type="email" 
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   placeholder="usuario@ramirezsandi.com" 
                   className="w-full bg-white/5 border border-white/5 rounded-[28px] px-10 py-6 font-bold text-lg text-white placeholder:text-slate-800 focus:ring-12 focus:ring-primary-500/5 outline-none transition-all"
                   required
                 />
              </div>

              <div className="text-left space-y-4">
                 <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.6em] ml-8">Protocolo de Cifrado</label>
                 <input 
                   type="password" 
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   placeholder="••••••••••••" 
                   className="w-full bg-white/5 border border-white/5 rounded-[28px] px-10 py-6 font-bold text-lg text-white placeholder:text-slate-800 focus:ring-12 focus:ring-primary-500/5 outline-none transition-all"
                   required
                 />
              </div>

              <button 
                type="submit"
                className="w-full bg-primary-500 text-black font-black py-7 rounded-[32px] uppercase tracking-[0.5em] text-[11px] hover:bg-white transition-all shadow-3xl shadow-primary-500/20 active:scale-95 mt-8"
              >
                Autenticar Identidad 🗝️
              </button>
           </form>

           <div className="mt-16 text-center">
              <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.8em]">Bienes Raíces Ramírez Sandi © 2026</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
