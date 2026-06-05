import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, Copy, Heart, Share2, BookmarkPlus, Check } from 'lucide-react';
import { dailyAffirmations } from '../../data/meditationLinks';

const Affirmations: React.FC = () => {
  const [currentAffirmation, setCurrentAffirmation] = useState('');
  const [savedAffirmations, setSavedAffirmations] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    // Get affirmation of the day (based on day of year)
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    const index = dayOfYear % dailyAffirmations.length;
    setCurrentAffirmation(dailyAffirmations[index]);

    // Load saved affirmations
    const saved = localStorage.getItem('savedAffirmations');
    if (saved) {
      setSavedAffirmations(JSON.parse(saved));
    }
  }, []);

  const getRandomAffirmation = () => {
    const randomIndex = Math.floor(Math.random() * dailyAffirmations.length);
    setCurrentAffirmation(dailyAffirmations[randomIndex]);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(currentAffirmation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const saveAffirmation = () => {
    if (!savedAffirmations.includes(currentAffirmation)) {
      const updated = [...savedAffirmations, currentAffirmation];
      setSavedAffirmations(updated);
      localStorage.setItem('savedAffirmations', JSON.stringify(updated));
    }
  };

  const shareAffirmation = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Daily Affirmation',
        text: currentAffirmation,
      });
    } else {
      copyToClipboard();
    }
  };

  const removeAffirmation = (affirmation: string) => {
    const updated = savedAffirmations.filter(a => a !== affirmation);
    setSavedAffirmations(updated);
    localStorage.setItem('savedAffirmations', JSON.stringify(updated));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          ✨ Daily Affirmations & Motivation
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Start your day with positive affirmations to boost your mood and mindset
        </p>
      </div>

      {/* Main Affirmation Card */}
      <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-2xl p-8 text-white shadow-2xl">
        <div className="text-center mb-8">
          <Sparkles className="w-12 h-12 mx-auto mb-4 animate-pulse" />
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-90">
            Affirmation of the Day
          </h3>
          <p className="text-3xl md:text-4xl font-bold leading-relaxed mb-8 min-h-[120px] flex items-center justify-center">
            "{currentAffirmation}"
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={getRandomAffirmation}
            className="px-6 py-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg font-medium transition-all flex items-center gap-2 border border-white/30"
          >
            <RefreshCw className="w-4 h-4" />
            New Affirmation
          </button>
          <button
            onClick={copyToClipboard}
            className="px-6 py-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg font-medium transition-all flex items-center gap-2 border border-white/30"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
          <button
            onClick={saveAffirmation}
            className="px-6 py-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg font-medium transition-all flex items-center gap-2 border border-white/30"
          >
            <BookmarkPlus className="w-4 h-4" />
            Save
          </button>
          <button
            onClick={shareAffirmation}
            className="px-6 py-3 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg font-medium transition-all flex items-center gap-2 border border-white/30"
          >
            <Share2 className="w-4 h-4" />
            Share
          </button>
        </div>
      </div>

      {/* How to Use Affirmations */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Heart className="w-5 h-5 text-pink-500" />
          How to Use Affirmations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { step: '1', title: 'Read Slowly', text: 'Take your time with each word' },
            { step: '2', title: 'Say Out Loud', text: 'Hear your voice affirming it' },
            { step: '3', title: 'Believe It', text: 'Feel the truth in your heart' },
            { step: '4', title: 'Repeat Often', text: 'Say it 3-5 times daily' },
            { step: '5', title: 'Feel Emotions', text: 'Connect with positive feelings' },
            { step: '6', title: 'Make It Routine', text: 'Morning and bedtime work best' },
          ].map((item) => (
            <div key={item.step} className="flex gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center font-bold">
                {item.step}
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Saved Affirmations */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <BookmarkPlus className="w-5 h-5 text-purple-500" />
            Saved Affirmations ({savedAffirmations.length})
          </h3>
          <button
            onClick={() => setShowSaved(!showSaved)}
            className="text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium"
          >
            {showSaved ? 'Hide' : 'Show'}
          </button>
        </div>

        {showSaved && (
          <div className="space-y-3">
            {savedAffirmations.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                No saved affirmations yet. Click "Save" to add your favorites!
              </p>
            ) : (
              savedAffirmations.map((affirmation, index) => (
                <div
                  key={index}
                  className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg flex items-start justify-between gap-4"
                >
                  <p className="text-gray-700 dark:text-gray-300 flex-1">"{affirmation}"</p>
                  <button
                    onClick={() => removeAffirmation(affirmation)}
                    className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* All Affirmations */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Browse All Affirmations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
          {dailyAffirmations.map((affirmation, index) => (
            <button
              key={index}
              onClick={() => setCurrentAffirmation(affirmation)}
              className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg text-left hover:shadow-md transition-all border border-purple-200 dark:border-purple-800"
            >
              <p className="text-sm text-gray-700 dark:text-gray-300">"{affirmation}"</p>
            </button>
          ))}
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Why Affirmations Work
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Rewire negative thought patterns',
            'Boost self-confidence and self-esteem',
            'Reduce stress and anxiety',
            'Improve focus and motivation',
            'Create a positive mindset',
            'Enhance overall well-being',
          ].map((benefit, index) => (
            <div key={index} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
              <span className="text-purple-500">✓</span>
              <span className="text-sm">{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Affirmations;
