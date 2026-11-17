import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { X, Lock, User, Key, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';

export const LoginModal = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, handleLogin, adminUser } = useAdmin();

  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    const res = await handleLogin(username, password);
    setLoading(false);
    if (!res.success) {
      setErrorMsg(res.error || 'Identifiant ou mot de passe incorrect.');
    }
  };

  const handleFillCredentials = () => {
    setUsername('admin');
    setPassword('admin');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-sky-950/50 animate-in fade-in duration-200">
      <div className="liquid-glass-modal rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-white/80 p-6 space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/40 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-cyan-600/20 text-cyan-800 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-base font-black text-slate-900">
                Connexion Administrateur
              </h3>
              <p className="text-[11px] text-slate-500 font-medium">
                Plateforme E-Learning SkinCure
              </p>
            </div>
          </div>

          <button 
            onClick={() => setIsAuthModalOpen(false)}
            className="liquid-btn p-1.5 rounded-xl text-slate-500 hover:text-rose-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Credentials Pill / Helper */}
        <div className="p-3.5 rounded-2xl bg-cyan-50/70 border border-cyan-200/80 space-y-1.5 text-xs text-cyan-950">
          <div className="flex items-center justify-between">
            <span className="font-bold flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-cyan-700" />
              Identifiants Officiels de l'Admin :
            </span>
            <button
              type="button"
              onClick={handleFillCredentials}
              className="text-[10px] font-black text-cyan-800 hover:underline bg-cyan-200/60 px-2 py-0.5 rounded-md"
            >
              Remplir automatiquement
            </button>
          </div>
          <div className="font-mono text-[11px] bg-white/80 px-2.5 py-1.5 rounded-xl border border-white flex items-center justify-between">
            <span>Utilisateur : <strong>admin</strong></span>
            <span>Mot de passe : <strong>admin</strong></span>
          </div>
        </div>

        {/* Error message */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-300 text-xs font-semibold text-rose-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-slate-500" />
              Nom d'utilisateur ou Email *
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-bold text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-slate-500" />
              Mot de passe *
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="•••••"
              className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-bold text-slate-900"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2 border-t border-white/40">
            <button
              type="button"
              onClick={() => setIsAuthModalOpen(false)}
              className="liquid-btn px-4 py-2 rounded-xl text-xs font-bold text-slate-700"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="liquid-btn-primary px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md"
            >
              <Key className="w-3.5 h-3.5" />
              {loading ? 'Vérification...' : 'Se Connecter (admin)'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};

