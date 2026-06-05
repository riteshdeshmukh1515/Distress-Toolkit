import React, { useState } from 'react';
import { Gamepad2, Play, X, CheckCircle2, Clock, TrendingUp } from 'lucide-react';
import { stressBustingActivities, activityInstructions } from '../../data/activities';

const Activities: React.FC = () => {
  const [selectedActivity, setSelectedActivity] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedActivities, setCompletedActivities] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Activities' },
    { id: 'creative', label: 'Creative' },
    { id: 'physical', label: 'Physical' },
    { id: 'mental', label: 'Mental' },
    { id: 'fun', label: 'Fun' },
    { id: 'reflection', label: 'Reflection' },
  ];

  const filteredActivities = selectedCategory === 'all'
    ? stressBustingActivities
    : stressBustingActivities.filter(a => a.category === selectedCategory);

  const startActivity = (activity: any) => {
    setSelectedActivity(activity);
    setIsPlaying(true);
    setCurrentStep(0);
  };

  const nextStep = () => {
    const instructions = activityInstructions[selectedActivity.id];
    if (currentStep < instructions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      completeActivity();
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const completeActivity = () => {
    if (!completedActivities.includes(selectedActivity.id)) {
      setCompletedActivities([...completedActivities, selectedActivity.id]);
      localStorage.setItem('completedActivities', JSON.stringify([...completedActivities, selectedActivity.id]));
    }
    setIsPlaying(false);
    setSelectedActivity(null);
    setCurrentStep(0);
  };

  const closeActivity = () => {
    setIsPlaying(false);
    setSelectedActivity(null);
    setCurrentStep(0);
  };

  React.useEffect(() => {
    const saved = localStorage.getItem('completedActivities');
    if (saved) {
      setCompletedActivities(JSON.parse(saved));
    }
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          🎲 Fun & Interactive Stress-Busting Activities
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Engage in playful activities designed to reduce stress and boost your mood
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white">
          <div className="flex items-center gap-3">
            <Gamepad2 className="w-10 h-10" />
            <div>
              <div className="text-3xl font-bold">{stressBustingActivities.length}</div>
              <div className="text-sm opacity-90">Total Activities</div>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-6 text-white">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-10 h-10" />
            <div>
              <div className="text-3xl font-bold">{completedActivities.length}</div>
              <div className="text-sm opacity-90">Completed</div>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-6 text-white">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-10 h-10" />
            <div>
              <div className="text-3xl font-bold">
                {Math.round((completedActivities.length / stressBustingActivities.length) * 100)}%
              </div>
              <div className="text-sm opacity-90">Progress</div>
            </div>
          </div>
        </div>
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

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredActivities.map((activity) => {
          const isCompleted = completedActivities.includes(activity.id);
          
          return (
            <div
              key={activity.id}
              className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all ${
                isCompleted ? 'border-2 border-green-500' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{activity.icon}</div>
                {isCompleted && (
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                )}
              </div>

              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                {activity.name}
              </h3>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {activity.description}
              </p>

              <div className="flex items-center gap-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {activity.duration} min
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                  activity.difficulty === 'easy' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
                  activity.difficulty === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400' :
                  'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                }`}>
                  {activity.difficulty}
                </span>
              </div>

              <button
                onClick={() => startActivity(activity)}
                className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4" />
                Start Activity
              </button>
            </div>
          );
        })}
      </div>

      {/* Activity Modal */}
      {isPlaying && selectedActivity && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="text-5xl">{selectedActivity.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedActivity.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Step {currentStep + 1} of {activityInstructions[selectedActivity.id].length}
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeActivity}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${((currentStep + 1) / activityInstructions[selectedActivity.id].length) * 100}%`
                    }}
                  />
                </div>
              </div>

              {/* Instruction */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-8 mb-6 min-h-[200px] flex items-center justify-center">
                <p className="text-xl md:text-2xl text-center text-gray-900 dark:text-white font-medium leading-relaxed">
                  {activityInstructions[selectedActivity.id][currentStep]}
                </p>
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-4">
                {currentStep > 0 && (
                  <button
                    onClick={previousStep}
                    className="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                  >
                    Previous
                  </button>
                )}
                <button
                  onClick={nextStep}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
                >
                  {currentStep === activityInstructions[selectedActivity.id].length - 1
                    ? 'Complete'
                    : 'Next Step'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          💡 Tips for Maximum Benefit
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            'Set aside dedicated time without distractions',
            'Be fully present and engaged in the activity',
            'Don\'t judge yourself - there\'s no "right" way',
            'Try different activities to find what works for you',
            'Practice regularly for best results',
            'Combine with breathing or meditation',
          ].map((tip, index) => (
            <div key={index} className="flex gap-2 text-sm text-gray-700 dark:text-gray-300">
              <span className="text-purple-500">•</span>
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Activities;
