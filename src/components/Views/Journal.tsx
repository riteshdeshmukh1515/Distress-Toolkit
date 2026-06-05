import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, Save, X, BookOpen, Calendar } from 'lucide-react';
import { storage } from '../../utils/storage';
import { useAuth } from '../../contexts/AuthContext';
import { analyzeSentiment } from '../../utils/sentimentAnalysis';
import { format } from 'date-fns';

const Journal: React.FC = () => {
  const { user } = useAuth();
  const [entries, setEntries] = useState<any[]>([]);
  const [isWriting, setIsWriting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<any>(null);

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = () => {
    setEntries(storage.getJournalEntries().reverse());
  };

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content');
      return;
    }

    const sentiment = analyzeSentiment(content);

    if (editingId) {
      storage.updateJournalEntry(editingId, {
        title,
        content,
        sentiment,
        timestamp: new Date().toISOString(),
      });
    } else {
      const entry = {
        id: Date.now().toString(),
        userId: user?.id || '1',
        title,
        content,
        sentiment,
        timestamp: new Date().toISOString(),
        tags: [],
      };
      storage.saveJournalEntry(entry);

      // Update progress
      const progress = storage.getUserProgress();
      storage.updateProgress({
        totalJournalEntries: progress.totalJournalEntries + 1,
        lastActivity: new Date().toISOString(),
      });
    }

    resetForm();
    loadEntries();
  };

  const handleEdit = (entry: any) => {
    setTitle(entry.title);
    setContent(entry.content);
    setEditingId(entry.id);
    setIsWriting(true);
    setSelectedEntry(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this journal entry?')) {
      storage.deleteJournalEntry(id);
      loadEntries();
      setSelectedEntry(null);
    }
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setEditingId(null);
    setIsWriting(false);
  };

  const filteredEntries = entries.filter(entry =>
    entry.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Journal</h2>
          <p className="text-gray-600 dark:text-gray-400">Express your thoughts and feelings freely</p>
        </div>
        
        {!isWriting && (
          <button
            onClick={() => setIsWriting(true)}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            New Entry
          </button>
        )}
      </div>

      {isWriting ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {editingId ? 'Edit Entry' : 'New Journal Entry'}
            </h3>
            <button
              onClick={resetForm}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your entry a title..."
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Content
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your thoughts... AI will analyze the sentiment to provide personalized insights."
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                rows={12}
              />
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                {content.length} characters
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                {editingId ? 'Update Entry' : 'Save Entry'}
              </button>
              <button
                onClick={resetForm}
                className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Entries List */}
          <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search entries..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {filteredEntries.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500 dark:text-gray-400">No journal entries yet</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Start writing to see them here</p>
                </div>
              ) : (
                filteredEntries.map((entry) => (
                  <button
                    key={entry.id}
                    onClick={() => setSelectedEntry(entry)}
                    className={`w-full text-left p-4 rounded-lg transition-all ${
                      selectedEntry?.id === entry.id
                        ? 'bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-2 border-purple-200 dark:border-purple-800'
                        : 'bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-semibold text-gray-900 dark:text-white line-clamp-1">
                        {entry.title}
                      </h4>
                      {entry.sentiment && (
                        <span className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ${
                          entry.sentiment === 'positive' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
                          entry.sentiment === 'negative' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' :
                          'bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                        }`}>
                          {entry.sentiment}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                      {entry.content}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <Calendar className="w-3 h-3" />
                      {format(new Date(entry.timestamp), 'MMM dd, yyyy')}
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Entry Detail */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            {selectedEntry ? (
              <div>
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {selectedEntry.title}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {format(new Date(selectedEntry.timestamp), 'MMMM dd, yyyy • h:mm a')}
                      </div>
                      {selectedEntry.sentiment && (
                        <span className={`px-3 py-1 rounded-full ${
                          selectedEntry.sentiment === 'positive' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
                          selectedEntry.sentiment === 'negative' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' :
                          'bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                        }`}>
                          {selectedEntry.sentiment} sentiment
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(selectedEntry)}
                      className="p-2 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </button>
                    <button
                      onClick={() => handleDelete(selectedEntry.id)}
                      className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
                    </button>
                  </div>
                </div>

                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                    {selectedEntry.content}
                  </p>
                </div>

                {selectedEntry.sentiment && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Sentiment Analysis</h4>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      This entry has a <strong>{selectedEntry.sentiment}</strong> emotional tone. 
                      {selectedEntry.sentiment === 'negative' && ' Consider reviewing our resources or trying a breathing exercise.'}
                      {selectedEntry.sentiment === 'positive' && ' Great to see positive reflections! Keep it up.'}
                      {selectedEntry.sentiment === 'neutral' && ' A balanced perspective can be healthy.'}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full min-h-[400px]">
                <div className="text-center">
                  <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400 text-lg">Select an entry to view</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                    Or create a new journal entry to get started
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Journal;
