import React from 'react';
import { User, Mail, Calendar, Award, Activity, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { storage } from '../../utils/storage';
import { format } from 'date-fns';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const progress = storage.getUserProgress();
  const moodEntries = storage.getMoodEntries();
  const journalEntries = storage.getJournalEntries();

  const stats = [
    { label: 'Total Mood Logs', value: progress.totalMoodEntries, icon: Activity, color: 'text-purple-600' },
    { label: 'Journal Entries', value: progress.totalJournalEntries, icon: Activity, color: 'text-blue-600' },
    { label: 'Breathing Sessions', value: progress.totalBreathingSessions, icon: Activity, color: 'text-green-600' },
    { label: 'Meditation Time', value: `${progress.totalMeditationTime} min`, icon: Activity, color: 'text-pink-600' },
    { label: 'Assessments Taken', value: progress.assessmentsTaken, icon: Activity, color: 'text-orange-600' },
    { label: 'Current Streak', value: `${progress.streakDays} days`, icon: TrendingUp, color: 'text-yellow-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Profile</h2>
        <p className="text-gray-600 dark:text-gray-400">Your account information and wellness journey</p>
      </div>

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-8 text-white">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl font-bold border-4 border-white/30">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1">
            <h3 className="text-3xl font-bold mb-2">{user?.name || 'User'}</h3>
            <div className="flex items-center gap-4 text-purple-100">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>{user?.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Joined {format(user?.createdAt || new Date(), 'MMMM yyyy')}</span>
              </div>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 text-center border-2 border-white/30">
            <Award className="w-12 h-12 mx-auto mb-2" />
            <div className="text-3xl font-bold">{progress.streakDays}</div>
            <div className="text-sm text-purple-100">Day Streak</div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Your Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Moods */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Mood Entries</h3>
          <div className="space-y-3">
            {moodEntries.slice(-5).reverse().map((entry: any) => (
              <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-900 dark:text-white capitalize">{entry.mood}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {format(new Date(entry.timestamp), 'MMM dd, h:mm a')}
                  </div>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Stress: {entry.stress}/10
                </div>
              </div>
            ))}
            {moodEntries.length === 0 && (
              <p className="text-center text-gray-500 dark:text-gray-400 py-8">No mood entries yet</p>
            )}
          </div>
        </div>

        {/* Recent Journals */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Journal Entries</h3>
          <div className="space-y-3">
            {journalEntries.slice(-5).reverse().map((entry: any) => (
              <div key={entry.id} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <div className="font-medium text-gray-900 dark:text-white mb-1 line-clamp-1">
                  {entry.title}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                  {entry.content}
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {format(new Date(entry.timestamp), 'MMM dd, yyyy')}
                  </div>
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
              </div>
            ))}
            {journalEntries.length === 0 && (
              <p className="text-center text-gray-500 dark:text-gray-400 py-8">No journal entries yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Account Info */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <User className="w-5 h-5" />
          Account Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={user?.name || ''}
              disabled
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Account Type
            </label>
            <input
              type="text"
              value={user?.role === 'admin' ? 'Administrator' : 'User'}
              disabled
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white capitalize"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Member Since
            </label>
            <input
              type="text"
              value={format(user?.createdAt || new Date(), 'MMMM dd, yyyy')}
              disabled
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
