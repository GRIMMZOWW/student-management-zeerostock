-- Student Management System - Database Schema
-- Normalized PostgreSQL schema following 3NF principles

-- Drop existing tables if re-running migrations
DROP TABLE IF EXISTS marks CASCADE;
DROP TABLE IF EXISTS students CASCADE;
DROP TABLE IF EXISTS subjects CASCADE;

-- Subjects table (normalized lookup table to avoid subject name repetition)
CREATE TABLE subjects (
  id        SERIAL PRIMARY KEY,
  name      VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Students table
CREATE TABLE students (
  id         SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name  VARCHAR(100) NOT NULL,
  email      VARCHAR(255) NOT NULL UNIQUE,
  phone      VARCHAR(20),
  dob        DATE,
  class      VARCHAR(50),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Marks table (junction between students and subjects)
CREATE TABLE marks (
  id         SERIAL PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  score      NUMERIC(5,2) NOT NULL,
  max_score  NUMERIC(5,2) NOT NULL DEFAULT 100,
  exam_date  DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT score_range   CHECK (score >= 0 AND score <= max_score),
  CONSTRAINT max_score_pos CHECK (max_score > 0),
  -- One score per student per subject per exam date
  UNIQUE (student_id, subject_id, exam_date)
);

-- Index for fast lookups by student
CREATE INDEX idx_marks_student_id ON marks(student_id);
CREATE INDEX idx_marks_subject_id ON marks(subject_id);

-- Auto-update updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_students_updated_at
  BEFORE UPDATE ON students
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trg_marks_updated_at
  BEFORE UPDATE ON marks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Seed subjects
INSERT INTO subjects (name) VALUES
  ('Mathematics'),
  ('Science'),
  ('English'),
  ('History'),
  ('Geography'),
  ('Computer Science'),
  ('Physics'),
  ('Chemistry'),
  ('Biology'),
  ('Economics');
