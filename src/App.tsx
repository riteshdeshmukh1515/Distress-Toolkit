import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import LoginForm from './components/Auth/LoginForm';
import SignupForm from './components/Auth/SignupForm';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './components/Views/Dashboard';
import MoodTracker from './components/Views/MoodTracker';
import Journal from './components/Views/Journal';
import Breathing from './components/Views/Breathing';
import Meditation from './components/Views/Meditation';
import Soundscapes from './components/Views/Soundscapes';
import Affirmations from './components/Views/Affirmations';
import Activities from './components/Views/Activities';
import AIAssistantNew from './components/Views/AIAssistantNew';
import Assessment from './components/Views/Assessment';
import Emergency from './components/Views/Emergency';
import Resources from './components/Views/Resources';
import Profile from './components/Views/Profile';
import Settings from './components/Views/Settings';

const AppContent: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [activeView, setActiveView] = useState('dashboard');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900 flex items-center justify-center p-4">
        {authMode === 'login' ? (
          <LoginForm onToggleMode={() => setAuthMode('signup')} />
        ) : (
          <SignupForm onToggleMode={() => setAuthMode('login')} />
        )}
      </div>
    );
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'mood':
        return <MoodTracker />;
      case 'journal':
        return <Journal />;
      case 'breathing':
        return <Breathing />;
      case 'meditation':
        return <Meditation />;
      case 'soundscapes':
        return <Soundscapes />;
      case 'affirmations':
        return <Affirmations />;
      case 'activities':
        return <Activities />;
      case 'ai':
        return <AIAssistantNew />;
      case 'assessment':
        return <Assessment />;
      case 'emergency':
        return <Emergency />;
      case 'resources':
        return <Resources />;
      case 'profile':
        return <Profile />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
