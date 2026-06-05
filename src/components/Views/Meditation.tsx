import React, { useState } from 'react';
import { Play, Brain, Clock, ExternalLink } from 'lucide-react';
import { meditationSessions } from '../../data/mockData';
import { meditationLinks } from '../../data/meditationLinks';
import { storage } from '../../utils/storage';

const Meditation: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSession, setSelectedSession] = useState<any>(null);

  const categories = [
    { id: 'all', label: 'All Sessions' },
    { id: 'stress', label: 'Stress Relief' },
    { id: 'anxiety', label: 'Anxiety' },
    { id: 'sleep', label: 'Sleep' },
    { id: 'focus', label: 'Focus' },
    { id: 'general', label: 'General' },
  ];

  const filteredSessions = selectedCategory === 'all'
    ? meditationSessions
    : meditationSessions.filter(s => s.category === selectedCategory);

  const handleStartMeditation = (session: any) => {
    setSelectedSession(session);
    
    // Simulate meditation session
    setTimeout(() => {
      storage.saveActivity({
        type: 'meditation',
        sessionId: session.id,
        duration: session.duration * 60,
        timestamp: new Date().toISOString(),
      });

      const progress = storage.getUserProgress();
      storage.updateProgress({
        totalMeditationTime: progress.totalMeditationTime + session.duration,
        lastActivity: new Date().toISOString(),
      });

      alert(`Meditation session "${session.name}" completed! Great work!`);
      setSelectedSession(null);
    }, 3000); // Demo: 3 seconds instead of actual duration
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Meditation</h2>
        <p className="text-gray-600 dark:text-gray-400">Guided meditation sessions for mental wellness</p>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
              selectedCategory === cat.id
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Sessions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSessions.map((session) => {
          const links = meditationLinks[session.category as keyof typeof meditationLinks] || [];
          const sessionLink = links[0]; // Get first link for this category
          
          return (
          <div
            key={session.id}
            className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
          >
            <div className="h-48 bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 flex items-center justify-center relative overflow-hidden group">
              {sessionLink ? (
                <>
                  <img 
                    src={sessionLink.thumbnail} 
                    alt={session.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </>
              ) : null}
              <Brain className="w-20 h-20 text-white opacity-80 relative z-10" />
            </div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {session.name}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  session.category === 'stress' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400' :
                  session.category === 'anxiety' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' :
                  session.category === 'sleep' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' :
                  session.category === 'focus' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
                  'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
                }`}>
                  {session.category}
                </span>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                {session.description}
              </p>
              
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 mb-2">
                  <Clock className="w-4 h-4" />
                  {session.duration} min
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => handleStartMeditation(session)}
                    disabled={selectedSession?.id === session.id}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Play className="w-4 h-4" />
                    {selectedSession?.id === session.id ? 'Tracking...' : 'Track'}
                  </button>
                  {sessionLink && (
                    <a
                      href={sessionLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
                      title="Open meditation video"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>

      {/* Benefits Section */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-600" />
          Benefits of Regular Meditation
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            'Reduces stress and anxiety',
            'Improves focus and concentration',
            'Enhances emotional well-being',
            'Promotes better sleep quality',
            'Increases self-awareness',
            'Develops patience and tolerance',
          ].map((benefit, index) => (
            <div key={index} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
              <span className="text-purple-500 mt-1">✓</span>
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Meditation;
