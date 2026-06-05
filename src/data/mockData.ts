import { BreathingExercise, MeditationSession, EmergencyContact, Quote, Resource } from '../types';

export const breathingExercises: BreathingExercise[] = [
  {
    id: '1',
    name: 'Box Breathing',
    description: 'A simple technique used by Navy SEALs to stay calm and focused',
    duration: 240,
    pattern: { inhale: 4, hold: 4, exhale: 4, pause: 4 },
    difficulty: 'beginner',
  },
  {
    id: '2',
    name: '4-7-8 Breathing',
    description: 'Dr. Andrew Weil\'s relaxation breath technique for better sleep',
    duration: 180,
    pattern: { inhale: 4, hold: 7, exhale: 8, pause: 0 },
    difficulty: 'beginner',
  },
  {
    id: '3',
    name: 'Deep Belly Breathing',
    description: 'Diaphragmatic breathing to reduce stress and lower heart rate',
    duration: 300,
    pattern: { inhale: 5, hold: 2, exhale: 6, pause: 2 },
    difficulty: 'beginner',
  },
  {
    id: '4',
    name: 'Coherent Breathing',
    description: 'Breathe at a rate of 5 breaths per minute for maximum heart rate variability',
    duration: 360,
    pattern: { inhale: 6, hold: 0, exhale: 6, pause: 0 },
    difficulty: 'intermediate',
  },
];

export const meditationSessions: MeditationSession[] = [
  {
    id: '1',
    name: 'Stress Relief Meditation',
    description: 'Release tension and find inner peace',
    duration: 10,
    category: 'stress',
  },
  {
    id: '2',
    name: 'Anxiety Reduction',
    description: 'Calm your worried mind and find clarity',
    duration: 15,
    category: 'anxiety',
  },
  {
    id: '3',
    name: 'Better Sleep',
    description: 'Prepare your body and mind for restful sleep',
    duration: 20,
    category: 'sleep',
  },
  {
    id: '4',
    name: 'Focus & Concentration',
    description: 'Sharpen your mental clarity and attention',
    duration: 12,
    category: 'focus',
  },
  {
    id: '5',
    name: 'Mindfulness Practice',
    description: 'Be present in the moment and observe without judgment',
    duration: 15,
    category: 'general',
  },
  {
    id: '6',
    name: 'Body Scan Meditation',
    description: 'Connect with your body and release physical tension',
    duration: 18,
    category: 'stress',
  },
];

export const emergencyContacts: EmergencyContact[] = [
  {
    id: '1',
    name: 'National Suicide Prevention Lifeline',
    phone: '988',
    description: '24/7 free and confidential support for people in distress',
    type: 'hotline',
    available: '24/7',
    country: 'USA',
  },
  {
    id: '2',
    name: 'Crisis Text Line',
    phone: 'Text HOME to 741741',
    description: 'Free, 24/7 support for those in crisis',
    type: 'hotline',
    available: '24/7',
    country: 'USA',
  },
  {
    id: '3',
    name: 'SAMHSA National Helpline',
    phone: '1-800-662-4357',
    description: 'Treatment referral and information service',
    type: 'support',
    available: '24/7',
    country: 'USA',
  },
  {
    id: '4',
    name: 'Emergency Services',
    phone: '911',
    description: 'For immediate emergency assistance',
    type: 'emergency',
    available: '24/7',
    country: 'USA',
  },
  {
    id: '5',
    name: 'NAMI Helpline',
    phone: '1-800-950-6264',
    description: 'Information, referrals and support for mental health',
    type: 'support',
    available: 'Mon-Fri, 10am-10pm ET',
    country: 'USA',
  },
];

export const motivationalQuotes: Quote[] = [
  {
    id: '1',
    text: 'You are not your thoughts. You are the observer of your thoughts.',
    author: 'Amit Ray',
    category: 'mindfulness',
  },
  {
    id: '2',
    text: 'Almost everything will work again if you unplug it for a few minutes, including you.',
    author: 'Anne Lamott',
    category: 'self-care',
  },
  {
    id: '3',
    text: 'Your mental health is everything – prioritize it. Make the time like your life depends on it, because it does.',
    author: 'Mel Robbins',
    category: 'mental-health',
  },
  {
    id: '4',
    text: 'It\'s okay to not be okay. It\'s okay to ask for help.',
    author: 'Unknown',
    category: 'support',
  },
  {
    id: '5',
    text: 'Be patient with yourself. Self-growth is tender; it\'s holy ground.',
    author: 'Stephen Covey',
    category: 'growth',
  },
  {
    id: '6',
    text: 'The greatest weapon against stress is our ability to choose one thought over another.',
    author: 'William James',
    category: 'stress',
  },
  {
    id: '7',
    text: 'You don\'t have to control your thoughts. You just have to stop letting them control you.',
    author: 'Dan Millman',
    category: 'mindfulness',
  },
  {
    id: '8',
    text: 'Feelings are just visitors. Let them come and go.',
    author: 'Mooji',
    category: 'emotions',
  },
];

export const resources: Resource[] = [
  {
    id: '1',
    title: 'Understanding Anxiety Disorders',
    description: 'Comprehensive guide to recognizing and managing anxiety',
    url: 'https://www.nimh.nih.gov/health/topics/anxiety-disorders',
    type: 'article',
    category: 'anxiety',
    featured: true,
  },
  {
    id: '2',
    title: 'Mindfulness Meditation Practices',
    description: 'Learn evidence-based mindfulness techniques',
    type: 'video',
    category: 'meditation',
    featured: true,
  },
  {
    id: '3',
    title: 'The Body Keeps the Score',
    description: 'Book on healing trauma through mind-body connection',
    type: 'book',
    category: 'trauma',
    featured: false,
  },
  {
    id: '4',
    title: 'Cognitive Behavioral Therapy (CBT) Techniques',
    description: 'Practical exercises for managing negative thoughts',
    type: 'article',
    category: 'therapy',
    featured: true,
  },
  {
    id: '5',
    title: 'Headspace: Meditation App',
    description: 'Guided meditation and mindfulness exercises',
    type: 'app',
    category: 'meditation',
    featured: false,
  },
  {
    id: '6',
    title: 'Sleep Hygiene Best Practices',
    description: 'Tips for better sleep and managing insomnia',
    type: 'article',
    category: 'sleep',
    featured: true,
  },
];

export const stressAssessmentQuestions = [
  {
    id: 'q1',
    question: 'How often have you been upset because of something unexpected?',
    category: 'stress',
  },
  {
    id: 'q2',
    question: 'How often have you felt unable to control important things in your life?',
    category: 'control',
  },
  {
    id: 'q3',
    question: 'How often have you felt nervous or stressed?',
    category: 'stress',
  },
  {
    id: 'q4',
    question: 'How often have you felt confident about handling personal problems?',
    category: 'confidence',
  },
  {
    id: 'q5',
    question: 'How often have you felt things were going your way?',
    category: 'positive',
  },
  {
    id: 'q6',
    question: 'How often have you found that you could not cope with all the things you had to do?',
    category: 'overwhelm',
  },
  {
    id: 'q7',
    question: 'How often have you been able to control irritations in your life?',
    category: 'control',
  },
  {
    id: 'q8',
    question: 'How often have you felt you were on top of things?',
    category: 'control',
  },
  {
    id: 'q9',
    question: 'How often have you been angered by things outside your control?',
    category: 'stress',
  },
  {
    id: 'q10',
    question: 'How often have you felt difficulties piling up so high you could not overcome them?',
    category: 'overwhelm',
  },
];

export const answerOptions = [
  { value: 0, label: 'Never' },
  { value: 1, label: 'Almost Never' },
  { value: 2, label: 'Sometimes' },
  { value: 3, label: 'Fairly Often' },
  { value: 4, label: 'Very Often' },
];
