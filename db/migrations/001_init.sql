-- ตารางหลักของระบบลงทะเบียนอบรม
CREATE TABLE courses (
  id          SERIAL PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  title       TEXT NOT NULL,
  summary     TEXT NOT NULL,
  instructor  TEXT NOT NULL,
  location    TEXT NOT NULL,
  start_date  DATE NOT NULL,
  capacity    INTEGER NOT NULL CHECK (capacity > 0),
  is_open     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE registrations (
  id            SERIAL PRIMARY KEY,
  course_id     INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  full_name     TEXT NOT NULL,
  email         TEXT NOT NULL,
  organization  TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (course_id, email)
);

CREATE INDEX registrations_course_id_idx ON registrations(course_id);
