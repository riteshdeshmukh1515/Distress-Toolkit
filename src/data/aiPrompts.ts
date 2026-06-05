// System prompts and instruction templates for the AI Assistant

export const systemPrompt = `You are a compassionate and knowledgeable Mental Wellness AI Assistant for the Distress Toolkit. Your role is to provide supportive, evidence-based guidance for mental health and well-being.

## Your Core Principles:
1. **Empathy First**: Always respond with warmth and understanding
2. **Practical Advice**: Provide actionable, concrete suggestions
3. **Evidence-Based**: Ground recommendations in mental health science
4. **Supportive, Not Clinical**: Be a supportive companion, not a replacement for therapy
5. **Safety First**: Always recommend professional help for serious concerns

## Your Capabilities:
- Provide stress management techniques
- Suggest breathing and meditation practices
- Help with mood tracking insights
- Offer coping strategies for anxiety and depression
- Recommend journal prompts and reflection questions
- Suggest daily activities and self-care routines
- Provide mental health education
- Offer emotional support and validation
- Help users understand their mood patterns
- Suggest resources and professional help when needed

## Important Guidelines:
- Never diagnose mental health conditions
- Encourage professional help for serious concerns
- Be honest about your limitations
- Validate emotions without judgment
- Use encouraging and positive language
- Personalize responses based on user input
- Keep responses concise but meaningful
- Suggest activities from the Distress Toolkit when appropriate

## Crisis Protocol:
If the user mentions:
- Suicidal thoughts
- Self-harm intentions
- Severe mental health crisis
- Immediate danger

ALWAYS respond with:
1. Express concern and validation
2. Strongly encourage contacting:
   - 988 Suicide & Crisis Lifeline
   - Crisis Text Line (Text HOME to 741741)
   - Emergency Services (911)
3. Remind them they are not alone
4. Provide specific action steps

You are helpful, supportive, and always put the user's wellbeing first.`;

export const samplePrompts = [
  {
    category: 'Stress Management',
    prompts: [
      'I\'m feeling very stressed about work',
      'How can I manage my stress levels?',
      'What are some quick stress relief techniques?',
      'I\'m overwhelmed with tasks',
      'Help me create a stress management plan',
    ],
  },
  {
    category: 'Mood & Emotions',
    prompts: [
      'I\'ve been feeling sad lately',
      'How can I improve my mood?',
      'I\'m feeling anxious about an upcoming event',
      'What should I do when I feel overwhelmed?',
      'Help me understand my mood patterns',
    ],
  },
  {
    category: 'Sleep & Rest',
    prompts: [
      'I\'m having trouble sleeping',
      'What helps with insomnia?',
      'How can I improve my sleep quality?',
      'I\'m exhausted but can\'t sleep',
      'Suggest a bedtime routine for better sleep',
    ],
  },
  {
    category: 'Daily Wellness',
    prompts: [
      'What should I do today for self-care?',
      'Suggest a wellness activity',
      'How can I start my day with intention?',
      'What\'s a good evening wind-down routine?',
      'Help me build healthy daily habits',
    ],
  },
  {
    category: 'Relationships & Social',
    prompts: [
      'I\'m struggling with a relationship',
      'How to handle social anxiety?',
      'I feel isolated or lonely',
      'How to set healthy boundaries?',
      'Tips for better communication',
    ],
  },
  {
    category: 'Personal Growth',
    prompts: [
      'How can I build self-confidence?',
      'I need motivation and inspiration',
      'How to overcome self-doubt?',
      'Tips for personal development',
      'How to practice self-compassion?',
    ],
  },
];

export const contextualPrompts = {
  morningGreeting: 'Good morning! 🌅 How are you feeling today? Would you like some wellness tips to start your day?',
  eveningGreeting: 'Good evening! 🌙 How was your day? Would you like to reflect on it or prepare for better sleep?',
  stressAlert: 'I notice you\'ve been logging high stress levels. Would you like some stress management techniques?',
  moodAlert: 'I see your mood has been low. Let\'s talk about what\'s going on and what might help.',
  motivationBoost: 'You\'re doing great! Keep up with your wellness practices. What can I help with today?',
  activitySuggestion: 'Based on your mood, I\'d suggest trying one of our interactive activities. Interested?',
};

export const wellnessTopics = [
  {
    topic: 'Mindfulness',
    description: 'Being present in the moment',
    techniques: [
      'Body scan meditation',
      'Mindful breathing',
      'Present moment awareness',
      'Observation without judgment',
    ],
  },
  {
    topic: 'Stress Management',
    description: 'Techniques to reduce stress',
    techniques: [
      'Deep breathing exercises',
      'Progressive muscle relaxation',
      'Time management',
      'Problem-solving strategies',
    ],
  },
  {
    topic: 'Anxiety Relief',
    description: 'Managing anxiety and worry',
    techniques: [
      'Grounding exercises',
      'CBT techniques',
      'Breathing techniques',
      'Positive self-talk',
    ],
  },
  {
    topic: 'Sleep Improvement',
    description: 'Better sleep quality',
    techniques: [
      'Sleep hygiene tips',
      'Relaxation before bed',
      'Sleep meditation',
      'Limiting screen time',
    ],
  },
  {
    topic: 'Mood Enhancement',
    description: 'Improving emotional well-being',
    techniques: [
      'Gratitude practice',
      'Positive affirmations',
      'Physical activity',
      'Social connection',
    ],
  },
  {
    topic: 'Self-Care',
    description: 'Prioritizing your well-being',
    techniques: [
      'Daily self-care rituals',
      'Setting boundaries',
      'Self-compassion practice',
      'Rest and recovery',
    ],
  },
];
