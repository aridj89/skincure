import React, { useState, useMemo } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  Users, 
  Search, 
  UserPlus, 
  Layers, 
  HelpCircle, 
  CheckCircle, 
  XCircle, 
  X, 
  UserCheck, 
  Award,
  Sparkles 
} from 'lucide-react';

export const StudentsManager = () => {
  const { 
    students, 
    levels,
    placementTest,
    handleToggleStudentStatus, 
    handleCreateStudent,
    handleAssignStudentLevel,
    isStudentModalOpen,
    setIsStudentModalOpen 
  } = useAdmin();

  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');

  const [newStudentData, setNewStudentData] = useState({
    full_name: '',
    email: '',
    specialty: 'Dermatologue Praticien',
    assigned_level_id: '',
    placement_score: ''
  });

  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const matchSearch = student.full_name?.toLowerCase().includes(search.toLowerCase()) ||
                          student.email?.toLowerCase().includes(search.toLowerCase()) ||
                          student.specialty?.toLowerCase().includes(search.toLowerCase());
      const matchLevel = levelFilter === 'all' || student.assigned_level_id === levelFilter;
      return matchSearch && matchLevel;
    });
  }, [students, search, levelFilter]);

  const handleSubmitNewStudent = (e) => {
    e.preventDefault();
    if (!newStudentData.full_name || !newStudentData.email) return;
    handleCreateStudent({
      ...newStudentData,
      placement_score: newStudentData.placement_score ? parseInt(newStudentData.placement_score, 10) : null
    });
    setNewStudentData({ 
      full_name: '', 
      email: '', 
      specialty: 'Dermatologue Praticien',
      assigned_level_id: '',
      placement_score: ''
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Header Card */}
      <div className="liquid-glass rounded-3xl p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-cyan-600/20 text-cyan-800 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </span>
              Gestion des Apprenants & Affectation des Niveaux
            </h2>
            <p className="mt-1 text-xs text-slate-600 font-medium">
              Consultez les résultats au test QCM de positionnement initial et assignez le niveau d'enseignement approprié à chaque praticien.
            </p>
          </div>

          <button
            onClick={() => setIsStudentModalOpen(true)}
            className="liquid-btn-primary px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg"
          >
            <UserPlus className="w-4 h-4" />
            Inscrire un Apprenant
          </button>
        </div>

        {/* Filter Bar */}
        <div className="mt-6 pt-4 border-t border-white/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher par nom, email ou spécialité..."
              className="liquid-input w-full pl-10 pr-4 py-2 rounded-2xl text-xs font-medium text-slate-800 placeholder-slate-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="liquid-input px-3 py-2 rounded-xl text-xs font-bold text-slate-800 w-full sm:w-auto"
            >
              <option value="all">Tous les niveaux</option>
              {levels.map(l => (
                <option key={l.id} value={l.id}>{l.title}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="liquid-glass rounded-3xl p-4 sm:p-6 shadow-xl overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              <th className="pb-3 pl-2">Apprenant</th>
              <th className="pb-3">Spécialité</th>
              <th className="pb-3">Score QCM d'Entrée</th>
              <th className="pb-3">Niveau d'Étude Assigné</th>
              <th className="pb-3">Statut</th>
              <th className="pb-3 text-right pr-2">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/40">
            {filteredStudents.map((student) => {
              const assignedLevel = levels.find(l => l.id === student.assigned_level_id);

              return (
                <tr key={student.id} className="hover:bg-white/40 transition-colors group">
                  <td className="py-3.5 pl-2">
                    <div className="flex items-center gap-3">
                      <img 
                        src={student.avatar_url || '/logo.png'} 
                        alt={student.full_name} 
                        className="w-9 h-9 rounded-xl object-contain bg-white/70 border border-white/80 shadow-xs"
                      />
                      <div>
                        <div className="text-xs font-bold text-slate-900 group-hover:text-cyan-900">
                          {student.full_name}
                        </div>
                        <div className="text-[11px] text-slate-500 font-medium">
                          {student.email}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5">
                    <span className="text-xs font-semibold text-slate-700 bg-white/50 px-2.5 py-1 rounded-lg border border-white/60">
                      {student.specialty || 'Dermo-Cosmétique'}
                    </span>
                  </td>

                  {/* Placement QCM Score */}
                  <td className="py-3.5">
                    {student.placement_score !== null && student.placement_score !== undefined ? (
                      <div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-black bg-cyan-100 text-cyan-950 border border-cyan-200">
                          <Award className="w-3.5 h-3.5 text-cyan-700" />
                          Score : {student.placement_score}%
                        </span>
                        {(() => {
                          const threshold = placementTest?.level_thresholds?.find(
                            th => student.placement_score >= th.min_score && student.placement_score <= th.max_score
                          );
                          const comp = threshold?.competencies_description || assignedLevel?.description;
                          return comp ? (
                            <p className="text-[10px] text-slate-500 font-medium line-clamp-1 max-w-[200px] mt-1" title={comp}>
                              💡 {comp}
                            </p>
                          ) : null;
                        })()}
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-400 italic">En attente de passage</span>
                    )}
                  </td>

                  {/* Assigned Level (Admin can select/change level) */}
                  <td className="py-3.5">
                    <select
                      value={student.assigned_level_id || ''}
                      onChange={(e) => handleAssignStudentLevel(student.id, e.target.value || null, student.placement_score)}
                      className="liquid-input px-2.5 py-1.5 rounded-xl text-xs font-bold text-slate-900"
                    >
                      <option value="">Non affecté (En attente)</option>
                      {levels.map(l => (
                        <option key={l.id} value={l.id}>{l.title}</option>
                      ))}
                    </select>
                  </td>

                  {/* Status */}
                  <td className="py-3.5">
                    <button
                      onClick={() => handleToggleStudentStatus(student.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all ${
                        student.status === 'active'
                          ? 'bg-emerald-500/20 text-emerald-800 border-emerald-400/40'
                          : 'bg-rose-500/20 text-rose-800 border-rose-400/40'
                      }`}
                    >
                      {student.status === 'active' ? 'Actif' : 'Suspendu'}
                    </button>
                  </td>

                  <td className="py-3.5 text-right pr-2">
                    <button
                      onClick={() => handleToggleStudentStatus(student.id)}
                      className="liquid-btn px-2.5 py-1 rounded-xl text-xs font-bold text-slate-700 hover:text-cyan-900"
                    >
                      {student.status === 'active' ? 'Suspendre' : 'Réactiver'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredStudents.length === 0 && (
          <div className="py-12 text-center text-slate-500 text-xs">
            <Users className="w-8 h-8 mx-auto text-cyan-600/40 mb-2" />
            Aucun apprenant enregistré pour le moment. Cliquez sur "Inscrire un Apprenant" pour ajouter un praticien.
          </div>
        )}
      </div>

      {/* Modal Inscription */}
      {isStudentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xl bg-sky-950/40 animate-in fade-in duration-200">
          <div className="liquid-glass-modal rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-white/80 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/40 pb-3">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-cyan-600" />
                Inscrire un Nouvel Apprenant
              </h3>
              <button 
                onClick={() => setIsStudentModalOpen(false)}
                className="liquid-btn p-1.5 rounded-xl text-slate-500 hover:text-rose-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitNewStudent} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Nom et Prénom *</label>
                <input
                  type="text"
                  required
                  value={newStudentData.full_name}
                  onChange={(e) => setNewStudentData({ ...newStudentData, full_name: e.target.value })}
                  placeholder="Ex: Dr. Sarah Benali"
                  className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-semibold text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Email Professionnel *</label>
                <input
                  type="email"
                  required
                  value={newStudentData.email}
                  onChange={(e) => setNewStudentData({ ...newStudentData, email: e.target.value })}
                  placeholder="Ex: sarah@clinique.dz"
                  className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Spécialité</label>
                <input
                  type="text"
                  value={newStudentData.specialty}
                  onChange={(e) => setNewStudentData({ ...newStudentData, specialty: e.target.value })}
                  placeholder="Dermatologue, Pharmacien, Esthéticienne..."
                  className="liquid-input w-full px-3 py-2 rounded-xl text-xs font-medium text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Niveau Assigné</label>
                  <select
                    value={newStudentData.assigned_level_id}
                    onChange={(e) => setNewStudentData({ ...newStudentData, assigned_level_id: e.target.value })}
                    className="liquid-input w-full px-2.5 py-2 rounded-xl text-xs font-bold text-slate-900"
                  >
                    <option value="">Sélectionner...</option>
                    {levels.map(l => (
                      <option key={l.id} value={l.id}>{l.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">Score Test (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={newStudentData.placement_score}
                    onChange={(e) => {
                      const val = e.target.value;
                      const num = parseInt(val, 10);
                      let autoLevelId = newStudentData.assigned_level_id;
                      if (!isNaN(num) && levels.length > 0) {
                        const match = levels.find(l => num >= l.min_placement_score && num <= l.max_placement_score);
                        if (match) autoLevelId = match.id;
                      }
                      setNewStudentData({ ...newStudentData, placement_score: val, assigned_level_id: autoLevelId });
                    }}
                    placeholder="Ex: 75"
                    className="liquid-input w-full px-2.5 py-2 rounded-xl text-xs text-center font-bold"
                  />
                </div>
              </div>

              {/* Description des Compétences selon le score QCM saisi */}
              {newStudentData.placement_score !== '' && (() => {
                const scoreNum = parseInt(newStudentData.placement_score, 10);
                const matchTh = placementTest?.level_thresholds?.find(th => scoreNum >= th.min_score && scoreNum <= th.max_score);
                const matchLev = levels.find(l => scoreNum >= l.min_placement_score && scoreNum <= l.max_placement_score);
                const desc = matchTh?.competencies_description || matchLev?.description;
                return desc ? (
                  <div className="p-2.5 rounded-xl bg-cyan-50/70 border border-cyan-200/80 text-[11px] text-cyan-950">
                    <strong className="font-bold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-700" />
                      Compétences associées à ce score QCM ({scoreNum}%) :
                    </strong>
                    <p className="mt-0.5 text-slate-700 font-medium">{desc}</p>
                  </div>
                ) : null;
              })()}

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-white/40">
                <button
                  type="button"
                  onClick={() => setIsStudentModalOpen(false)}
                  className="liquid-btn px-4 py-2 rounded-xl text-xs font-bold text-slate-700"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="liquid-btn-primary px-5 py-2 rounded-xl text-xs font-bold"
                >
                  Valider l'Inscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
