import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex bg-white font-sans overflow-hidden">
      {/* Left: Premium Branding */}
      <div className="hidden lg:flex w-1/2 relative p-20 flex-col justify-between overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0 opacity-40 grayscale-[0.5] scale-110">
           <img 
            src="/assets/villa.png" 
            className="w-full h-full object-cover" 
            alt="Real Estate Hero"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/20" />
        </div>
        
        <div className="relative z-10">
           <div className="flex items-center gap-3 text-white mb-20 animate-fade-in">
              <div className="w-12 h-12 rounded-[14px] bg-primary-600 flex items-center justify-center text-slate-950 text-xl font-black shadow-lg shadow-primary-600/20">RS</div>
              <h1 className="text-xl font-black tracking-[0.2em] uppercase">Ramírez <span className="text-primary-600">Sandi</span></h1>
           </div>
           
           <div className="max-w-xl">
              <span className="text-primary-400 font-black uppercase tracking-[0.5em] text-[10px] mb-10 block opacity-80">Elite Agent Access Portal</span>
              <h2 className="text-7xl font-black text-white leading-[1.05] mb-10 tracking-tighter">
                Exclusividad <br /> en cada <br /><span className="text-primary-600">Inversión.</span>
              </h2>
              <p className="text-slate-400 text-xl leading-relaxed font-bold max-w-lg">
                Access your architectural ledger and manage high-priority contracts within the industry's most sophisticated workspace.
              </p>
           </div>
        </div>

        <div className="relative z-10 flex items-center gap-8">
           <div className="flex -space-x-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-[3px] border-slate-950 overflow-hidden">
                   <img src={`/assets/avatar.png`} className="w-full h-full object-cover" alt="User" />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full bg-primary-600 border-[3px] border-slate-950 flex items-center justify-center text-xs font-black text-white">+4k</div>
           </div>
           <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] leading-loose">Trusted by 4,000+ <br /> top-tier agents globally</p>
        </div>
      </div>

      {/* Right: Modern Form */}
      <div className="w-full lg:w-1/2 p-12 lg:p-32 flex flex-col justify-center items-center bg-white">
        <div className="max-w-md w-full animate-fade-in">
           <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter">Welcome Back</h2>
           <p className="text-slate-400 font-bold mb-16 text-lg">Sign in to manage your executive portfolio</p>

           <form className="space-y-10">
              <div className="group">
                 <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-primary-600 mb-4 px-2 group-focus-within:translate-x-1 transition-transform">Agent Email</label>
                 <input 
                  type="email" 
                  className="w-full px-8 py-6 rounded-[28px] bg-slate-50 border border-slate-100 focus:outline-none focus:ring-8 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-black text-slate-700 text-lg placeholder:text-slate-200"
                  placeholder="agent@portfolio.com"
                 />
              </div>

              <div className="group">
                 <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-primary-600 mb-4 px-2 group-focus-within:translate-x-1 transition-transform">Security Key</label>
                 <input 
                  type="password" 
                  className="w-full px-8 py-6 rounded-[28px] bg-slate-50 border border-slate-100 focus:outline-none focus:ring-8 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-black text-slate-700 text-lg placeholder:text-slate-200"
                  placeholder="••••••••"
                 />
              </div>

              <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest px-2 text-slate-400">
                 <label className="flex items-center gap-3 cursor-pointer hover:text-slate-600 transition-colors">
                    <input type="checkbox" className="w-5 h-5 rounded-lg border-2 border-slate-100 text-primary-600 focus:ring-primary-600" />
                    Remember
                 </label>
                 <a href="#" className="text-primary-600 hover:text-primary-700 transition-colors">Forgot Key?</a>
              </div>

               <button 
                 type="button"
                 onClick={() => navigate('/admin')}
                 className="w-full bg-slate-900 text-white font-black py-6 rounded-[32px] shadow-2xl shadow-slate-900/20 hover:bg-slate-800 transition-all transform active:scale-[0.96] text-xl tracking-tight"
               >
                  Enter Agent Portal
               </button>
           </form>

           <div className="mt-24 pt-12 border-t border-slate-50 flex justify-between opacity-20 grayscale scale-90 gap-10">
              <span className="text-[10px] font-black tracking-[0.4em] uppercase">Forbes</span>
              <span className="text-[10px] font-black tracking-[0.4em] uppercase">Vogue</span>
              <span className="text-[10px] font-black tracking-[0.4em] uppercase">Architectural</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
