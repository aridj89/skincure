import React, { useState, useMemo } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit3, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Users, 
  BookOpen, 
  Sparkles,
  Layers,
  ChevronRight,
  Eye
} from 'lucide-react';

export const CourseManager = () => {
  const { 
    courses, 
    handleTogglePublish, 
    handleDeleteCourse, 
    setIsCourseModalOpen, 
    setSelectedCourse 
  } = useAdmin();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const categories = [
    { id: 'all', label: 'Toutes les catégories' },
    { id: 'Dermatologie Fondamentale', label: 'Dermatologie Fondamentale' },
    { id: 'Traitements Esthétiques', label: 'Traitements Esthétiques' },
    { id: 'Formulation & R&D', label: 'Formulation & R&D' },
    { id: 'Diagnostic Clinique', label: 'Diagnostic Clinique' },
  ];

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchSearch = course.title.toLowerCase().includes(search.toLowerCase()) ||
                          course.description?.toLowerCase().includes(search.toLowerCase()) ||
                          course.category?.toLowerCase().includes(search.toLowerCase());
      
      const matchCategory = selectedCategory === 'all' || 
                            course.category.toLowerCase() === selectedCategory.toLowerCase();

      const matchStatus = selectedStatus === 'all' ||
                          (selectedStatus === 'published' && course.is_published) ||
                          (selectedStatus === 'draft' && !course.is_published);

      return matchSearch && matchCategory && matchStatus;
    });
  }, [courses, search, selectedCategory, selectedStatus]);

  const handleEdit = (course) => {
    setSelectedCourse(course);
    setIsCourseModalOpen(true);
  };

  const handleCreateNew = () => {
    setSelectedCourse(null);
    setIsCourseModalOpen(true);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header & Search bar */}
      <div className="liquid-glass rounded-3xl p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-cyan-600/20 text-cyan-800 flex items-center justify-center">
                <BookOpen className="w-4 h-4" />
              </span>
              Gestion des Formations & Protocoles
            </h2>
            <p className="mt-1 text-xs text-slate-600 font-medium">
              Concevez, éditez et publiez les programmes d'enseignement pour praticiens et dermatologues.
            </p>
          </div>

          <button
            onClick={handleCreateNew}
            className="liquid-btn-primary px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg"
          >
            <Plus className="w-4 h-4" />
            Créer une Nouvelle Formation
          </button>
        </div>

        {/* Filter Controls Row */}
        <div className="mt-6 pt-4 border-t border-white/60 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          
          {/* Search Field */}
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher par titre ou mot-clé..."
              className="liquid-input w-full pl-10 pr-4 py-2 rounded-2xl text-xs font-medium text-slate-800 placeholder-slate-500"
            />
          </div>

          {/* Categories Pill Scroller */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-cyan-600 to-sky-600 text-white shadow-md border border-white/40'
                    : 'bg-white/40 text-slate-700 hover:bg-white/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Status Select */}
          <div className="flex items-center gap-2">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="liquid-input px-3 py-2 rounded-xl text-xs font-bold text-slate-800"
            >
              <option value="all">Tous les statuts</option>
              <option value="published">Publiés uniquement</option>
              <option value="draft">Brouillons uniquement</option>
            </select>
          </div>

        </div>
      </div>

      {/* Courses List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map((course) => {
          const moduleCount = course.modules?.length || 0;
          const lessonCount = course.modules?.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) || 0;

          return (
            <div 
              key={course.id} 
              className="liquid-glass rounded-3xl p-5 shadow-lg flex flex-col justify-between hover:shadow-2xl transition-all duration-300 group"
            >
              <div>
                {/* Course Thumbnail & Status Overlay */}
                <div className="relative rounded-2xl overflow-hidden h-44 mb-4 border border-white/60 shadow-inner">
                  <img 
                    src={course.thumbnail_url} 
                    alt={course.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-black/20" />
                  
                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-xl bg-white/70 backdrop-blur-md text-slate-900 border border-white">
                    {course.category}
                  </span>

                  {/* Level & Badge */}
                  <span className="absolute bottom-3 left-3 text-[10px] font-bold px-2.5 py-0.5 rounded-lg bg-sky-950/80 text-cyan-300 backdrop-blur-sm">
                    {course.level}
                  </span>

                  {/* Publish Status Toggle Pill */}
                  <button
                    onClick={() => handleTogglePublish(course.id)}
                    title="Cliquer pour basculer la publication"
                    className={`absolute top-3 right-3 text-[11px] font-bold px-3 py-1 rounded-xl backdrop-blur-md border shadow-md flex items-center gap-1.5 transition-all ${
                      course.is_published
                        ? 'bg-emerald-500/85 text-white border-emerald-300 hover:bg-emerald-600'
                        : 'bg-amber-500/85 text-white border-amber-300 hover:bg-amber-600'
                    }`}
                  >
                    {course.is_published ? (
                      <>
                        <CheckCircle className="w-3.5 h-3.5" />
                        Publié
                      </>
                    ) : (
                      <>
                        <Clock className="w-3.5 h-3.5" />
                        Brouillon
                      </>
                    )}
                  </button>
                </div>

                {/* Course Title & Description */}
                <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-cyan-900 transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {course.subtitle || course.description}
                </p>

                {/* Modules & Curriculum Summary */}
                <div className="mt-3.5 flex items-center gap-3 text-[11px] text-slate-500 font-medium">
                  <span className="flex items-center gap-1 bg-white/40 px-2 py-0.5 rounded-md">
                    <Layers className="w-3 h-3 text-cyan-700" />
                    {moduleCount} modules
                  </span>
                  <span className="flex items-center gap-1 bg-white/40 px-2 py-0.5 rounded-md">
                    <Clock className="w-3 h-3 text-cyan-700" />
                    {course.duration_hours}h
                  </span>
                  <span className="flex items-center gap-1 bg-white/40 px-2 py-0.5 rounded-md">
                    <Users className="w-3 h-3 text-cyan-700" />
                    {course.students_count || 0} inscrits
                  </span>
                </div>
              </div>

              {/* Price & Action Footer */}
              <div className="mt-5 pt-3.5 border-t border-white/60 flex items-center justify-between">
                <div>
                  <span className="text-lg font-black text-slate-900">
                    {course.price > 0 ? `${course.price} €` : 'Gratuit'}
                  </span>
                  <span className="text-[10px] text-slate-500 block">Accès à vie</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleEdit(course)}
                    className="liquid-btn px-3 py-1.5 rounded-xl text-xs font-bold text-slate-800 hover:text-cyan-900 flex items-center gap-1 shadow-sm"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-cyan-700" />
                    Éditer
                  </button>

                  <button
                    onClick={() => handleDeleteCourse(course.id)}
                    title="Supprimer la formation"
                    className="liquid-btn p-1.5 rounded-xl text-slate-400 hover:text-rose-600 shadow-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredCourses.length === 0 && (
        <div className="liquid-glass rounded-3xl p-12 text-center shadow-xl">
          <BookOpen className="w-12 h-12 text-cyan-600/50 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">Aucune formation ne correspond à vos critères</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Essayez de modifier votre recherche ou réinitialisez les filtres par catégorie.
          </p>
          <button
            onClick={() => { setSearch(''); setSelectedCategory('all'); setSelectedStatus('all'); }}
            className="mt-4 liquid-btn px-4 py-2 rounded-xl text-xs font-bold text-slate-800"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}

    </div>
  );
};

