import React, { useState } from 'react';
import { Music, Play, ExternalLink, Waves, TreePine, CloudRain, Piano, Sparkles, Focus } from 'lucide-react';
import { soundscapes } from '../../data/meditationLinks';

const Soundscapes: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Sounds', icon: Music },
    { id: 'nature', label: 'Nature', icon: TreePine },
    { id: 'music', label: 'Music', icon: Piano },
    { id: 'focus', label: 'Focus', icon: Focus },
  ];

  const filteredSounds = selectedCategory === 'all'
    ? soundscapes
    : soundscapes.filter(s => s.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'nature': return TreePine;
      case 'music': return Piano;
      case 'focus': return Focus;
      default: return Music;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          🎵 Soothing Music & Soundscapes
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Relax with calming sounds, music, and nature ambience for focus and peace
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <Icon className="w-4 h-4" />
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Soundscapes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSounds.map((sound) => {
          const Icon = getCategoryIcon(sound.category);
          
          return (
            <div
              key={sound.id}
              className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
            >
              {/* Thumbnail */}
              <div className="relative h-48 bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 overflow-hidden">
                <img
                  src={sound.thumbnail}
                  alt={sound.name}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-center">
                  <Icon className="w-16 h-16 text-white opacity-80" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {sound.name}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                    sound.category === 'nature' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
                    sound.category === 'music' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' :
                    'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                  }`}>
                    {sound.category}
                  </span>
                </div>

                <a
                  href={sound.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  Play Sound
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Benefits Section */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          Benefits of Sound Therapy
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: <CloudRain className="w-5 h-5" />, text: 'Reduces stress and anxiety' },
            { icon: <Waves className="w-5 h-5" />, text: 'Improves focus and concentration' },
            { icon: <TreePine className="w-5 h-5" />, text: 'Promotes better sleep quality' },
            { icon: <Piano className="w-5 h-5" />, text: 'Enhances mood and emotions' },
            { icon: <Music className="w-5 h-5" />, text: 'Lowers blood pressure' },
            { icon: <Focus className="w-5 h-5" />, text: 'Increases productivity' },
          ].map((benefit, index) => (
            <div key={index} className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
              <div className="text-purple-500">{benefit.icon}</div>
              <span className="text-sm">{benefit.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Usage Tips */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          How to Use Soundscapes
        </h3>
        <div className="space-y-3">
          {[
            { emoji: '🎧', title: 'Use Headphones', text: 'For the best immersive experience' },
            { emoji: '🔊', title: 'Adjust Volume', text: 'Keep it comfortable, not too loud' },
            { emoji: '⏰', title: 'Set Duration', text: 'Start with 10-15 minutes' },
            { emoji: '🧘', title: 'Get Comfortable', text: 'Sit or lie in a relaxed position' },
            { emoji: '👁️', title: 'Close Eyes', text: 'Enhance the sensory experience' },
            { emoji: '🌙', title: 'Perfect for Sleep', text: 'Use at bedtime for better rest' },
          ].map((tip, index) => (
            <div key={index} className="flex gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <span className="text-2xl">{tip.emoji}</span>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">{tip.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{tip.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Soundscapes;
