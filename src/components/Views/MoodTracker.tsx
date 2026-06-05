import React, { useState, useEffect } from 'react';
import { Smile, Meh, Frown, Angry, Heart, Zap, AlertCircle, Save, Calendar } from 'lucide-react';
import { storage } from '../../utils/storage';
import { useAuth } from '../../contexts/AuthContext';
import { analyzeSentiment, getRecommendations, analyzeMoodTrend } from '../../utils/sentimentAnalysis';
import { format } from 'date-fns';

const MoodTracker: React.FC = () => {
  const { user } = useAuth();
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [energy, setEnergy] = useState(5);
  const [stress, setStress] = useState(5);
  const [anxiety, setAnxiety] = useState(5);
  const [notes, setNotes] = useState('');
  const [entries, setEntries] = useState<any[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setEntries(storage.getMoodEntries());
  }, []);

  const moods = [
    { id: 'excellent', label: 'Excellent', icon: Heart, color: 'text-green-500', bgColor: 'bg-green-50 dark:bg-green-900/20', borderColor: 'border-green-500' },
    { id: 'good', label: 'Good', icon: Smile, color: 'text-blue-500', bgColor: 'bg-blue-50 dark:bg-blue-900/20', borderColor: 'border-blue-500' },
    { id: 'okay', label: 'Okay', icon: Meh, color: 'text-yellow-500', bgColor: 'bg-yellow-50 dark:bg-yellow-900/20', borderColor: 'border-yellow-500' },
    { id: 'bad', label: 'Bad', icon: Frown, color: 'text-orange-500', bgColor: 'bg-orange-50 dark:bg-orange-900/20', borderColor: 'border-orange-500' },
    { id: 'terrible', label: 'Terrible', icon: Angry, color: 'text-red-500', bgColor: 'bg-red-50 dark:bg-red-900/20', borderColor: 'border-red-500' },
  ];

  const handleSave = () => {
    if (!selectedMood) {
      alert('Please select a mood');
      return;
    }

    const sentiment = notes ? analyzeSentiment(notes) : 'neutral';
    
    const entry = {
      id: Date.now().toString(),
      userId: user?.id || '1',
      mood: selectedMood,
      energy,
      stress,
      anxiety,
      notes,
      sentiment,
      timestamp: new Date().toISOString(),
    };

    storage.saveMoodEntry(entry);
    
    // Update progress
    const progress = storage.getUserProgress();
    storage.updateProgress({
      totalMoodEntries: progress.totalMoodEntries + 1,
      lastActivity: new Date().toISOString(),
    });

    // Reset form
    setSelectedMood('');
    setEnergy(5);
    setStress(5);
    setAnxiety(5);
    setNotes('');
    setEntries(storage.getMoodEntries());
    
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const moodTrend = analyzeMoodTrend(entries);
  const recentEntries = entries.slice(-5).reverse();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Mood Tracker</h2>
        <p className="text-gray-600 dark:text-gray-400">How are you feeling today? Track your emotional state.</p>
      </div>

      {showSuccess && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 flex items-center gap-3">
          <Heart className="w-5 h-5 text-green-600 dark:text-green-400" />
          <p className="text-green-800 dark:text-green-300 font-medium">Mood logged successfully!</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mood Entry Form */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Log Your Mood</h3>

          {/* Mood Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              How do you feel?
            </label>
            <div className="grid grid-cols-5 gap-3">
              {moods.map((mood) => {
                const Icon = mood.icon;
                const isSelected = selectedMood === mood.id;
                
                return (
                  <button
                    key={mood.id}
                    onClick={() => setSelectedMood(mood.id)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      isSelected
                        ? `${mood.bgColor} ${mood.borderColor}`
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <Icon className={`w-8 h-8 mx-auto mb-2 ${isSelected ? mood.color : 'text-gray-400'}`} />
                    <div className={`text-xs font-medium ${isSelected ? mood.color : 'text-gray-600 dark:text-gray-400'}`}>
                      {mood.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-6 mb-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  Energy Level
                </label>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{energy}/10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={energy}
                onChange={(e) => setEnergy(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  <AlertCircle className="w-4 h-4 text-orange-500" />
                  Stress Level
                </label>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{stress}/10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={stress}
                onChange={(e) => setStress(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  <Heart className="w-4 h-4 text-red-500" />
                  Anxiety Level
                </label>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{anxiety}/10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={anxiety}
                onChange={(e) => setAnxiety(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What's on your mind? (AI will analyze sentiment)"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
              rows={4}
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            Save Mood Entry
          </button>
        </div>

        {/* Insights */}
        <div className="space-y-6">
          {/* Mood Trend */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Mood Trend</h3>
            <div className="text-center">
              {moodTrend === 'improving' && (
                <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-4xl mb-2">📈</div>
                  <p className="text-green-600 dark:text-green-400 font-semibold">Improving!</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Your mood is getting better</p>
                </div>
              )}
              {moodTrend === 'declining' && (
                <div className="p-6 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                  <div className="text-4xl mb-2">📉</div>
                  <p className="text-orange-600 dark:text-orange-400 font-semibold">Declining</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Consider self-care activities</p>
                </div>
              )}
              {moodTrend === 'stable' && (
                <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="text-4xl mb-2">➡️</div>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold">Stable</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Consistent mood pattern</p>
                </div>
              )}
              {moodTrend === 'insufficient-data' && (
                <div className="p-6 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div className="text-4xl mb-2">📊</div>
                  <p className="text-gray-600 dark:text-gray-400 font-semibold">Gathering Data</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Log more entries for insights</p>
                </div>
              )}
            </div>
          </div>

          {/* AI Recommendations */}
          {notes && (
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">AI Insights</h3>
              <div className="space-y-2">
                {getRecommendations(analyzeSentiment(notes), moodTrend).slice(0, 3).map((rec, index) => (
                  <div key={index} className="flex gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <span className="text-purple-500">•</span>
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Entries */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Entries</h3>
        <div className="space-y-3">
          {recentEntries.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No entries yet. Start tracking your mood!</p>
          ) : (
            recentEntries.map((entry) => {
              const mood = moods.find(m => m.id === entry.mood);
              const Icon = mood?.icon || Smile;
              
              return (
                <div key={entry.id} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <Icon className={`w-8 h-8 ${mood?.color}`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900 dark:text-white capitalize">{entry.mood}</span>
                      {entry.sentiment && (
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          entry.sentiment === 'positive' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
                          entry.sentiment === 'negative' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' :
                          'bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                        }`}>
                          {entry.sentiment}
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Energy: {entry.energy} | Stress: {entry.stress} | Anxiety: {entry.anxiety}
                    </div>
                    {entry.notes && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-1">{entry.notes}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                    <Calendar className="w-4 h-4" />
                    {format(new Date(entry.timestamp), 'MMM dd, h:mm a')}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;
