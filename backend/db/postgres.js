const { Pool } = require('pg');
const { seedUsers } = require('./seedData');
const { v4: uuidv4 } = require('uuid');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/skinecure',
  connectionTimeoutMillis: 2000,
});

let isPostgresConnected = false;

// In-Memory store with pedagogical structure (Levels > Chapters > Lessons [Video + PDF] > QCM)
let memoryStore = {
  users: [...seedUsers],
  levels: [], // Configured dynamically by Admin
  transactions: [],
  placementTest: {
    id: "test-placement-01",
    title: "Test de Positionnement & Diagnostic Initial SkinCure",
    description: "Ce test QCM permet à l'administration d'évaluer les connaissances de l'apprenant afin de lui affecter automatiquement ou manuellement le niveau approprié.",
    duration_minutes: 25,
    is_active: true,
    level_thresholds: [
      { 
        min_score: 0, 
        max_score: 40, 
        level_name: "Niveau 1 (Fondations & Barrière Cutanée)",
        competencies_description: "Acquisition des fondamentaux de l'épiderme, diagnostic du film hydrolipidique et protocoles d'hygiène pré-thérapeutique."
      },
      { 
        min_score: 41, 
        max_score: 75, 
        level_name: "Niveau 2 (Traitements Esthétiques & Peeling)",
        competencies_description: "Maîtrise des peelings superficiels à moyens, protocoles de relipidisation et cosmétologie clinique ciblée."
      },
      { 
        min_score: 76, 
        max_score: 100, 
        level_name: "Niveau 3 (Expertise & Formulation Active)",
        competencies_description: "Expertise en dermo-cosmétique avancée, formulation active sur-mesure et prise en charge des protocoles complexes."
      }
    ],
    questions: [
      {
        id: "q-1",
        question: "Quel est le pH physiologique moyen d'une barrière cutanée saine ?",
        options: ["pH 3.5 - 4.0", "pH 4.7 - 5.5", "pH 7.0 - 7.5", "pH 8.0 - 8.5"],
        correct_index: 1,
        points: 20
      },
      {
        id: "q-2",
        question: "Parmi ces lipides, lequel constitue le composant majoritaire de la matrice extracellulaire épidermique ?",
        options: ["Céramides (environ 50%)", "Triglycérides", "Squalène", "Acide oléique"],
        correct_index: 0,
        points: 20
      },
      {
        id: "q-3",
        question: "Quel acide de peeling nécessite obligatoirement une neutralisation chimique immédiate ?",
        options: ["Acide Salicylique (BHA)", "Acide Glycolique (AHA)", "Acide Trichloracétique (TCA)", "Rétinol encapsulé"],
        correct_index: 1,
        points: 20
      }
    ]
  },
  settings: {
    platformName: "SkinCure Academy",
    tagline: "Plateforme d'Enseignement Dermo-Cosmétique & Esthétique Médicale",
    supportEmail: "contact@skinecure.com",
    liquidTheme: "liquid-glass-ocean",
    accentColor: "#0ea5e9",
    currency: "DZD",
    currencySymbol: "DA",
    placementTestEnabled: true
  }
};

async function initDatabase() {
  try {
    const client = await pool.connect();
    isPostgresConnected = true;
    console.log('✅ Connecté avec succès à PostgreSQL !');
    client.release();
  } catch (err) {
    isPostgresConnected = false;
    console.warn('ℹ️ PostgreSQL non détecté localement ou en attente de démarrage.');
    console.warn('✨ Moteur haute-performance actif avec architecture Niveaux > Chapitres > Cours (Vidéo + PDF) > QCM en Dinar Algérien (DA).');
  }
}

const db = {
  isPostgres: () => isPostgresConnected,

  // --- NIVEAUX (LEVELS) ---
  async getLevels() {
    return memoryStore.levels;
  },

  async getLevelById(id) {
    return memoryStore.levels.find(l => l.id === id) || null;
  },

  async createLevel(data) {
    const newLevel = {
      id: `level-${Date.now()}`,
      title: data.title || `Niveau ${memoryStore.levels.length + 1}`,
      slug: (data.title || `niveau-${memoryStore.levels.length + 1}`).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: data.description || "",
      price_dzd: parseFloat(data.price_dzd) || 0,
      order_index: memoryStore.levels.length + 1,
      min_placement_score: parseInt(data.min_placement_score, 10) || 0,
      max_placement_score: parseInt(data.max_placement_score, 10) || 100,
      thumbnail_url: data.thumbnail_url || "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      badge: data.badge || "Niveau Certifiant",
      is_published: !!data.is_published,
      chapters: [], // Chapitres du niveau
      created_at: new Date().toISOString()
    };
    memoryStore.levels.push(newLevel);
    return newLevel;
  },

  async updateLevel(id, updates) {
    const index = memoryStore.levels.findIndex(l => l.id === id);
    if (index === -1) return null;
    memoryStore.levels[index] = {
      ...memoryStore.levels[index],
      ...updates,
      updated_at: new Date().toISOString()
    };
    return memoryStore.levels[index];
  },

  async deleteLevel(id) {
    const index = memoryStore.levels.findIndex(l => l.id === id);
    if (index === -1) return false;
    memoryStore.levels.splice(index, 1);
    return true;
  },

  async togglePublishLevel(id) {
    const level = memoryStore.levels.find(l => l.id === id);
    if (!level) return null;
    level.is_published = !level.is_published;
    return level;
  },

  // --- CHAPITRES (CHAPTERS) ---
  async addChapter(levelId, chapterData) {
    const level = memoryStore.levels.find(l => l.id === levelId);
    if (!level) return null;
    if (!level.chapters) level.chapters = [];
    
    const newChapter = {
      id: `chap-${Date.now()}`,
      title: chapterData.title || `Chapitre ${level.chapters.length + 1}`,
      description: chapterData.description || "",
      order_index: level.chapters.length + 1,
      passing_score_percent: parseInt(chapterData.passing_score_percent, 10) || 70, // Requis pour débloquer le prochain chapitre
      lessons: [], // Cours : Vidéo + PDF
      quiz: {
        id: `quiz-chap-${Date.now()}`,
        title: `QCM de Validation : ${chapterData.title || `Chapitre ${level.chapters.length + 1}`}`,
        passing_score: parseInt(chapterData.passing_score_percent, 10) || 70,
        questions: chapterData.quiz_questions || []
      }
    };
    level.chapters.push(newChapter);
    return newChapter;
  },

  async updateChapter(levelId, chapterId, updates) {
    const level = memoryStore.levels.find(l => l.id === levelId);
    if (!level || !level.chapters) return null;
    const chapter = level.chapters.find(c => c.id === chapterId);
    if (!chapter) return null;
    Object.assign(chapter, updates);
    return chapter;
  },

  async deleteChapter(levelId, chapterId) {
    const level = memoryStore.levels.find(l => l.id === levelId);
    if (!level || !level.chapters) return false;
    const index = level.chapters.findIndex(c => c.id === chapterId);
    if (index === -1) return false;
    level.chapters.splice(index, 1);
    return true;
  },

  // --- COURS / CONTENUS DE CHAPITRE (VIDÉOS PAR LIEN + PDFS PAR LIEN) ---
  async addLesson(levelId, chapterId, lessonData) {
    const level = memoryStore.levels.find(l => l.id === levelId);
    if (!level || !level.chapters) return null;
    const chapter = level.chapters.find(c => c.id === chapterId);
    if (!chapter) return null;
    if (!chapter.lessons) chapter.lessons = [];

    const itemType = lessonData.type || (
      lessonData.video_url && !lessonData.pdf_url ? 'video' :
      !lessonData.video_url && lessonData.pdf_url ? 'pdf' : 'course'
    );

    const newLesson = {
      id: `les-${Date.now()}`,
      title: lessonData.title || (itemType === 'video' ? `Vidéo ${chapter.lessons.length + 1}` : itemType === 'pdf' ? `Support PDF ${chapter.lessons.length + 1}` : `Cours ${chapter.lessons.length + 1}`),
      type: itemType, // 'video' | 'pdf' | 'course'
      video_url: (lessonData.video_url || "").trim(), // Lien direct vidéo (YouTube, Vimeo, Drive...)
      pdf_url: (lessonData.pdf_url || "").trim(),     // Lien direct PDF (Drive, Cloud, direct URL)
      pdf_name: (lessonData.pdf_name || (lessonData.title ? `${lessonData.title}.pdf` : "Support-Clinique.pdf")).trim(),
      duration_minutes: parseInt(lessonData.duration_minutes, 10) || 20,
      content_text: lessonData.content_text || "",
      order_index: chapter.lessons.length + 1,
      created_at: new Date().toISOString()
    };
    chapter.lessons.push(newLesson);
    return newLesson;
  },

  async updateLesson(levelId, chapterId, lessonId, updates) {
    const level = memoryStore.levels.find(l => l.id === levelId);
    if (!level || !level.chapters) return null;
    const chapter = level.chapters.find(c => c.id === chapterId);
    if (!chapter || !chapter.lessons) return null;
    const lesson = chapter.lessons.find(l => l.id === lessonId);
    if (!lesson) return null;
    if (updates.video_url !== undefined) updates.video_url = updates.video_url.trim();
    if (updates.pdf_url !== undefined) updates.pdf_url = updates.pdf_url.trim();
    if (!updates.type && (updates.video_url !== undefined || updates.pdf_url !== undefined)) {
      const v = updates.video_url !== undefined ? updates.video_url : lesson.video_url;
      const p = updates.pdf_url !== undefined ? updates.pdf_url : lesson.pdf_url;
      updates.type = v && !p ? 'video' : !v && p ? 'pdf' : 'course';
    }
    Object.assign(lesson, updates);
    return lesson;
  },

  async deleteLesson(levelId, chapterId, lessonId) {
    const level = memoryStore.levels.find(l => l.id === levelId);
    if (!level || !level.chapters) return false;
    const chapter = level.chapters.find(c => c.id === chapterId);
    if (!chapter || !chapter.lessons) return false;
    const index = chapter.lessons.findIndex(l => l.id === lessonId);
    if (index === -1) return false;
    chapter.lessons.splice(index, 1);
    return true;
  },

  // --- QCM DE PASSAGE DE CHAPITRE ---
  async updateChapterQuiz(levelId, chapterId, quizData) {
    const level = memoryStore.levels.find(l => l.id === levelId);
    if (!level || !level.chapters) return null;
    const chapter = level.chapters.find(c => c.id === chapterId);
    if (!chapter) return null;
    
    chapter.quiz = {
      ...chapter.quiz,
      ...quizData,
      passing_score: parseInt(quizData.passing_score, 10) || chapter.passing_score_percent || 70
    };
    chapter.passing_score_percent = chapter.quiz.passing_score;
    return chapter.quiz;
  },

  async submitChapterQuiz(levelId, chapterId, answers = {}) {
    const level = memoryStore.levels.find(l => l.id === levelId);
    if (!level || !level.chapters) return null;
    const chapIndex = level.chapters.findIndex(c => c.id === chapterId);
    if (chapIndex === -1) return null;
    const chapter = level.chapters[chapIndex];
    const quiz = chapter.quiz || { questions: [], passing_score: chapter.passing_score_percent || 70 };
    
    let correctCount = 0;
    const totalQuestions = quiz.questions?.length || 0;
    if (totalQuestions > 0) {
      quiz.questions.forEach((q, idx) => {
        const userAns = answers[q.id] !== undefined ? answers[q.id] : answers[idx];
        if (userAns === q.correct_index) {
          correctCount++;
        }
      });
    }

    const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;
    const passingScore = quiz.passing_score || 70;
    const passed = scorePercent >= passingScore;
    const nextChapter = level.chapters[chapIndex + 1] || null;

    return {
      passed,
      score: scorePercent,
      correctCount,
      totalQuestions,
      passing_score: passingScore,
      current_chapter_title: chapter.title,
      next_chapter: nextChapter ? { id: nextChapter.id, title: nextChapter.title } : null,
      message: passed 
        ? (nextChapter ? `Félicitations ! Vous avez validé ${chapter.title} avec ${scorePercent}%. ${nextChapter.title} est maintenant débloqué !` : `Félicitations ! Vous avez validé le dernier chapitre de ce niveau avec succès !`)
        : `Score obtenu : ${scorePercent}%. Le score minimum requis est de ${passingScore}%. Veuillez réviser les vidéos et supports PDF de ce chapitre pour retenter le QCM.`
    };
  },

  // --- TEST QCM DE POSITIONNEMENT INITIAL ---
  async getPlacementTest() {
    return memoryStore.placementTest;
  },

  async updatePlacementTest(testData) {
    memoryStore.placementTest = {
      ...memoryStore.placementTest,
      ...testData,
      updated_at: new Date().toISOString()
    };
    return memoryStore.placementTest;
  },

  // --- APPRENANTS & AFFECTATION DE NIVEAU ---
  async getUsers(role = null) {
    if (role) {
      return memoryStore.users.filter(u => u.role === role);
    }
    return memoryStore.users;
  },

  async getUserById(id) {
    return memoryStore.users.find(u => u.id === id) || null;
  },

  async getUserByEmail(email) {
    if (!email) return null;
    const clean = email.trim().toLowerCase();
    return memoryStore.users.find(u => 
      u.email.toLowerCase() === clean || 
      (u.username && u.username.toLowerCase() === clean) ||
      (clean === 'admin' && u.role === 'admin') ||
      (clean === 'admin@skinecure.com' && u.role === 'admin')
    ) || null;
  },

  async getUserByIdentifier(identifier) {
    return this.getUserByEmail(identifier);
  },

  async toggleUserStatus(id) {
    const user = memoryStore.users.find(u => u.id === id);
    if (!user) return null;
    user.status = user.status === 'active' ? 'suspended' : 'active';
    return user;
  },

  async assignUserLevel(userId, levelId, placementScore = null) {
    const user = memoryStore.users.find(u => u.id === userId);
    if (!user) return null;
    user.assigned_level_id = levelId;
    if (placementScore !== null) user.placement_score = placementScore;
    return user;
  },

  async createUser(userData) {
    const newUser = {
      id: `u-${Date.now()}`,
      email: userData.email,
      password_hash: userData.password_hash || "demo_hash",
      full_name: userData.full_name,
      role: userData.role || "student",
      specialty: userData.specialty || "Praticien Dermo-Cosmétique",
      assigned_level_id: userData.assigned_level_id || null,
      placement_score: userData.placement_score || null,
      avatar_url: userData.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(userData.full_name)}`,
      status: "active",
      created_at: new Date().toISOString()
    };
    memoryStore.users.push(newUser);
    return newUser;
  },

  // --- ANALYTICS (EN DINAR ALGÉRIEN DA) ---
  async getAnalytics() {
    const totalStudents = memoryStore.users.filter(u => u.role === 'student').length;
    const totalLevels = memoryStore.levels.length;
    const totalChapters = memoryStore.levels.reduce((acc, l) => acc + (l.chapters?.length || 0), 0);
    const totalLessons = memoryStore.levels.reduce((acc, l) => 
      acc + (l.chapters?.reduce((cAcc, chap) => cAcc + (chap.lessons?.length || 0), 0) || 0), 0);
    const totalRevenueDZD = memoryStore.transactions.reduce((acc, tx) => acc + (tx.amount || 0), 0);

    return {
      overview: {
        totalRevenue: totalRevenueDZD,
        currency: "DA",
        totalStudents,
        totalLevels,
        totalChapters,
        totalLessons,
        completionRate: 0,
        averageRating: 0
      },
      recentTransactions: memoryStore.transactions,
      revenueByMonth: [
        { month: "Juin", amount: 0 },
        { month: "Juil", amount: 0 },
        { month: "Août", amount: 0 },
        { month: "Sept", amount: 0 },
        { month: "Oct", amount: 0 },
        { month: "Nov", amount: totalRevenueDZD }
      ]
    };
  },

  // --- SETTINGS ---
  async getSettings() {
    return memoryStore.settings;
  },

  async updateSettings(newSettings) {
    memoryStore.settings = { ...memoryStore.settings, ...newSettings };
    return memoryStore.settings;
  }
};

module.exports = {
  pool,
  initDatabase,
  db
};
