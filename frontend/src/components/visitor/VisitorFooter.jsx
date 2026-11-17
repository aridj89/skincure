import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import { ShieldCheck, Heart, Mail, Phone, MapPin, Coins } from 'lucide-react';

export const VisitorFooter = () => {
  const { setVisitorTab, setViewMode } = useAdmin();

  return (
    <footer className="mt-16 border-t border-white/60 bg-white/20 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="SkinCure Logo" className="h-10 w-auto object-contain" />
              <div>
                <span className="text-sm font-black text-slate-900 block leading-tight">
                  SkinCure Academy
                </span>
                <span className="text-[10px] font-bold text-cyan-800">
                  Académie Dermo-Cosmétique Algérienne
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 font-medium max-w-sm leading-relaxed">
              Première plateforme d'enseignement médical et clinique en dermo-cosmétique en Algérie. 
              Parcours certifiants par niveaux, cours vidéos haute définition, supports PDF et QCM éliminatoires.
            </p>

            <div className="inline-flex items-center gap-2 text-[11px] font-bold text-cyan-950 bg-white/70 px-3 py-1 rounded-xl border border-white">
              <Coins className="w-3.5 h-3.5 text-cyan-700" />
              <span>Tarification 100% en Dinar Algérien (DZD / DA)</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs font-semibold text-slate-600">
              <li>
                <button onClick={() => setVisitorTab('home')} className="hover:text-cyan-800 transition-colors">
                  Accueil (Home)
                </button>
              </li>
              <li>
                <button onClick={() => setVisitorTab('about')} className="hover:text-cyan-800 transition-colors">
                  À Propos de SkinCure
                </button>
              </li>
              <li>
                <button onClick={() => setVisitorTab('levels')} className="hover:text-cyan-800 transition-colors">
                  Niveaux & Formations
                </button>
              </li>
              <li>
                <button onClick={() => setVisitorTab('placement-test')} className="hover:text-cyan-800 transition-colors">
                  Test Diagnostique QCM
                </button>
              </li>
              <li>
                <button onClick={() => setVisitorTab('contact')} className="hover:text-cyan-800 transition-colors">
                  Contact & Inscriptions
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Administration */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900">
              Accès & Contact
            </h4>
            <ul className="space-y-2 text-xs font-medium text-slate-600">
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-cyan-700 shrink-0" />
                <span>Alger, Algérie</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-cyan-700 shrink-0" />
                <span>contact@skinecure.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cyan-700 shrink-0" />
                <span>+213 (0) 550 XX XX XX</span>
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={() => setViewMode('admin')}
                className="liquid-btn px-3 py-1.5 rounded-xl text-xs font-bold text-slate-800 hover:text-cyan-900 flex items-center gap-1.5 border border-white"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-700" />
                Accès Direction (Admin)
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-white/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 font-medium">
          <div>
            © {new Date().getFullYear()} SkinCure Academy Algérie. Tous droits réservés.
          </div>
          <div>
            Design Liquid Glass • Fond animé HD • Devise : Dinar Algérien (DA)
          </div>
        </div>

      </div>
    </footer>
  );
};
