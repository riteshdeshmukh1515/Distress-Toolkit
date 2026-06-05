import React, { useState } from 'react';
import { BookOpen, Video, Smartphone, Book, Globe, Star, ExternalLink } from 'lucide-react';
import { resources } from '../../data/mockData';

const Resources: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>('all');

  const types = [
    { id: 'all', label: 'All Resources', icon: BookOpen },
    { id: 'article', label: 'Articles', icon: BookOpen },
    { id: 'video', label: 'Videos', icon: Video },
    { id: 'app', label: 'Apps', icon: Smartphone },
    { id: 'book', label: 'Books', icon: Book },
    { id: 'website', label: 'Websites', icon: Globe },
  ];

  const filteredResources = selectedType === 'all'
    ? resources
    : resources.filter(r => r.type === selectedType);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return BookOpen;
      case 'video': return Video;
      case 'app': return Smartphone;
      case 'book': return Book;
      case 'website': return Globe;
      default: return BookOpen;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'article': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400';
      case 'video': return 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400';
      case 'app': return 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400';
      case 'book': return 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400';
      case 'website': return 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400';
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Mental Wellness Resources</h2>
        <p className="text-gray-600 dark:text-gray-400">Curated resources to support your mental health journey</p>
      </div>

      {/* Type Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {types.map((type) => {
          const Icon = type.icon;
          return (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedType === type.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <Icon className="w-4 h-4" />
              {type.label}
            </button>
          );
        })}
      </div>

      {/* Featured Resources */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Star className="w-5 h-5 text-yellow-500" />
          Featured Resources
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resources.filter(r => r.featured).map((resource) => {
            const Icon = getTypeIcon(resource.type);
            return (
              <div
                key={resource.id}
                className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-800"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                    <Icon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                        {resource.title}
                      </h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(resource.type)}`}>
                        {resource.type}
                      </span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {resource.description}
                    </p>
                    {resource.url && (
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium"
                      >
                        Learn More
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* All Resources */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {selectedType === 'all' ? 'All Resources' : `${types.find(t => t.id === selectedType)?.label}`}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.map((resource) => {
            const Icon = getTypeIcon(resource.type);
            return (
              <div
                key={resource.id}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${getTypeColor(resource.type)}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                      {resource.title}
                    </h4>
                    <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                      {resource.category}
                    </span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {resource.description}
                </p>

                {resource.url ? (
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium"
                  >
                    Visit Resource
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <button className="text-sm text-gray-500 dark:text-gray-400">
                    Coming Soon
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Help Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          How to Use These Resources
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex gap-3">
            <span className="text-2xl">📚</span>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Articles & Books</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Read evidence-based information about mental health topics
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <span className="text-2xl">🎥</span>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Videos</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Watch guided exercises and educational content
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <span className="text-2xl">📱</span>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Apps</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Download tools to support your daily mental wellness
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <span className="text-2xl">🌐</span>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Websites</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Explore comprehensive mental health information and support
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
