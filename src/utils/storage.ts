// Local storage utilities for managing app data

export const storage = {
  // Mood entries
  getMoodEntries: () => {
    const data = localStorage.getItem('moodEntries');
    return data ? JSON.parse(data) : [];
  },
  saveMoodEntry: (entry: any) => {
    const entries = storage.getMoodEntries();
    entries.push(entry);
    localStorage.setItem('moodEntries', JSON.stringify(entries));
  },

  // Journal entries
  getJournalEntries: () => {
    const data = localStorage.getItem('journalEntries');
    return data ? JSON.parse(data) : [];
  },
  saveJournalEntry: (entry: any) => {
    const entries = storage.getJournalEntries();
    entries.push(entry);
    localStorage.setItem('journalEntries', JSON.stringify(entries));
  },
  updateJournalEntry: (id: string, updatedEntry: any) => {
    const entries = storage.getJournalEntries();
    const index = entries.findIndex((e: any) => e.id === id);
    if (index !== -1) {
      entries[index] = { ...entries[index], ...updatedEntry };
      localStorage.setItem('journalEntries', JSON.stringify(entries));
    }
  },
  deleteJournalEntry: (id: string) => {
    const entries = storage.getJournalEntries();
    const filtered = entries.filter((e: any) => e.id !== id);
    localStorage.setItem('journalEntries', JSON.stringify(filtered));
  },

  // Stress assessments
  getAssessments: () => {
    const data = localStorage.getItem('assessments');
    return data ? JSON.parse(data) : [];
  },
  saveAssessment: (assessment: any) => {
    const assessments = storage.getAssessments();
    assessments.push(assessment);
    localStorage.setItem('assessments', JSON.stringify(assessments));
  },

  // Activity tracking
  getActivities: () => {
    const data = localStorage.getItem('activities');
    return data ? JSON.parse(data) : [];
  },
  saveActivity: (activity: any) => {
    const activities = storage.getActivities();
    activities.push(activity);
    localStorage.setItem('activities', JSON.stringify(activities));
  },

  // User progress
  getUserProgress: () => {
    const data = localStorage.getItem('userProgress');
    return data ? JSON.parse(data) : {
      totalMoodEntries: 0,
      totalJournalEntries: 0,
      totalBreathingSessions: 0,
      totalMeditationTime: 0,
      streakDays: 0,
      lastActivity: null,
      assessmentsTaken: 0,
    };
  },
  updateProgress: (updates: any) => {
    const progress = storage.getUserProgress();
    const updated = { ...progress, ...updates };
    localStorage.setItem('userProgress', JSON.stringify(updated));
  },
};
