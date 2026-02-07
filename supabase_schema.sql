-- Home Workout App - Supabase Database Schema
-- Run this script in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  username TEXT UNIQUE,
  weight_kg FLOAT,
  height_cm FLOAT,
  age INTEGER,
  gender TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Exercises Table
CREATE TABLE IF NOT EXISTS exercises (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  target_muscle TEXT NOT NULL, -- 'Abs', 'Chest', 'Arms', 'Legs', 'Shoulders'
  difficulty TEXT NOT NULL, -- 'Beginner', 'Intermediate', 'Advanced'
  description TEXT,
  video_url TEXT,
  gif_url TEXT,
  calories_per_rep FLOAT DEFAULT 0.5,
  instructions TEXT[],
  tips TEXT[],
  duration_seconds INTEGER, -- For timed exercises
  reps INTEGER, -- For rep-based exercises
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Workout Programs Table
CREATE TABLE IF NOT EXISTS workout_programs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  target_muscle TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  duration_days INTEGER DEFAULT 30,
  is_challenge BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Workout Program Days Table
CREATE TABLE IF NOT EXISTS workout_program_days (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  program_id UUID REFERENCES workout_programs(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  rest_day BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Workout Exercises Junction Table
CREATE TABLE IF NOT EXISTS workout_exercises (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  program_day_id UUID REFERENCES workout_program_days(id) ON DELETE CASCADE,
  exercise_id UUID REFERENCES exercises(id) ON DELETE CASCADE,
  order_index INTEGER NOT NULL,
  sets INTEGER DEFAULT 3,
  reps INTEGER,
  duration_seconds INTEGER,
  rest_seconds INTEGER DEFAULT 30
);

-- 6. User Workouts Table (Workout History)
CREATE TABLE IF NOT EXISTS user_workouts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  program_id UUID REFERENCES workout_programs(id) ON DELETE SET NULL,
  workout_date DATE DEFAULT CURRENT_DATE,
  duration_minutes INTEGER DEFAULT 0,
  calories_burned INTEGER DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. User Workout Exercises Table
CREATE TABLE IF NOT EXISTS user_workout_exercises (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_workout_id UUID REFERENCES user_workouts(id) ON DELETE CASCADE,
  exercise_id UUID REFERENCES exercises(id) ON DELETE CASCADE,
  reps_completed INTEGER,
  duration_completed_seconds INTEGER,
  completed BOOLEAN DEFAULT FALSE
);

-- 8. User Progress Table
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  program_id UUID REFERENCES workout_programs(id) ON DELETE CASCADE,
  current_day INTEGER DEFAULT 1,
  started_at DATE DEFAULT CURRENT_DATE,
  completed_at DATE,
  is_active BOOLEAN DEFAULT TRUE
);

-- 9. Weight Logs Table
CREATE TABLE IF NOT EXISTS weight_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  weight_kg FLOAT NOT NULL,
  bmi FLOAT,
  log_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. User Reminders Table
CREATE TABLE IF NOT EXISTS user_reminders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  time TIME NOT NULL,
  days TEXT[] NOT NULL, -- ['Monday', 'Wednesday', 'Friday']
  enabled BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Indexes for Performance
CREATE INDEX idx_exercises_muscle ON exercises(target_muscle);
CREATE INDEX idx_exercises_difficulty ON exercises(difficulty);
CREATE INDEX idx_user_workouts_user_date ON user_workouts(user_id, workout_date DESC);
CREATE INDEX idx_user_progress_active ON user_progress(user_id, is_active);
CREATE INDEX idx_weight_logs_user_date ON weight_logs(user_id, log_date DESC);

-- Row Level Security (RLS) Policies

-- Profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Exercises (Public Read)
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view exercises" ON exercises FOR SELECT TO authenticated USING (true);

-- Workout Programs (Public Read)
ALTER TABLE workout_programs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view programs" ON workout_programs FOR SELECT TO authenticated USING (true);

-- User Workouts
ALTER TABLE user_workouts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own workouts" ON user_workouts FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own workouts" ON user_workouts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own workouts" ON user_workouts FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own workouts" ON user_workouts FOR DELETE USING (auth.uid() = user_id);

-- User Progress
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own progress" ON user_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own progress" ON user_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own progress" ON user_progress FOR UPDATE USING (auth.uid() = user_id);

-- Weight Logs
ALTER TABLE weight_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own weight logs" ON weight_logs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own weight logs" ON weight_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own weight logs" ON weight_logs FOR DELETE USING (auth.uid() = user_id);

-- User Reminders
ALTER TABLE user_reminders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own reminders" ON user_reminders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own reminders" ON user_reminders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own reminders" ON user_reminders FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own reminders" ON user_reminders FOR DELETE USING (auth.uid() = user_id);
