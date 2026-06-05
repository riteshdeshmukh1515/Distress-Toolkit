// Simple sentiment analysis using keyword matching
// In a production app, you'd use an API like OpenAI, Hugging Face, or Google Cloud Natural Language

const positiveWords = [
  'happy', 'joy', 'love', 'excellent', 'wonderful', 'amazing', 'great', 'good', 'fantastic',
  'beautiful', 'peaceful', 'calm', 'relaxed', 'grateful', 'thankful', 'blessed', 'excited',
  'hopeful', 'optimistic', 'confident', 'proud', 'accomplished', 'successful', 'energetic',
  'positive', 'better', 'improved', 'progress', 'achievement', 'smile', 'laugh', 'fun',
];

const negativeWords = [
  'sad', 'depressed', 'anxious', 'worried', 'scared', 'afraid', 'angry', 'frustrated',
  'stressed', 'overwhelmed', 'terrible', 'awful', 'horrible', 'bad', 'worst', 'hate',
  'pain', 'hurt', 'suffering', 'lonely', 'isolated', 'hopeless', 'helpless', 'worthless',
  'failure', 'failed', 'loss', 'grief', 'cry', 'tears', 'exhausted', 'tired', 'sick',
];

export const analyzeSentiment = (text: string): 'positive' | 'neutral' | 'negative' => {
  const lowercaseText = text.toLowerCase();
  
  let positiveScore = 0;
  let negativeScore = 0;

  positiveWords.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    const matches = lowercaseText.match(regex);
    if (matches) {
      positiveScore += matches.length;
    }
  });

  negativeWords.forEach(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    const matches = lowercaseText.match(regex);
    if (matches) {
      negativeScore += matches.length;
    }
  });

  const totalScore = positiveScore - negativeScore;

  if (totalScore > 0) return 'positive';
  if (totalScore < 0) return 'negative';
  return 'neutral';
};

export const getRecommendations = (sentiment: 'positive' | 'neutral' | 'negative', moodTrend: string): string[] => {
  const recommendations: string[] = [];

  if (sentiment === 'negative') {
    recommendations.push('Consider practicing breathing exercises to help calm your mind');
    recommendations.push('Take a short walk or engage in light physical activity');
    recommendations.push('Reach out to a trusted friend or family member');
    recommendations.push('Try journaling your thoughts to process your emotions');
  } else if (sentiment === 'neutral') {
    recommendations.push('Maintain your current self-care routine');
    recommendations.push('Try a guided meditation to deepen your mindfulness practice');
    recommendations.push('Set small, achievable goals for the day');
  } else {
    recommendations.push('Great! Keep up the positive momentum');
    recommendations.push('Share your positivity with others');
    recommendations.push('Document what\'s working well for you');
    recommendations.push('Continue your healthy habits and routines');
  }

  if (moodTrend === 'declining') {
    recommendations.push('Your mood has been declining - consider scheduling time with a mental health professional');
    recommendations.push('Prioritize sleep and rest over the next few days');
  } else if (moodTrend === 'improving') {
    recommendations.push('Your mood is improving! Keep doing what you\'re doing');
  }

  return recommendations;
};

export const analyzeMoodTrend = (moodEntries: any[]): string => {
  if (moodEntries.length < 3) return 'insufficient-data';

  const recentEntries = moodEntries.slice(-7); // Last 7 entries
  const moodValues = {
    'excellent': 5,
    'good': 4,
    'okay': 3,
    'bad': 2,
    'terrible': 1,
  };

  const values = recentEntries.map(entry => moodValues[entry.mood as keyof typeof moodValues] || 3);
  const firstHalf = values.slice(0, Math.floor(values.length / 2));
  const secondHalf = values.slice(Math.floor(values.length / 2));

  const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;

  const difference = secondAvg - firstAvg;

  if (difference > 0.5) return 'improving';
  if (difference < -0.5) return 'declining';
  return 'stable';
};
