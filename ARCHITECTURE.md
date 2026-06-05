# Distress Toolkit - Architecture Documentation

## 📁 Project Structure

```
distress-toolkit/
├── public/                      # Static assets
├── src/
│   ├── components/             # React components
│   │   ├── Auth/              # Authentication components
│   │   │   ├── LoginForm.tsx
│   │   │   └── SignupForm.tsx
│   │   ├── Layout/            # Layout components
│   │   │   ├── Sidebar.tsx
│   │   │   └── Header.tsx
│   │   └── Views/             # Main view components
│   │       ├── Dashboard.tsx
│   │       ├── MoodTracker.tsx
│   │       ├── Journal.tsx
│   │       ├── Breathing.tsx
│   │       ├── Meditation.tsx
│   │       ├── Assessment.tsx
│   │       ├── Emergency.tsx
│   │       ├── Resources.tsx
│   │       ├── Profile.tsx
│   │       └── Settings.tsx
│   ├── contexts/              # React Context providers
│   │   ├── AuthContext.tsx
│   │   └── ThemeContext.tsx
│   ├── data/                  # Static data and mock data
│   │   └── mockData.ts
│   ├── types/                 # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/                 # Utility functions
│   │   ├── cn.ts
│   │   ├── sentimentAnalysis.ts
│   │   └── storage.ts
│   ├── App.tsx                # Main application component
│   ├── main.tsx               # Application entry point
│   └── index.css              # Global styles
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite configuration
└── README.md                  # Project documentation
```

## 🏗️ Architecture Overview

### Component Hierarchy

```
App (ThemeProvider, AuthProvider)
├── AppContent
│   ├── Auth Views (if not authenticated)
│   │   ├── LoginForm
│   │   └── SignupForm
│   └── Main App (if authenticated)
│       ├── Sidebar
│       ├── Header
│       └── Active View
│           ├── Dashboard
│           ├── MoodTracker
│           ├── Journal
│           ├── Breathing
│           ├── Meditation
│           ├── Assessment
│           ├── Emergency
│           ├── Resources
│           ├── Profile
│           └── Settings
```

## 🔄 Data Flow

### State Management

#### 1. Global State (Context API)
- **AuthContext**: User authentication and session management
- **ThemeContext**: Dark/light mode theme switching

#### 2. Local State (useState)
- Component-specific UI state
- Form inputs and validation
- Modal/dialog visibility

#### 3. Persistent State (localStorage)
- User profile
- Mood entries
- Journal entries
- Assessments
- Activities
- User progress

### Data Persistence

```typescript
// Storage Structure in localStorage
{
  "user": {
    id: string,
    name: string,
    email: string,
    role: 'user' | 'admin',
    createdAt: Date
  },
  "moodEntries": MoodEntry[],
  "journalEntries": JournalEntry[],
  "assessments": StressAssessment[],
  "activities": Activity[],
  "userProgress": UserProgress,
  "theme": 'light' | 'dark'
}
```

## 🎯 Key Features Implementation

### 1. Authentication System

**File**: `src/contexts/AuthContext.tsx`

```typescript
// Provides:
- login(email, password): Authenticate user
- signup(name, email, password): Register new user
- logout(): Clear session
- user: Current user object
- isAuthenticated: Boolean flag
```

### 2. Mood Tracking

**Files**: 
- `src/components/Views/MoodTracker.tsx`
- `src/utils/sentimentAnalysis.ts`
- `src/utils/storage.ts`

**Flow**:
1. User selects mood and adjusts sliders
2. Optional notes are analyzed for sentiment
3. Data is saved to localStorage
4. Progress is updated
5. AI recommendations are generated
6. Mood trend is calculated

### 3. Journaling

**File**: `src/components/Views/Journal.tsx`

**Flow**:
1. User creates/edits journal entry
2. Content is analyzed for sentiment
3. Entry is saved with metadata
4. Searchable and filterable list
5. Detailed view with AI insights

### 4. Breathing Exercises

**File**: `src/components/Views/Breathing.tsx`

**Flow**:
1. User selects breathing pattern
2. Timer-based phase transitions
3. Visual feedback (animated circle)
4. Progress tracking (cycles, time)
5. Session completion saves activity

### 5. Charts & Visualization

**Library**: Recharts

**Charts Used**:
- **Area Chart**: Mood trends over 7 days
- **Line Chart**: Stress and energy levels
- **Pie Chart**: Activity distribution
- **Bar Chart**: Weekly activity breakdown

## 🎨 Design System

### Color Palette

```css
/* Primary Gradients */
--gradient-primary: from-purple-500 to-pink-500
--gradient-accent: from-purple-400 to-pink-400

/* Mood Colors */
--mood-excellent: green-500
--mood-good: blue-500
--mood-okay: yellow-500
--mood-bad: orange-500
--mood-terrible: red-500

/* Sentiment Colors */
--sentiment-positive: green
--sentiment-neutral: gray
--sentiment-negative: red

/* Status Colors */
--stress-low: green
--stress-moderate: yellow
--stress-high: orange
--stress-severe: red
```

### Typography

```css
/* Headings */
h1: text-3xl font-bold
h2: text-2xl font-bold
h3: text-lg font-semibold

/* Body */
body: text-base
small: text-sm
tiny: text-xs
```

### Spacing

```css
/* Layout */
container-padding: p-6 (24px)
card-padding: p-6 (24px)
gap-default: gap-6 (24px)

/* Components */
button-padding: px-6 py-3
input-padding: px-4 py-3
```

## 🔧 Utility Functions

### 1. Sentiment Analysis

**File**: `src/utils/sentimentAnalysis.ts`

```typescript
analyzeSentiment(text: string): 'positive' | 'neutral' | 'negative'
- Keyword-based sentiment detection
- Returns sentiment classification

getRecommendations(sentiment, moodTrend): string[]
- Generates personalized wellness tips
- Based on sentiment and mood patterns

analyzeMoodTrend(entries): 'improving' | 'declining' | 'stable'
- Analyzes last 7 mood entries
- Calculates trend direction
```

### 2. Storage Management

**File**: `src/utils/storage.ts`

```typescript
// CRUD operations for all data types
getMoodEntries()
saveMoodEntry(entry)
getJournalEntries()
saveJournalEntry(entry)
updateJournalEntry(id, updates)
deleteJournalEntry(id)
// ... etc
```

### 3. Class Name Utilities

**File**: `src/utils/cn.ts`

```typescript
cn(...classes): string
- Merges Tailwind classes
- Handles conditional classes
```

## 🔐 Security Considerations

### Current Implementation (Demo)
- Client-side only
- localStorage for data persistence
- No real authentication
- No data encryption

### Production Recommendations
1. **Backend API**
   - JWT token authentication
   - Secure password hashing (bcrypt)
   - HTTPS only
   - Rate limiting

2. **Data Security**
   - Encrypt sensitive data at rest
   - Secure API endpoints
   - Input sanitization
   - XSS protection

3. **Privacy**
   - GDPR compliance
   - Data retention policies
   - User consent management
   - Right to be forgotten

## 📊 Performance Optimization

### Current Optimizations
1. **Code Splitting**: Dynamic imports for views
2. **Lazy Loading**: Components loaded on demand
3. **Memoization**: React.memo for expensive components
4. **Local Storage**: Fast client-side data access

### Future Optimizations
1. **Virtual Scrolling**: For large lists
2. **Service Workers**: Offline functionality
3. **CDN**: Static asset delivery
4. **Image Optimization**: WebP format
5. **Bundle Analysis**: Tree shaking

## 🧪 Testing Strategy

### Recommended Tests

#### 1. Unit Tests
```typescript
// Components
- LoginForm: Form validation
- MoodTracker: Slider interactions
- sentimentAnalysis: Text classification

// Utils
- storage: CRUD operations
- analyzeMoodTrend: Calculations
```

#### 2. Integration Tests
```typescript
// User flows
- Complete mood logging workflow
- Journal entry creation and editing
- Breathing exercise session
- Stress assessment completion
```

#### 3. E2E Tests
```typescript
// Critical paths
- User registration → mood logging
- Login → dashboard navigation
- Emergency contact access
```

## 🚀 Deployment

### Build Process

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

### Deployment Options

1. **Static Hosting**
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3 + CloudFront

2. **Full-Stack**
   - Heroku
   - Railway
   - AWS Elastic Beanstalk
   - DigitalOcean App Platform

## 🔄 Future Enhancements

### Backend Integration
```
API Structure:
POST   /api/auth/login
POST   /api/auth/signup
GET    /api/user/profile
GET    /api/moods
POST   /api/moods
GET    /api/journal
POST   /api/journal
PUT    /api/journal/:id
DELETE /api/journal/:id
GET    /api/assessments
POST   /api/assessments
GET    /api/analytics
```

### Database Schema
```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  password_hash VARCHAR(255),
  name VARCHAR(255),
  role VARCHAR(50),
  created_at TIMESTAMP
);

-- Mood Entries
CREATE TABLE mood_entries (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  mood VARCHAR(50),
  energy INTEGER,
  stress INTEGER,
  anxiety INTEGER,
  notes TEXT,
  sentiment VARCHAR(50),
  created_at TIMESTAMP
);

-- Journal Entries
CREATE TABLE journal_entries (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  title VARCHAR(255),
  content TEXT,
  sentiment VARCHAR(50),
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);
```

## 📚 Learning Resources

### React & TypeScript
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Tailwind CSS
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Headless UI](https://headlessui.com)

### Data Visualization
- [Recharts Documentation](https://recharts.org)

### Mental Health APIs
- [OpenAI API](https://openai.com/api/)
- [Google Cloud Natural Language](https://cloud.google.com/natural-language)
- [IBM Watson NLU](https://www.ibm.com/cloud/watson-natural-language-understanding)

---

This architecture is designed to be:
- ✅ Scalable
- ✅ Maintainable
- ✅ Type-safe
- ✅ Performance-optimized
- ✅ User-friendly
- ✅ Production-ready (with backend)
