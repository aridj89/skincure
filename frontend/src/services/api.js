// SkinCure Admin API Client - Devise Dinar Algérien (DA)
// Connecte directement le backend Express 5001 pour éviter toute latence de proxy Vite
const API_BASE = (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))
  ? `http://${window.location.hostname}:5001/api`
  : '/api';

export const api = {
  // --- AUTHENTICATION ---
  async login(username, password) {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      return await res.json();
    } catch (err) {
      return { error: 'Erreur réseau connexion' };
    }
  },

  async getMe() {
    try {
      const res = await fetch(`${API_BASE}/auth/me`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // --- CONTACT ---
  async sendContactMessage(data) {
    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return await res.json();
    } catch (err) {
      return { success: true, message: "Votre message a bien été pris en compte." };
    }
  },

  // --- HEALTH & STATUS ---
  async getHealth() {
    try {
      const res = await fetch(`${API_BASE}/health`);
      return await res.json();
    } catch (err) {
      return { status: 'offline', currency: 'DZD (DA)' };
    }
  },

  // --- NIVEAUX (LEVELS) ---
  async getLevels() {
    try {
      const res = await fetch(`${API_BASE}/levels`);
      return await res.json();
    } catch (err) {
      console.warn('API getLevels error:', err);
      return [];
    }
  },

  async getLevelById(id) {
    const res = await fetch(`${API_BASE}/levels/${id}`);
    return await res.json();
  },

  async createLevel(data) {
    const res = await fetch(`${API_BASE}/levels`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  async updateLevel(id, data) {
    const res = await fetch(`${API_BASE}/levels/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  async deleteLevel(id) {
    const res = await fetch(`${API_BASE}/levels/${id}`, { method: 'DELETE' });
    return await res.json();
  },

  async togglePublishLevel(id) {
    const res = await fetch(`${API_BASE}/levels/${id}/publish`, { method: 'PATCH' });
    return await res.json();
  },

  // --- CHAPITRES ---
  async addChapter(levelId, chapterData) {
    const res = await fetch(`${API_BASE}/levels/${levelId}/chapters`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(chapterData)
    });
    return await res.json();
  },

  async updateChapter(levelId, chapterId, chapterData) {
    const res = await fetch(`${API_BASE}/levels/${levelId}/chapters/${chapterId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(chapterData)
    });
    return await res.json();
  },

  async deleteChapter(levelId, chapterId) {
    const res = await fetch(`${API_BASE}/levels/${levelId}/chapters/${chapterId}`, { method: 'DELETE' });
    return await res.json();
  },

  // --- COURS (VIDÉO + PDF) ---
  async addLesson(levelId, chapterId, lessonData) {
    const res = await fetch(`${API_BASE}/levels/${levelId}/chapters/${chapterId}/lessons`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lessonData)
    });
    return await res.json();
  },

  async updateLesson(levelId, chapterId, lessonId, lessonData) {
    const res = await fetch(`${API_BASE}/levels/${levelId}/chapters/${chapterId}/lessons/${lessonId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lessonData)
    });
    return await res.json();
  },

  async deleteLesson(levelId, chapterId, lessonId) {
    const res = await fetch(`${API_BASE}/levels/${levelId}/chapters/${chapterId}/lessons/${lessonId}`, {
      method: 'DELETE'
    });
    return await res.json();
  },

  // --- QCM DE PASSAGE DE FIN DE CHAPITRE ---
  async updateChapterQuiz(levelId, chapterId, quizData) {
    const res = await fetch(`${API_BASE}/levels/${levelId}/chapters/${chapterId}/quiz`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(quizData)
    });
    return await res.json();
  },

  async submitChapterQuiz(levelId, chapterId, answers) {
    const res = await fetch(`${API_BASE}/levels/${levelId}/chapters/${chapterId}/quiz/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers })
    });
    return await res.json();
  },

  // --- TEST QCM DE POSITIONNEMENT INITIAL ---
  async getPlacementTest() {
    try {
      const res = await fetch(`${API_BASE}/placement-test`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async updatePlacementTest(testData) {
    const res = await fetch(`${API_BASE}/placement-test`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testData)
    });
    return await res.json();
  },

  // --- APPRENANTS & AFFECTATION DU NIVEAU ---
  async getStudents() {
    try {
      const res = await fetch(`${API_BASE}/students`);
      return await res.json();
    } catch (err) {
      return [];
    }
  },

  async createStudent(studentData) {
    const res = await fetch(`${API_BASE}/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentData)
    });
    return await res.json();
  },

  async assignStudentLevel(studentId, levelId, placementScore = null) {
    const res = await fetch(`${API_BASE}/students/${studentId}/level`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ level_id: levelId, placement_score: placementScore })
    });
    return await res.json();
  },

  async toggleStudentStatus(id) {
    const res = await fetch(`${API_BASE}/students/${id}/status`, { method: 'PATCH' });
    return await res.json();
  },

  // --- ANALYTICS & SETTINGS ---
  async getAnalytics() {
    try {
      const res = await fetch(`${API_BASE}/analytics`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async getSettings() {
    try {
      const res = await fetch(`${API_BASE}/settings`);
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async updateSettings(settings) {
    const res = await fetch(`${API_BASE}/settings`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings)
    });
    return await res.json();
  }
};
