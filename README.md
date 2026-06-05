# 🧠 Distress Toolkit

### AI-Powered Mental Wellness & Emotional Support Platform

![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4-blue)
![Vite](https://img.shields.io/badge/Vite-7-purple)
![License](https://img.shields.io/badge/License-MIT-green)

---
🚀 Live Demo

Experience the application live:

🔗 Live Website: https://distress-toolkit.onrender.com

---
## 📖 Overview

Distress Toolkit is a comprehensive AI-powered mental wellness platform designed to help users manage stress, anxiety, emotional challenges, and daily mental well-being through interactive self-care tools.

The application combines modern web technologies with Artificial Intelligence to provide users with personalized emotional support, wellness tracking, guided meditation, mood analysis, journaling, affirmations, and stress-relief activities.

The primary goal of this project is to make mental wellness resources more accessible, engaging, and personalized through technology.

---

# 🎯 Problem Statement

Mental health challenges such as stress, anxiety, emotional burnout, and lack of self-awareness affect millions of people worldwide.

Many individuals struggle to:

* Monitor their emotional health regularly
* Identify stress patterns
* Practice mindfulness consistently
* Access wellness resources easily
* Receive personalized emotional support

Distress Toolkit addresses these challenges by providing a centralized platform containing AI-powered assistance, self-care tools, emotional tracking, and guided wellness activities.

---

# ✨ Key Features

## 🤖 AI Wellness Assistant

An intelligent AI-powered assistant that helps users:

* Discuss emotional concerns
* Receive wellness recommendations
* Practice self-reflection
* Get motivational support
* Learn stress-management techniques
* Access personalized guidance

### Supported AI Models

* Claude 3.5 Sonnet
* GPT-4 Turbo
* GPT-3.5 Turbo
* Gemini Pro
* Llama 3
* Claude Haiku

Powered through OpenRouter API integration.

---

## 😊 Mood Tracking System

Users can track their emotional state daily.

### Features

* Daily mood check-ins
* Emotional state selection
* Stress level monitoring
* Anxiety level tracking
* Energy level tracking
* Notes and reflections
* Historical mood analysis

### Mood Categories

* Excellent
* Good
* Okay
* Bad
* Terrible

### Benefits

* Understand emotional patterns
* Detect stress triggers
* Monitor emotional improvements
* Build self-awareness

---

## 📝 Smart Journal

A secure digital journal designed for emotional expression.

### Features

* Create journal entries
* Edit and delete entries
* Search journal history
* Emotional sentiment analysis
* Automatic mood categorization
* Reflection tracking

### AI Analysis

The journal uses sentiment analysis to classify entries as:

* Positive
* Neutral
* Negative

Helping users understand emotional trends over time.

---

## 🌬️ Guided Breathing Exercises

Interactive breathing techniques for stress reduction and relaxation.

### Included Exercises

### Box Breathing (4-4-4-4)

* Inhale: 4 seconds
* Hold: 4 seconds
* Exhale: 4 seconds
* Hold: 4 seconds

### 4-7-8 Breathing

* Inhale: 4 seconds
* Hold: 7 seconds
* Exhale: 8 seconds

### Deep Belly Breathing

Focuses on diaphragmatic breathing.

### Coherent Breathing

Maintains a steady breathing rhythm for emotional regulation.

### Features

* Animated breathing guide
* Real-time visual indicators
* Session progress tracking
* Duration monitoring

---

## 🧘 Meditation Center

Guided meditation sessions designed to improve mental well-being.

### Categories

* Stress Relief
* Anxiety Reduction
* Better Sleep
* Focus Enhancement
* Mindfulness Practice
* General Wellness

### Features

* Session tracking
* Meditation history
* Duration monitoring
* Direct YouTube integration
* Guided instructions

---

## 🎵 Relaxing Soundscapes

A collection of calming audio experiences.

### Categories

#### Nature Sounds

* Rain
* Ocean Waves
* Forest Ambience
* Water Streams

#### Relaxation Music

* Piano Music
* Ambient Sounds
* Meditation Music

#### Focus Audio

* White Noise
* Study Music
* Concentration Sounds

---

## ✨ Daily Affirmations

Positive affirmations designed to improve mindset and confidence.

### Features

* Daily affirmation generator
* Save favorites
* Copy affirmations
* Share positivity
* Motivation reminders

### Examples

* "I am capable of overcoming challenges."
* "I choose peace over worry."
* "Every day I am growing stronger."

---

## 🎲 Stress Relief Activities

Interactive activities designed to reduce stress and improve emotional balance.

### Included Activities

* Gratitude Challenge
* Mindful Walking
* Doodle Therapy
* Color Therapy
* Grounding Exercise
* Dance Break
* Progressive Muscle Relaxation
* Visualization Exercise
* Stretch Session
* Bubble Wrap Activity

### Features

* Step-by-step instructions
* Completion tracking
* Difficulty levels
* Estimated duration

---

## 📊 Wellness Dashboard

A personalized dashboard displaying mental wellness insights.

### Analytics

* Mood trends
* Stress patterns
* Activity completion statistics
* Meditation history
* Wellness streaks
* Emotional progress reports

### Visualizations

* Charts
* Graphs
* Progress indicators
* Wellness summaries

---

## 📚 Mental Health Resources

Curated educational resources including:

* Articles
* Videos
* Books
* Websites
* Mobile Apps
* Professional Resources

Topics include:

* Anxiety Management
* Depression Awareness
* Meditation
* Mindfulness
* Stress Reduction
* Emotional Wellness

---

## 🆘 Emergency Support

Emergency resources available for users needing immediate help.

### Includes

* Crisis Hotlines
* Emergency Contacts
* Support Organizations
* Self-Care Guidance
* Immediate Assistance Resources

---

# 🎨 User Interface Features

## Modern Design

* Beautiful UI/UX
* Responsive layout
* Mobile-first design
* Professional dashboard

## Accessibility

* Keyboard navigation
* Screen-reader support
* ARIA labels
* WCAG-friendly practices

## Themes

* Dark Mode
* Light Mode
* Dynamic theme switching

---

# 🛠️ Technology Stack

## Frontend

* React 19
* TypeScript
* Tailwind CSS
* Vite

## Libraries

* Recharts
* Lucide React
* date-fns
* OpenRouter SDK

## State Management

* React Context API
* Local Storage

---

# 📂 Project Structure

```text
distress-toolkit/
│
├── public/
├── src/
│   ├── components/
│   ├── contexts/
│   ├── data/
│   ├── utils/
│   ├── types/
│   └── App.tsx
│
├── .env
├── package.json
├── vite.config.ts
└── README.md
```

---

# 🚀 Installation Guide

### Clone Repository

```bash
git clone https://github.com/yourusername/distress-toolkit.git
```

### Navigate Into Project

```bash
cd distress-toolkit
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
VITE_OPENROUTER_API_KEY=your_api_key_here
```

### Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

# 📦 Production Build

```bash
npm run build
```

Preview Production Build:

```bash
npm run preview
```

---

# 🔒 Security

* API keys stored in environment variables
* Sensitive data excluded from Git
* Local browser storage
* Privacy-first design

---

# 🔮 Future Enhancements

* Backend Integration
* MongoDB Database
* User Authentication API
* Advanced AI Recommendations
* Voice Journaling
* Mobile Application
* Therapist Booking System
* Community Support Groups
* Habit Tracking
* Sleep Monitoring

---

# 🎓 Academic Value

This project is suitable for:

* Final Year Projects
* Major Projects
* Web Development Projects
* AI-Based Applications
* Human-Computer Interaction Projects
* Mental Health Technology Research

---

# 👨‍💻 Developer

**Ritesh Deshmukh**

Passionate Full Stack Developer focused on building impactful technology solutions that improve people's lives.

---

# 📄 License

This project is licensed under the MIT License.

---

# ⚠️ Disclaimer

This application is intended for wellness support purposes only and is not a replacement for professional medical, psychiatric, or psychological treatment.

If you are experiencing a mental health emergency, contact emergency services or a licensed mental health professional immediately.

---

## ❤️ Built with Care for Better Mental Wellness
