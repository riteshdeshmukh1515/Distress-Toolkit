import React, { useEffect, useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Activity, BookOpen, Wind, Brain, Award, Sparkles } from 'lucide-react';
import { storage } from '../../utils/storage';
import { motivationalQuotes } from '../../data/mockData';
import { format, subDays } from 'date-fns';

const Dashboard: React.FC = () => {
  const [progress] = useState(storage.getUserProgress());
  const [moodData, setMoodData] = useState<any[]>([]);
  const [quote, setQuote] = useState(motivationalQuotes[0]);

  useEffect(() => {
    // Get mood data for the last 7 days
    const entries = storage.getMoodEntries();
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = subDays(new Date(), 6 - i);
      const dateStr = format(date, 'yyyy-MM-dd');
      const dayEntries = entries.filter((e: any) => 
        format(new Date(e.timestamp), 'yyyy-MM-dd') === dateStr
      );
      
      const moodValues = { excellent: 5, good: 4, okay: 3, bad: 2, terrible: 1 };
      const avgMood = dayEntries.length > 0
        ? dayEntries.reduce((sum: number, e: any) => sum + (moodValues[e.mood as keyof typeof moodValues] || 3), 0) / dayEntries.length
        : 3;
      
      const avgStress = dayEntries.length > 0
        ? dayEntries.reduce((sum: number, e: any) => sum + e.stress, 0) / dayEntries.length
        : 5;
      
      const avgEnergy = dayEntries.length > 0
        ? dayEntries.reduce((sum: number, e: any) => sum + e.energy, 0) / dayEntries.length
        : 5;

      return {
        date: format(date, 'MMM dd'),
        mood: Math.round(avgMood * 10) / 10,
        stress: Math.round(avgStress * 10) / 10,
        energy: Math.round(avgEnergy * 10) / 10,
      };
    });
    
    setMoodData(last7Days);

    // Random quote
    setQuote(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
  }, []);

  const stats = [
    {
      label: 'Mood Entries',
      value: progress.totalMoodEntries,
      icon: Activity,
      color: 'from-purple-500 to-purple-600',
      change: '+12%',
    },
    {
      label: 'Journal Entries',
      value: progress.totalJournalEntries,
      icon: BookOpen,
      color: 'from-blue-500 to-blue-600',
      change: '+8%',
    },
    {
      label: 'Breathing Sessions',
      value: progress.totalBreathingSessions,
      icon: Wind,
      color: 'from-green-500 to-green-600',
      change: '+15%',
    },
    {
      label: 'Meditation Minutes',
      value: progress.totalMeditationTime,
      icon: Brain,
      color: 'from-pink-500 to-pink-600',
      change: '+20%',
    },
  ];

  const activityData = [
    { name: 'Mood', value: progress.totalMoodEntries },
    { name: 'Journal', value: progress.totalJournalEntries },
    { name: 'Breathing', value: progress.totalBreathingSessions },
    { name: 'Meditation', value: Math.floor(progress.totalMeditationTime / 10) },
  ];

  const COLORS = ['#a855f7', '#3b82f6', '#10b981', '#ec4899'];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">Your Wellness Dashboard</h1>
            <p className="text-purple-100 mb-6">Track your mental health journey and celebrate your progress</p>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
              <div className="flex items-start gap-3">
                <Sparkles className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-lg font-medium mb-1">"{quote.text}"</p>
                  <p className="text-sm text-purple-100">— {quote.author}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 ml-6">
            <div className="text-center">
              <Award className="w-12 h-12 mx-auto mb-2" />
              <div className="text-4xl font-bold">{progress.streakDays}</div>
              <div className="text-sm text-purple-100">Day Streak</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-green-600 dark:text-green-400">
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mood Trend */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-purple-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Mood Trend (7 Days)</h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={moodData}>
              <defs>
                <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <YAxis domain={[0, 5]} stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Area type="monotone" dataKey="mood" stroke="#a855f7" strokeWidth={2} fill="url(#moodGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Stress & Energy */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="w-5 h-5 text-blue-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Stress & Energy Levels</h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={moodData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <YAxis domain={[0, 10]} stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Line type="monotone" dataKey="stress" stroke="#ef4444" strokeWidth={2} />
              <Line type="monotone" dataKey="energy" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Activity Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Activity Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={activityData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {activityData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={moodData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="energy" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
