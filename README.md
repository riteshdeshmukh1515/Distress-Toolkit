# Distress Toolkit - Mental Wellness & Emotional Support Platform

A comprehensive, modern web application designed to help users manage stress, anxiety, and emotional well-being through various interactive tools and features.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-19.2.6-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.17-blue)

## 🌟 Features

### ✨ New Enhanced Features

#### 🎵 Soothing Music & Soundscapes
- **Nature Sounds**: Gentle rain, ocean waves, forest ambience
- **Calming Music**: Piano, ambient music, binaural beats
- **Focus Sounds**: Specially curated for concentration
- **Direct YouTube Links**: Real meditation and relaxation videos
- **Category Filtering**: Easy navigation by type
- **Benefits Information**: Learn about sound therapy

#### ✨ Daily Affirmations & Motivation
- **30+ Positive Affirmations**: Carefully curated statements
- **Affirmation of the Day**: Changes daily based on calendar
- **Random Generator**: Get new affirmations anytime
- **Save Favorites**: Build your personal collection
- **Copy & Share**: Spread positivity to others
- **Usage Guide**: Learn how to maximize benefits
- **Browse All**: Explore complete affirmation library

#### 🎲 Fun & Interactive Stress-Busting Activities
- **12 Unique Activities**: From creative to physical exercises
- **Step-by-Step Guidance**: Interactive instructions
- **Progress Tracking**: Monitor completed activities
- **Category Filters**: Creative, Physical, Mental, Fun, Reflection
- **Timer Estimates**: Know how long each activity takes
- **Difficulty Levels**: Easy, Medium, Advanced options
- **Completion Badges**: Visual progress indicators

Activities include:
- 🎨 Color Therapy & Doodle Therapy
- 🙏 Gratitude Challenge
- 💪 Progressive Muscle Relaxation
- 🚶 Mindful Walking
- 🏝️ Peaceful Place Visualization
- 😄 Laughter Exercise
- 🔢 5-4-3-2-1 Grounding Technique
- 💃 Dance Break
- ✨ Positive Affirmation Repetition
- 🧘 Quick Stretch Session
- 🫧 Virtual Bubble Wrap

#### 🧘 Enhanced Meditation with Direct Links
- **Real Meditation Videos**: Direct YouTube links to guided sessions
- **Video Thumbnails**: Visual previews of each session
- **External Links**: One-click access to full videos
- **Session Tracking**: Log meditation time separately
- **Multiple Options**: 2+ videos per category

### Core Functionality

#### 🔐 User Authentication
- Secure login and signup system
- JWT-based authentication (demo mode)
- User profile management
- Role-based access (user/admin)

#### 📊 Dashboard
- Real-time wellness metrics and statistics
- Interactive charts showing mood trends
- Stress and energy level visualization
- Activity distribution analytics
- Progress tracking with streak counter
- Motivational quotes

#### 😊 Mood Tracker
- Daily mood logging with 5 emotional states
- Energy, stress, and anxiety level tracking (1-10 scale)
- AI-powered sentiment analysis on notes
- Mood trend analysis (improving/declining/stable)
- Personalized recommendations based on mood patterns
- Recent entries history with sentiment indicators

#### 📝 Journal
- Private journaling with rich text support
- AI sentiment analysis on journal entries
- Search and filter functionality
- Edit and delete capabilities
- Automatic sentiment tagging (positive/neutral/negative)
- Personalized insights based on emotional tone

#### 🌬️ Breathing Exercises
- 4 guided breathing techniques:
  - Box Breathing (4-4-4-4)
  - 4-7-8 Breathing
  - Deep Belly Breathing
  - Coherent Breathing
- Real-time visual breathing guide with animated circle
- Progress tracking (cycles, duration)
- Difficulty levels (beginner, intermediate, advanced)
- Session completion tracking

#### 🧘 Meditation
- 6 curated meditation sessions
- Categories: Stress, Anxiety, Sleep, Focus, General
- Duration ranging from 10-20 minutes
- Session completion tracking
- Benefits information
- Total meditation time tracking

#### 📋 Stress Assessment
- 10-question validated stress assessment
- Perceived Stress Scale (PSS) based
- Instant results with stress level categorization:
  - Low (0-13)
  - Moderate (14-26)
  - High (27-39)
  - Severe (40+)
- Personalized recommendations based on results
- Assessment history tracking

#### 🆘 Emergency Contacts
- Curated list of crisis helplines
- 24/7 hotlines and support resources
- Crisis intervention guidelines
- Self-care tips while waiting for support
- International resources

#### 📚 Resources
- Curated mental health resources
- Multiple formats: Articles, Videos, Apps, Books, Websites
- Categorized by topic (anxiety, meditation, therapy, etc.)
- Featured resources section
- External links to trusted sources

#### 👤 Profile
- User statistics overview
- Recent activity feed
- Wellness journey tracking
- Account information
- Achievement badges

#### ⚙️ Settings
- Dark/Light mode toggle
- Notification preferences
- Privacy & security settings
- Data export functionality
- Account management
- Clear data option

## 🎨 Design Features

### User Interface
- **Modern & Intuitive**: Clean, professional design with smooth animations
- **Responsive**: Fully mobile-friendly and adaptive to all screen sizes
- **Accessible**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Dark Mode**: Full dark mode support with automatic theme detection
- **Gradient Accents**: Beautiful purple-to-pink gradients throughout
- **Calming Colors**: Carefully chosen color palette for mental wellness

### User Experience
- **Smooth Transitions**: Fluid animations and transitions
- **Real-time Feedback**: Instant visual feedback for all interactions
- **Progress Indicators**: Clear progress tracking for all activities
- **Empty States**: Helpful guidance when no data is available
- **Error Handling**: User-friendly error messages and validation

## 🛠️ Tech Stack

### Frontend
- **React 19.2.6**: Latest React with hooks and modern features
- **TypeScript 5.9.3**: Type-safe development
- **Tailwind CSS 4.1.17**: Utility-first styling with custom design system
- **Vite 7.3.2**: Lightning-fast build tool and dev server

### Libraries
- **Recharts**: Beautiful, responsive charts and data visualization
- **Lucide React**: Modern icon library with 1000+ icons
- **date-fns**: Modern date utility library
- **Headless UI**: Unstyled, accessible UI components

### Data Management
- **Local Storage**: Client-side data persistence
- **Context API**: State management for auth and theme
- **Custom Hooks**: Reusable logic extraction

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd distress-toolkit
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

## 📱 Usage

### First Time Users

1. **Sign Up**: Create an account with any email and password (demo mode)
2. **Dashboard**: Explore your wellness dashboard
3. **Log Your Mood**: Start tracking your daily emotional state
4. **Try Breathing**: Practice a guided breathing exercise
5. **Explore Resources**: Browse curated mental health resources

### Regular Users

1. **Daily Check-ins**: Log your mood and journal thoughts
2. **Practice Mindfulness**: Use breathing exercises and meditation
3. **Track Progress**: Monitor trends and celebrate achievements
4. **Seek Support**: Access emergency contacts if needed
5. **Learn**: Read articles and resources to improve mental wellness

## 🔒 Privacy & Security

- **Local Data Storage**: All data is stored locally in your browser
- **No Server Required**: Everything runs client-side
- **Data Export**: Export your data anytime
- **Privacy First**: No tracking or analytics by default
- **Secure**: No sensitive data leaves your device

## 🧪 AI-Powered Features

### Sentiment Analysis
The application includes a simple keyword-based sentiment analysis system that:
- Analyzes journal entries and mood notes
- Classifies text as positive, neutral, or negative
- Provides personalized recommendations based on sentiment
- Tracks emotional trends over time

**Note**: For production, integrate with advanced APIs like:
- OpenAI GPT for deeper analysis
- Google Cloud Natural Language API
- Hugging Face Transformers
- IBM Watson Natural Language Understanding

## 📊 Data Structure

### Mood Entry
```typescript
{
  id: string;
  userId: string;
  mood: 'excellent' | 'good' | 'okay' | 'bad' | 'terrible';
  energy: number; // 1-10
  stress: number; // 1-10
  anxiety: number; // 1-10
  notes?: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
  timestamp: Date;
}
```

### Journal Entry
```typescript
{
  id: string;
  userId: string;
  title: string;
  content: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
  timestamp: Date;
  tags?: string[];
}
```

## 🎓 For College Projects

This application is perfect for college major projects in:
- Web Development
- Human-Computer Interaction
- Mental Health Technology
- AI/ML Applications
- Full-Stack Development

### Suggested Enhancements
1. **Backend Integration**: Add Node.js/Express backend with MongoDB
2. **Advanced AI**: Integrate OpenAI for better sentiment analysis
3. **Social Features**: Add peer support groups
4. **Mobile App**: Create React Native version
5. **Gamification**: Add achievements and challenges
6. **Professional Support**: Integrate therapist booking
7. **Data Insights**: Advanced analytics dashboard
8. **Multi-language**: i18n support
9. **Voice Journal**: Speech-to-text integration
10. **Wearable Integration**: Connect with fitness trackers

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Mental health resources from NIMH, SAMHSA, and Crisis Text Line
- Breathing techniques from evidence-based practices
- Meditation guidance from mindfulness research
- Icons from Lucide React
- Charts from Recharts library

## 📞 Support

For support or questions:
- Open an issue on GitHub
- Contact the development team
- Check the documentation

## ⚠️ Disclaimer

This application is designed to support mental wellness but is not a substitute for professional mental health care. If you're experiencing a mental health crisis, please contact emergency services or a mental health professional immediately.

**Emergency Resources:**
- National Suicide Prevention Lifeline: 988
- Crisis Text Line: Text HOME to 741741
- Emergency Services: 911

## 🗺️ Roadmap

- [ ] Backend API integration
- [ ] Real-time notifications
- [ ] Social features and community
- [ ] Mobile app (React Native)
- [ ] Professional therapist directory
- [ ] Advanced AI recommendations
- [ ] Group meditation sessions
- [ ] Habit tracking
- [ ] Sleep tracking integration
- [ ] Customizable reminders

---

**Built with ❤️ for mental wellness**

Version 1.0.0 | Last Updated: 2026
