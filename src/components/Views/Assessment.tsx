import React, { useState } from 'react';
import { ClipboardList, CheckCircle2, AlertTriangle } from 'lucide-react';
import { stressAssessmentQuestions, answerOptions } from '../../data/mockData';
import { storage } from '../../utils/storage';
import { useAuth } from '../../contexts/AuthContext';

const Assessment: React.FC = () => {
  const { user } = useAuth();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnswer = (questionId: string, value: number) => {
    setResponses(prev => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentQuestion < stressAssessmentQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const calculateResults = () => {
    const totalScore = Object.values(responses).reduce((sum, val) => sum + val, 0);
    
    let level: 'low' | 'moderate' | 'high' | 'severe';
    let recommendations: string[] = [];

    if (totalScore <= 13) {
      level = 'low';
      recommendations = [
        'Great! Your stress levels are low. Keep maintaining your current wellness practices.',
        'Continue regular exercise and healthy sleep habits.',
        'Practice mindfulness to maintain your mental well-being.',
      ];
    } else if (totalScore <= 26) {
      level = 'moderate';
      recommendations = [
        'Your stress levels are moderate. Consider implementing stress-reduction techniques.',
        'Try regular breathing exercises and meditation.',
        'Ensure you\'re getting adequate sleep and exercise.',
        'Consider talking to friends, family, or a counselor about stressors.',
      ];
    } else if (totalScore <= 39) {
      level = 'high';
      recommendations = [
        'Your stress levels are high. It\'s important to address this promptly.',
        'Practice daily meditation and breathing exercises.',
        'Consider seeking support from a mental health professional.',
        'Prioritize self-care activities and stress management.',
        'Limit caffeine and ensure regular physical activity.',
      ];
    } else {
      level = 'severe';
      recommendations = [
        'Your stress levels are very high. Please consider seeking professional help.',
        'Contact a mental health professional or counselor as soon as possible.',
        'Use our emergency contacts if you need immediate support.',
        'Practice breathing exercises multiple times daily.',
        'Reach out to trusted friends or family members for support.',
      ];
    }

    const assessment = {
      id: Date.now().toString(),
      userId: user?.id || '1',
      score: totalScore,
      level,
      responses,
      timestamp: new Date().toISOString(),
      recommendations,
    };

    storage.saveAssessment(assessment);

    const progress = storage.getUserProgress();
    storage.updateProgress({
      assessmentsTaken: progress.assessmentsTaken + 1,
      lastActivity: new Date().toISOString(),
    });

    setResult(assessment);
    setIsCompleted(true);
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setResponses({});
    setIsCompleted(false);
    setResult(null);
  };

  const progressPercentage = ((currentQuestion + 1) / stressAssessmentQuestions.length) * 100;

  if (isCompleted && result) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Assessment Results</h2>
          <p className="text-gray-600 dark:text-gray-400">Your stress assessment is complete</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm">
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-4 ${
              result.level === 'low' ? 'bg-green-100 dark:bg-green-900/30' :
              result.level === 'moderate' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
              result.level === 'high' ? 'bg-orange-100 dark:bg-orange-900/30' :
              'bg-red-100 dark:bg-red-900/30'
            }`}>
              {result.level === 'low' ? (
                <CheckCircle2 className="w-12 h-12 text-green-600 dark:text-green-400" />
              ) : (
                <AlertTriangle className={`w-12 h-12 ${
                  result.level === 'moderate' ? 'text-yellow-600 dark:text-yellow-400' :
                  result.level === 'high' ? 'text-orange-600 dark:text-orange-400' :
                  'text-red-600 dark:text-red-400'
                }`} />
              )}
            </div>

            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {result.level.charAt(0).toUpperCase() + result.level.slice(1)} Stress Level
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Your score: <span className="font-bold">{result.score}</span> out of 40
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800 mb-6">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Recommendations</h4>
            <ul className="space-y-3">
              {result.recommendations.map((rec: string, index: number) => (
                <li key={index} className="flex gap-3 text-gray-700 dark:text-gray-300">
                  <span className="text-purple-500 flex-shrink-0">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4">
            <button
              onClick={resetAssessment}
              className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              Take Another Assessment
            </button>
            <button
              onClick={() => window.location.hash = '#emergency'}
              className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-all"
            >
              Emergency Contacts
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = stressAssessmentQuestions[currentQuestion];
  const hasAnswered = responses[question.id] !== undefined;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Stress Assessment</h2>
        <p className="text-gray-600 dark:text-gray-400">Answer these questions to evaluate your stress levels</p>
      </div>

      {/* Progress Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Question {currentQuestion + 1} of {stressAssessmentQuestions.length}
          </span>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {Math.round(progressPercentage)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm">
        <div className="mb-8">
          <div className="flex items-start gap-3 mb-4">
            <ClipboardList className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              {question.question}
            </h3>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 ml-9">
            In the last month, how often have you experienced this?
          </p>
        </div>

        <div className="space-y-3 mb-8">
          {answerOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleAnswer(question.id, option.value)}
              className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                responses[question.id] === option.value
                  ? 'bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-500'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  responses[question.id] === option.value
                    ? 'border-purple-500 bg-purple-500'
                    : 'border-gray-300 dark:border-gray-600'
                }`}>
                  {responses[question.id] === option.value && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
                <span className="font-medium text-gray-900 dark:text-white">{option.label}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="flex gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            onClick={handleNext}
            disabled={!hasAnswered}
            className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentQuestion === stressAssessmentQuestions.length - 1 ? 'See Results' : 'Next Question'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assessment;
