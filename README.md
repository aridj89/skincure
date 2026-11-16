# 💧 SkinCure • E-Learning Platform

Plateforme d'e-learning de référence dédiée à l'enseignement en **Dermatologie Clinique, Formulation Dermo-Cosmétique et Soins Esthétiques Avancés**.

---

## 🎨 Design System : Liquid Glass (Verre Liquide)
L'interface administrateur a été conçue selon les spécifications strictes **Liquid Glass** :
- **Verre givré multicouche** : `backdrop-filter: blur(28px) saturate(200%)`.
- **Réfraction & reflets spéculaires** : liserés lumineux semi-translucides (`border: 1px solid rgba(255,255,255,0.65)`), micro-ombres internes.
- **Orbes liquides en suspension** : micro-animations fluides de bulles d'eau et de sérum en arrière-plan basées sur la palette océan/cyan.
- **Boutons & champs glossy** : interactions tactiles avec halos lumineux cyan et dégradés d'eau pure.

---

## 🏗️ Architecture Technique
- **Frontend** : React 18 + Vite + Tailwind CSS + Lucide Icons
- **Backend** : Node.js + Express API REST
- **Base de Données** : PostgreSQL avec schéma relationnel complet (`schema.sql` et script d'amorçage `setup-postgres.js`), avec fallback in-memory résilient pour un démarrage immédiat.

---

## 🚀 Démarrage Rapide

### 1. Backend (Express API sur port 5001)
```bash
cd backend
npm install
npm run start
```
*Note : Le serveur démarre sur `http://localhost:5001`. Si PostgreSQL n'est pas actif localement, le moteur haute-performance intégré prend le relais automatiquement.*

### 2. Frontend (React Liquid Glass sur port 3000)
```bash
cd frontend
npm install
npm run dev
```
*Accédez à l'application dans votre navigateur : [http://localhost:3000](http://localhost:3000)*

### 3. Initialisation PostgreSQL (Optionnelle)
Pour injecter le schéma et les tables dans votre base PostgreSQL :
```bash
cd backend
# Modifiez DATABASE_URL dans backend/.env si nécessaire
npm run db:init
```

---

## 📋 Fonctionnalités de l'Espace Administrateur
1. **Tableau de Bord & KPIs** :
   - Chiffre d'affaires, inscriptions d'apprenants, taux de certification.
   - Graphique interactif en verre des revenus mensuels.
   - Flux d'inscriptions en temps réel.
2. **Gestion des Formations (Catalogue)** :
   - Filtrage par catégorie (Dermatologie Fondamentale, Traitements Esthétiques, Formulation, Diagnostic).
   - Filtrage par statut (Publié / Brouillon).
   - Modal d'édition complète avec ajout de modules et leçons (Vidéos 4K, Protocoles, Fiches scientifiques, Quiz).
   - Publication/dépublication en un clic.
3. **Répertoire des Apprenants** :
   - Liste des praticiens inscrits (médecins, esthéticiennes, pharmaciens).
   - Inscription et invitation de nouveaux praticiens.
   - Suspension ou réactivation des accès.
4. **Analyses Financières & Spécialités** :
   - Répartition du chiffre d'affaires par catégorie.
   - Classement des masterclasses les plus demandées.
5. **Configuration & Thème** :
   - Personnalisation du flou de verre liquide et des nuances.
   - Surveillance de l'état de la base PostgreSQL.

