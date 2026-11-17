-- ========================================================
-- SkinCure E-Learning Platform - PostgreSQL Database Schema
-- Architecture Pédagogique : Niveaux > Chapitres > Cours (Vidéo + PDF) > QCM de Passage
-- Devise : Dinar Algérien (DZD / DA)
-- ========================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: Users (Admins, Instructeurs, Apprenants)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'student' CHECK (role IN ('admin', 'instructor', 'student')),
    avatar_url TEXT,
    specialty VARCHAR(255),
    assigned_level_id UUID,
    placement_score INT DEFAULT NULL,
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'pending')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: Niveaux de Formation (Levels déterminés par l'admin)
CREATE TABLE IF NOT EXISTS levels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    price_dzd NUMERIC(12, 2) DEFAULT 0.00,
    order_index INT DEFAULT 1,
    min_placement_score INT DEFAULT 0,
    max_placement_score INT DEFAULT 100,
    thumbnail_url TEXT,
    badge VARCHAR(50) DEFAULT 'Niveau Certifiant',
    is_published BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: Chapitres de chaque niveau
CREATE TABLE IF NOT EXISTS chapters (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    level_id UUID NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    order_index INT DEFAULT 1,
    passing_score_percent INT DEFAULT 70, -- Score requis au QCM pour débloquer le chapitre suivant
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: Cours / Leçons (Chaque cours contient Vidéo + PDF)
CREATE TABLE IF NOT EXISTS lessons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    chapter_id UUID NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    video_url TEXT,
    pdf_url TEXT,
    pdf_name VARCHAR(255),
    duration_minutes INT DEFAULT 20,
    content_text TEXT,
    order_index INT DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: QCM de validation de fin de chapitre (Nécessaire pour passer au chapitre suivant)
CREATE TABLE IF NOT EXISTS chapter_quizzes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    chapter_id UUID UNIQUE NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    passing_score INT DEFAULT 70,
    questions JSONB DEFAULT '[]'::jsonb, -- [{ question, options: [], correct_index, explanation }]
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: Test QCM de Positionnement Initial (Évaluation d'entrée pour affecter le niveau)
CREATE TABLE IF NOT EXISTS placement_test (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) DEFAULT 'Test d’Évaluation & Positionnement Initial',
    description TEXT,
    duration_minutes INT DEFAULT 30,
    is_active BOOLEAN DEFAULT true,
    level_thresholds JSONB DEFAULT '[]'::jsonb, -- [{ min_score, max_score, level_id, level_title, competencies_description }]
    questions JSONB DEFAULT '[]'::jsonb, -- [{ id, question, options: [], correct_index, points }]
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: Progression des apprenants
CREATE TABLE IF NOT EXISTS student_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    level_id UUID NOT NULL REFERENCES levels(id) ON DELETE CASCADE,
    current_chapter_id UUID REFERENCES chapters(id) ON DELETE SET NULL,
    unlocked_chapter_ids JSONB DEFAULT '[]'::jsonb,
    quiz_scores JSONB DEFAULT '{}'::jsonb,
    is_completed BOOLEAN DEFAULT false,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, level_id)
);

-- Table: Transactions Financières (en Dinar Algérien DZD / DA)
CREATE TABLE IF NOT EXISTS transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    level_id UUID REFERENCES levels(id) ON DELETE SET NULL,
    amount NUMERIC(12, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'DZD',
    status VARCHAR(50) DEFAULT 'completed' CHECK (status IN ('completed', 'pending', 'refunded')),
    payment_method VARCHAR(50) DEFAULT 'edahabia_cib',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: Paramètres Plateforme SkinCure
CREATE TABLE IF NOT EXISTS platform_settings (
    id INT PRIMARY KEY DEFAULT 1,
    platform_name VARCHAR(100) DEFAULT 'SkinCure Academy',
    currency VARCHAR(10) DEFAULT 'DZD',
    currency_symbol VARCHAR(10) DEFAULT 'DA',
    placement_test_enabled BOOLEAN DEFAULT true,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
