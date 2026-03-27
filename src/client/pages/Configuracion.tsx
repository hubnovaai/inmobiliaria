import React, { useState, useEffect } from 'react';
import { getUsers, createUser, CreateUserPayload } from '../services/api';

// ─── Role definitions ──────────────────────────────────────────────────────
const ROLES = [
  {
    id: 'admin' as const,
    label: 'Administrador',
    icon: '👑',
    description: 'Acceso total al sistema: usuarios, propiedades, configuración y reportes.',
    perms: ['Gestión de Usuarios', 'Configuración del Sistema', 'Ver Leads', 'CRUD Propiedades', 'Reportes'],
  },
  {
    id: 'agent' as const,
    label: 'Agente',
    icon: '🏷️',
    description: 'Acceso operativo: carga de propiedades, seguimiento de leads y visualización.',
    perms: ['Ver Propiedades', 'Crear Propiedades', 'Ver Leads', 'Descargar PDF'],
  },
];

type Role = 'admin' | 'agent';

interface UserRow {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  created_at?: string;
}

const EMPTY_FORM: CreateUserPayload = { name: '', email: '', password: '', role: 'agent', phone: '' };

const roleBadge = (role: Role) =>
  role === 'admin'
    ? 'bg-primary-500/10 text-primary-500 border border-primary-500/20'
    : 'bg-blue-500/10 text-blue-400 border border-blue-500/20';

// ─── Toggle helper ─────────────────────────────────────────────────────────
const Toggle: React.FC<{ on: boolean; onClick: () => void }> = ({ on, onClick }) => (
  <div onClick={onClick} className={`w-12 h-6 rounded-full transition-all cursor-pointer ${on ? 'bg-primary-500' : 'bg-white/10'}`}>
    <div className={`w-5 h-5 rounded-full bg-white m-0.5 transition-all transform ${on ? 'translate-x-6' : 'translate-x-0'}`} />
  </div>
);

// ─── Main page ─────────────────────────────────────────────────────────────
const Configuracion: React.FC = () => {
  // System toggles
  const [darkMode, setDarkMode] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);
  const [publicAccess, setPublicAccess] = useState(false);

  const toggleDark = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
  };

  // Agent profile
  const [agente, setAgente] = useState({
    nombre: 'Ramírez Sandi Group',
    email: 'info@ramirezsandi.com',
    telefono: '+506 8000-0000',
    whatsapp: '+506 8000-0000',
  });

  // User management
  const [users, setUsers] = useState<UserRow[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<CreateUserPayload>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  const handleCreate = async () => {
    if (!form.name || !form.email || !form.password) {
      setFeedback({ type: 'err', msg: 'Nombre, correo y contraseña son obligatorios.' });
      return;
    }
    setSaving(true);
    setFeedback(null);
    const res = await createUser(form);
    setSaving(false);
    if (res.success) {
      setFeedback({ type: 'ok', msg: 'Usuario creado correctamente.' });
      setForm(EMPTY_FORM);
      setShowModal(false);
      getUsers().then(setUsers);
    } else {
      setFeedback({ type: 'err', msg: res.message || 'Error al crear usuario.' });
    }
  };

  return (
    <div className="animate-fade-in space-y-16">
      {/* Header */}
      <div>
        <span className="text-[10px] font-black text-primary-500 uppercase tracking-[0.6em] mb-3 block">Sistema</span>
        <h1 className="text-5xl font-black tracking-tighter leading-none">
          Configuración <span className="text-primary-500 italic font-serif">del Portal.</span>
        </h1>
        <p className="text-slate-600 text-sm font-bold mt-3">Ajustes del sistema, perfil del agente y gestión de usuarios.</p>
      </div>

      {/* ── Row 1: Perfil + Sistema ──────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Perfil Agente */}
        <div className="lg:col-span-2 glass-gold rounded-[40px] border border-white/5 p-10">
          <h3 className="font-black text-white tracking-tighter text-xl mb-8">Perfil del Agente</h3>
          <div className="space-y-5">
            {[
              { label: 'Nombre / Empresa', key: 'nombre', type: 'text' },
              { label: 'Correo Electrónico', key: 'email', type: 'email' },
              { label: 'Teléfono', key: 'telefono', type: 'tel' },
              { label: 'WhatsApp', key: 'whatsapp', type: 'tel' },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-[10px] font-black uppercase tracking-[0.5em] text-slate-600 mb-1.5">{f.label}</label>
                <input
                  type={f.type}
                  value={agente[f.key as keyof typeof agente]}
                  onChange={e => setAgente(p => ({ ...p, [f.key]: e.target.value }))}
                  className="w-full bg-white/5 border border-white/5 rounded-[20px] px-8 py-4 font-bold text-white text-sm outline-none focus:border-primary-500/40 focus:ring-4 focus:ring-primary-500/10 transition-all"
                />
              </div>
            ))}
            <button className="mt-2 bg-primary-500 text-black px-12 py-4 rounded-[18px] font-black text-[11px] uppercase tracking-[0.4em] hover:bg-white transition-all active:scale-95 shadow-xl shadow-primary-500/10">
              Guardar Cambios
            </button>
          </div>
        </div>

        {/* Sistema */}
        <div className="flex flex-col gap-6">
          <div className="glass-gold rounded-[40px] border border-white/5 p-10">
            <h3 className="font-black text-white tracking-tighter text-lg mb-8">Sistema</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500">Modo Oscuro</span>
                <Toggle on={darkMode} onClick={toggleDark} />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500">Notificaciones Email</span>
                <Toggle on={emailNotif} onClick={() => setEmailNotif(!emailNotif)} />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500">Acceso Público</span>
                <Toggle on={publicAccess} onClick={() => setPublicAccess(!publicAccess)} />
              </div>
            </div>
          </div>
          <div className="glass-gold rounded-[40px] border border-white/5 p-10">
            <h3 className="font-black text-white tracking-tighter text-lg mb-3">Versión</h3>
            <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.8em]">Ramírez Sandi Portal • v2.0</p>
            <p className="text-[10px] font-black text-primary-500/60 uppercase tracking-[0.5em] mt-2">Entorno: development</p>
          </div>
        </div>
      </div>

      {/* ── Row 2: Gestión de Usuarios ──────────────────────── */}
      <div className="glass-gold rounded-[48px] border border-white/5 overflow-hidden">
        {/* Section header */}
        <div className="px-10 py-8 border-b border-white/5 flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-black tracking-tighter text-white">Gestión de <span className="text-primary-500 italic font-serif">Usuarios.</span></h2>
            <p className="text-slate-600 text-[11px] font-black uppercase tracking-[0.4em] mt-1">Administradores y agentes con acceso al portal</p>
          </div>
          <button
            onClick={() => { setShowModal(true); setFeedback(null); }}
            className="bg-primary-500 text-black px-10 py-4 rounded-[16px] font-black text-[10px] uppercase tracking-[0.4em] hover:bg-white transition-all active:scale-95 shadow-xl shadow-primary-500/10 flex-shrink-0"
          >
            + Nuevo Usuario
          </button>
        </div>

        {/* Role cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-b border-white/5">
          {ROLES.map((r, i) => (
            <div key={r.id} className={`p-8 ${i === 0 ? 'border-r border-white/5' : ''}`}>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{r.icon}</span>
                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.4em] ${roleBadge(r.id)}`}>{r.label}</span>
              </div>
              <p className="text-slate-500 text-xs font-bold leading-relaxed mb-4">{r.description}</p>
              <div className="flex flex-wrap gap-2">
                {r.perms.map(p => (
                  <span key={p} className="text-[9px] font-black uppercase tracking-widest text-slate-600 bg-white/5 border border-white/5 px-3 py-1.5 rounded-full">{p}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Users table */}
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {['Usuario', 'Correo', 'Teléfono', 'Rol', 'Alta'].map(h => (
                <th key={h} className="px-8 py-4 text-left text-[9px] font-black uppercase tracking-[0.5em] text-slate-600">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-8 py-12 text-center text-[11px] font-black uppercase tracking-[0.5em] text-slate-700">
                  No hay usuarios registrados aún
                </td>
              </tr>
            ) : users.map((u) => (
              <tr key={u.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="px-8 py-5 font-black text-white text-sm">{u.name}</td>
                <td className="px-8 py-5 text-xs font-bold text-slate-400">{u.email}</td>
                <td className="px-8 py-5 text-xs font-bold text-slate-600">{u.phone || '—'}</td>
                <td className="px-8 py-5">
                  <span className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.4em] ${roleBadge(u.role as Role)}`}>
                    {u.role === 'admin' ? '👑 Admin' : '🏷️ Agente'}
                  </span>
                </td>
                <td className="px-8 py-5 text-[10px] font-black text-slate-700 uppercase tracking-widest">
                  {u.created_at ? new Date(u.created_at).toLocaleDateString('es-CR') : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Modal: Crear Usuario ─────────────────────────────── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl">
          <div className="glass-gold w-full max-w-xl rounded-[48px] border border-white/10 p-10 shadow-[0_0_80px_rgba(212,175,55,0.1)] animate-fade-in">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-3xl font-black tracking-tighter text-white">Nuevo <span className="text-primary-500 italic font-serif">Usuario.</span></h3>
                <p className="text-slate-600 text-[11px] font-black uppercase tracking-[0.4em] mt-1">Portal Ramírez Sandi</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-slate-700 hover:text-white transition-colors text-2xl leading-none">✕</button>
            </div>

            {/* Role selector */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {ROLES.map(r => (
                <button
                  key={r.id}
                  onClick={() => setForm(p => ({ ...p, role: r.id }))}
                  className={`p-5 rounded-[24px] border text-left transition-all ${
                    form.role === r.id
                      ? 'border-primary-500 bg-primary-500/10 shadow-[0_0_20px_rgba(212,175,55,0.15)]'
                      : 'border-white/5 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <span className="text-2xl block mb-2">{r.icon}</span>
                  <span className="font-black text-white text-sm block">{r.label}</span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-600 mt-1 block">{r.perms.slice(0, 2).join(' · ')}</span>
                </button>
              ))}
            </div>

            {/* Form fields */}
            <div className="space-y-4 mb-6">
              {[
                { label: 'Nombre completo', key: 'name', type: 'text', placeholder: 'Ej. María González' },
                { label: 'Correo electrónico', key: 'email', type: 'email', placeholder: 'correo@ejemplo.com' },
                { label: 'Contraseña inicial', key: 'password', type: 'password', placeholder: '••••••••' },
                { label: 'Teléfono (opcional)', key: 'phone', type: 'tel', placeholder: '+506 8000-0000' },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-[9px] font-black uppercase tracking-[0.5em] text-slate-600 mb-1.5">{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.key as keyof CreateUserPayload] as string}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    className="w-full bg-white/5 border border-white/5 rounded-[16px] px-6 py-4 font-bold text-white text-sm outline-none focus:border-primary-500/40 focus:ring-4 focus:ring-primary-500/10 transition-all placeholder:text-slate-800"
                  />
                </div>
              ))}
            </div>

            {/* Feedback */}
            {feedback && (
              <p className={`text-[10px] font-black uppercase tracking-[0.5em] mb-4 ${feedback.type === 'ok' ? 'text-emerald-400' : 'text-rose-400'}`}>
                {feedback.msg}
              </p>
            )}

            {/* Actions */}
            <div className="flex gap-4">
              <button onClick={() => setShowModal(false)} className="flex-1 py-4 rounded-[16px] bg-white/5 border border-white/5 font-black text-[10px] uppercase tracking-[0.4em] text-slate-500 hover:text-white transition-all">
                Cancelar
              </button>
              <button onClick={handleCreate} disabled={saving} className="flex-1 py-4 rounded-[16px] bg-primary-500 text-black font-black text-[10px] uppercase tracking-[0.4em] hover:bg-white transition-all active:scale-95 shadow-xl shadow-primary-500/10 disabled:opacity-50">
                {saving ? 'Creando...' : 'Crear Usuario ✨'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Configuracion;
