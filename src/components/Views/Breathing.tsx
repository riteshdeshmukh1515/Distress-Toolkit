import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Wind } from 'lucide-react';
import { breathingExercises } from '../../data/mockData';
import { storage } from '../../utils/storage';

const Breathing: React.FC = () => {
  const [selectedExercise, setSelectedExercise] = useState(breathingExercises[0]);
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale' | 'pause'>('inhale');
  const [timeLeft, setTimeLeft] = useState(selectedExercise.pattern.inhale);
  const [totalTime, setTotalTime] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Move to next phase
          let nextPhase: 'inhale' | 'hold' | 'exhale' | 'pause' = 'inhale';
          let nextTime = selectedExercise.pattern.inhale;

          if (phase === 'inhale') {
            nextPhase = 'hold';
            nextTime = selectedExercise.pattern.hold;
          } else if (phase === 'hold') {
            nextPhase = 'exhale';
            nextTime = selectedExercise.pattern.exhale;
          } else if (phase === 'exhale') {
            nextPhase = 'pause';
            nextTime = selectedExercise.pattern.pause;
          } else {
            nextPhase = 'inhale';
            nextTime = selectedExercise.pattern.inhale;
            setCycleCount((c) => c + 1);
          }

          setPhase(nextPhase);
          return nextTime;
        }
        return prev - 1;
      });

      setTotalTime((t) => t + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, phase, selectedExercise]);

  const handleStart = () => {
    setIsActive(true);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setPhase('inhale');
    setTimeLeft(selectedExercise.pattern.inhale);
    setTotalTime(0);
    setCycleCount(0);
  };

  const handleComplete = () => {
    setIsActive(false);
    
    // Save activity
    storage.saveActivity({
      type: 'breathing',
      exerciseId: selectedExercise.id,
      duration: totalTime,
      timestamp: new Date().toISOString(),
    });

    // Update progress
    const progress = storage.getUserProgress();
    storage.updateProgress({
      totalBreathingSessions: progress.totalBreathingSessions + 1,
      lastActivity: new Date().toISOString(),
    });

    alert(`Great job! You completed ${cycleCount} breathing cycles in ${Math.floor(totalTime / 60)} minutes.`);
    handleReset();
  };

  const getPhaseColor = () => {
    switch (phase) {
      case 'inhale': return 'from-blue-400 to-blue-600';
      case 'hold': return 'from-yellow-400 to-yellow-600';
      case 'exhale': return 'from-green-400 to-green-600';
      case 'pause': return 'from-purple-400 to-purple-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getPhaseInstruction = () => {
    switch (phase) {
      case 'inhale': return 'Breathe In';
      case 'hold': return 'Hold';
      case 'exhale': return 'Breathe Out';
      case 'pause': return 'Pause';
    }
  };

  const progress = (1 - timeLeft / selectedExercise.pattern[phase]) * 100;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Breathing Exercises</h2>
        <p className="text-gray-600 dark:text-gray-400">Guided breathing techniques to reduce stress and anxiety</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Exercise Selection */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Choose Exercise</h3>
          <div className="space-y-3">
            {breathingExercises.map((exercise) => (
              <button
                key={exercise.id}
                onClick={() => {
                  if (!isActive) {
                    setSelectedExercise(exercise);
                    handleReset();
                  }
                }}
                disabled={isActive}
                className={`w-full text-left p-4 rounded-lg transition-all ${
                  selectedExercise.id === exercise.id
                    ? 'bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-2 border-purple-500'
                    : 'bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Wind className={`w-5 h-5 flex-shrink-0 mt-1 ${
                    selectedExercise.id === exercise.id ? 'text-purple-600' : 'text-gray-400'
                  }`} />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{exercise.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{exercise.description}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                      <span>{exercise.duration / 60} min</span>
                      <span className="capitalize">{exercise.difficulty}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Breathing Visualizer */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm">
          <div className="flex flex-col items-center justify-center min-h-[500px]">
            {/* Circle Animation */}
            <div className="relative mb-12">
              <div className={`w-64 h-64 rounded-full bg-gradient-to-br ${getPhaseColor()} transition-all duration-1000 ${
                isActive && phase === 'inhale' ? 'scale-125' :
                isActive && phase === 'exhale' ? 'scale-75' :
                'scale-100'
              } flex items-center justify-center shadow-2xl`}>
                <div className="text-center text-white">
                  <div className="text-6xl font-bold mb-2">{timeLeft}</div>
                  <div className="text-xl font-semibold">{getPhaseInstruction()}</div>
                </div>
              </div>
              
              {/* Progress Ring */}
              <svg className="absolute inset-0 w-64 h-64 -rotate-90">
                <circle
                  cx="128"
                  cy="128"
                  r="120"
                  fill="none"
                  stroke="white"
                  strokeWidth="4"
                  strokeOpacity="0.3"
                />
                <circle
                  cx="128"
                  cy="128"
                  r="120"
                  fill="none"
                  stroke="white"
                  strokeWidth="4"
                  strokeDasharray={`${2 * Math.PI * 120}`}
                  strokeDashoffset={`${2 * Math.PI * 120 * (1 - progress / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 dark:text-white">{cycleCount}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Cycles</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 dark:text-white">
                  {Math.floor(totalTime / 60)}:{(totalTime % 60).toString().padStart(2, '0')}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Duration</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 dark:text-white capitalize">{phase}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Current Phase</div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-4">
              {!isActive ? (
                <button
                  onClick={handleStart}
                  className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all flex items-center gap-2 shadow-lg"
                >
                  <Play className="w-5 h-5" />
                  Start
                </button>
              ) : (
                <button
                  onClick={handlePause}
                  className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all flex items-center gap-2 shadow-lg"
                >
                  <Pause className="w-5 h-5" />
                  Pause
                </button>
              )}
              <button
                onClick={handleReset}
                className="px-8 py-4 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-all flex items-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                Reset
              </button>
              {totalTime > 60 && (
                <button
                  onClick={handleComplete}
                  className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all"
                >
                  Complete
                </button>
              )}
            </div>
          </div>

          {/* Pattern Info */}
          <div className="mt-8 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Breathing Pattern</h4>
            <div className="grid grid-cols-4 gap-4 text-sm">
              <div className="text-center">
                <div className="font-bold text-blue-600 dark:text-blue-400 text-lg">{selectedExercise.pattern.inhale}s</div>
                <div className="text-gray-600 dark:text-gray-400">Inhale</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-yellow-600 dark:text-yellow-400 text-lg">{selectedExercise.pattern.hold}s</div>
                <div className="text-gray-600 dark:text-gray-400">Hold</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-green-600 dark:text-green-400 text-lg">{selectedExercise.pattern.exhale}s</div>
                <div className="text-gray-600 dark:text-gray-400">Exhale</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-purple-600 dark:text-purple-400 text-lg">{selectedExercise.pattern.pause}s</div>
                <div className="text-gray-600 dark:text-gray-400">Pause</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Breathing;
