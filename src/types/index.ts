export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
  createdAt: Date;
}

export interface MoodEntry {
  id: string;
  userId: string;
  mood: 'excellent' | 'good' | 'okay' | 'bad' | 'terrible';
  energy: number; // 1-10
  stress: number; // 1-10
  anxiety: number; // 1-10
  notes?: string;
  timestamp: Date;
  sentiment?: 'positive' | 'neutral' | 'negative';
}

export interface JournalEntry {
  id: string;
  userId: string;
  title: string;
  content: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
  mood?: string;
  timestamp: Date;
  tags?: string[];
}

export interface BreathingExercise {
  id: string;
  name: string;
  description: string;
  duration: number; // in seconds
  pattern: {
    inhale: number;
    hold: number;
    exhale: number;
    pause: number;
  };
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface MeditationSession {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  category: 'stress' | 'anxiety' | 'sleep' | 'focus' | 'general';
  audioUrl?: string;
  imageUrl?: string;
}

export interface StressAssessment {
  id: string;
  userId: string;
  score: number;
  level: 'low' | 'moderate' | 'high' | 'severe';
  responses: Record<string, number>;
  timestamp: Date;
  recommendations: string[];
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  description: string;
  type: 'hotline' | 'emergency' | 'support';
  available: string;
  country?: string;
}

export interface Quote {
  id: string;
  text: string;
  author: string;
  category: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  url?: string;
  type: 'article' | 'video' | 'app' | 'book' | 'website';
  category: string;
  featured: boolean;
}

export interface UserProgress {
  totalMoodEntries: number;
  totalJournalEntries: number;
  totalBreathingSessions: number;
  totalMeditationTime: number; // in minutes
  streakDays: number;
  lastActivity: Date;
  assessmentsTaken: number;
}
