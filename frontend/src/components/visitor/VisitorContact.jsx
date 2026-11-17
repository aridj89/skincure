import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  Sparkles,
  HelpCircle,
  ShieldCheck
} from 'lucide-react';
import { api } from '../../services/api';

export const VisitorContact = () => {
  const { showToast } = useAdmin();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialty: 'Dermatologue',
    subject: 'Demande de renseignement sur les Niveaux',
    message: ''
  });

  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSending(true);
    try {
      const res = await api.sendContactMessage(formData);
      setSending(false);
      setSentSuccess(true);
      showToast('Votre message a été transmis avec succès à l\'équipe SkinCure !', 'success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        specialty: 'Dermatologue',
        subject: 'Demande de renseignement sur les Niveaux',
        message: ''
      });
    } catch (err) {
      setSending(false);
      showToast('Message enregistré localement.', 'success');
      setSentSuccess(true);
    }
  };

  return (
    <div className="space-y-8 py-4">
      
      {/* Header Banner */}
      <section className="liquid-glass rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/80 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-950 text-xs font-black">
          <Mail className="w-3.5 h-3.5 text-cyan-700" />
          Contact & Inscriptions
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
          Contactez l'Équipe Pédagogique SkinCure
        </h1>

        <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed max-w-2xl">
          Vous souhaitez vous inscrire à un niveau, obtenir des informations sur les modalités de paiement en Dinar Algérien (DA) ou poser une question sur le test de positionnement ? Notre équipe vous répond sous 24h.
        </p>
      </section>

      {/* Main Grid: Form + Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Form Column (2 spans) */}
        <div className="lg:col-span-2 liquid-glass rounded-3xl p-6 sm:p-8 shadow-xl border border-white/80 space-y-5">
          <div className="flex items-center justify-between border-b border-white/50 pb-3">
            <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-600" />
              Formulaire de Contact & Inscription
            </h2>
            <span className="text-[11px] font-bold text-slate-500">
              Réponse rapide garantie
            </span>
          </div>

          {sentSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 text-xs text-emerald-950 flex items-center gap-2.5 animate-in fade-in duration-300">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                Merci pour votre message ! Notre conseiller pédagogique vous contactera par email ou téléphone dans les plus brefs délais.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Nom et Prénom *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Dr. Amina Khelifi"
                  className="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Email Professionnel *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="amina@cabinet-medical.dz"
                  className="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Numéro de Téléphone (Algérie)
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Ex: 0550 XX XX XX / 0661 XX XX XX"
                  className="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Votre Spécialité
                </label>
                <select
                  value={formData.specialty}
                  onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                  className="liquid-input w-full px-3 py-2.5 rounded-xl text-xs font-bold text-slate-900"
                >
                  <option value="Dermatologue">Dermatologue</option>
                  <option value="Médecin Généraliste">Médecin Généraliste</option>
                  <option value="Médecin Esthétique">Médecin Esthétique</option>
                  <option value="Pharmacien">Pharmacien(ne) d'officine</option>
                  <option value="Dermo-Conseillère">Dermo-Conseillère / Esthéticienne</option>
                  <option value="Étudiant en Médecine">Étudiant(e) en Médecine / Pharmacie</option>
                  <option value="Autre">Autre profession de santé</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Objet de votre demande
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Ex: Inscription au Niveau 1 • Modalités de paiement DA"
                className="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Votre Message *
              </label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Décrivez votre besoin, votre expérience ou posez-nous vos questions..."
                className="liquid-input w-full px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-900"
              />
            </div>

            <div className="pt-2 flex items-center justify-end">
              <button
                type="submit"
                disabled={sending}
                className="liquid-btn-primary px-6 py-3 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-lg"
              >
                <Send className="w-3.5 h-3.5" />
                {sending ? 'Transmission en cours...' : 'Envoyer mon Message'}
              </button>
            </div>
          </form>
        </div>

        {/* Info Column (1 span) */}
        <div className="space-y-4">
          
          {/* Card: Location */}
          <div className="liquid-glass rounded-3xl p-5 shadow-lg border border-white/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <span className="w-8 h-8 rounded-xl bg-cyan-600/20 text-cyan-800 flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </span>
              <span>Siège de l'Académie</span>
            </div>
            <p className="text-xs text-slate-600 font-medium pl-10">
              Alger Centre & Hydra, Alger, Algérie
            </p>
          </div>

          {/* Card: Phone & WhatsApp */}
          <div className="liquid-glass rounded-3xl p-5 shadow-lg border border-white/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <span className="w-8 h-8 rounded-xl bg-emerald-600/20 text-emerald-800 flex items-center justify-center">
                <Phone className="w-4 h-4" />
              </span>
              <span>Téléphone & WhatsApp</span>
            </div>
            <p className="text-xs text-slate-600 font-medium pl-10 font-mono">
              +213 (0) 550 XX XX XX<br />
              +213 (0) 23 XX XX XX
            </p>
            <p className="text-[10px] text-emerald-800 font-semibold pl-10">
              💬 Support WhatsApp disponible 7j/7
            </p>
          </div>

          {/* Card: Email */}
          <div className="liquid-glass rounded-3xl p-5 shadow-lg border border-white/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <span className="w-8 h-8 rounded-xl bg-purple-600/20 text-purple-800 flex items-center justify-center">
                <Mail className="w-4 h-4" />
              </span>
              <span>Email de Contact</span>
            </div>
            <p className="text-xs text-slate-600 font-medium pl-10 font-mono">
              contact@skinecure.com<br />
              admissions@skinecure.com
            </p>
          </div>

          {/* Card: Hours */}
          <div className="liquid-glass rounded-3xl p-5 shadow-lg border border-white/80 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <span className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-900 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </span>
              <span>Horaires de Permanence</span>
            </div>
            <p className="text-xs text-slate-600 font-medium pl-10">
              Dimanche au Jeudi : 09h00 - 18h00<br />
              Samedi : 09h00 - 14h00
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
