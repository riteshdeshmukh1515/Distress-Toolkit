import React from 'react';
import { Phone, MessageSquare, AlertCircle, Clock, MapPin } from 'lucide-react';
import { emergencyContacts } from '../../data/mockData';

const Emergency: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-bold text-red-900 dark:text-red-200 mb-2">
              If you're in crisis or immediate danger
            </h3>
            <p className="text-red-800 dark:text-red-300 mb-4">
              Please call emergency services (911) or visit your nearest emergency room. These resources are here to help you, and reaching out is a sign of strength.
            </p>
            <a
              href="tel:911"
              className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all"
            >
              <Phone className="w-5 h-5" />
              Call 911 Now
            </a>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Emergency Contacts & Support</h2>
        <p className="text-gray-600 dark:text-gray-400">24/7 helplines and support resources</p>
      </div>

      {/* Contacts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {emergencyContacts.map((contact) => (
          <div
            key={contact.id}
            className={`bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border-2 ${
              contact.type === 'emergency'
                ? 'border-red-200 dark:border-red-800'
                : contact.type === 'hotline'
                ? 'border-purple-200 dark:border-purple-800'
                : 'border-blue-200 dark:border-blue-800'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${
                contact.type === 'emergency'
                  ? 'bg-red-100 dark:bg-red-900/30'
                  : contact.type === 'hotline'
                  ? 'bg-purple-100 dark:bg-purple-900/30'
                  : 'bg-blue-100 dark:bg-blue-900/30'
              }`}>
                {contact.phone.includes('Text') ? (
                  <MessageSquare className={`w-6 h-6 ${
                    contact.type === 'emergency'
                      ? 'text-red-600 dark:text-red-400'
                      : contact.type === 'hotline'
                      ? 'text-purple-600 dark:text-purple-400'
                      : 'text-blue-600 dark:text-blue-400'
                  }`} />
                ) : (
                  <Phone className={`w-6 h-6 ${
                    contact.type === 'emergency'
                      ? 'text-red-600 dark:text-red-400'
                      : contact.type === 'hotline'
                      ? 'text-purple-600 dark:text-purple-400'
                      : 'text-blue-600 dark:text-blue-400'
                  }`} />
                )}
              </div>

              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {contact.name}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {contact.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{contact.available}</span>
                  </div>
                  {contact.country && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <MapPin className="w-4 h-4" />
                      <span>{contact.country}</span>
                    </div>
                  )}
                </div>

                <a
                  href={`tel:${contact.phone.replace(/[^0-9]/g, '')}`}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                    contact.type === 'emergency'
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : contact.type === 'hotline'
                      ? 'bg-purple-600 text-white hover:bg-purple-700'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  <Phone className="w-4 h-4" />
                  {contact.phone}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Resources */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Important Information
        </h3>
        <div className="space-y-3 text-gray-700 dark:text-gray-300">
          <p className="flex gap-2">
            <span className="text-purple-500">•</span>
            <span>All helplines listed are free and confidential</span>
          </p>
          <p className="flex gap-2">
            <span className="text-purple-500">•</span>
            <span>You don't have to be in crisis to reach out for support</span>
          </p>
          <p className="flex gap-2">
            <span className="text-purple-500">•</span>
            <span>Trained counselors are available to listen and provide support</span>
          </p>
          <p className="flex gap-2">
            <span className="text-purple-500">•</span>
            <span>Your call or message is private and won't be shared without your permission</span>
          </p>
        </div>
      </div>

      {/* Self-Care Tips */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          While Waiting for Support
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Practice deep breathing exercises',
            'Move to a safe, quiet space',
            'Reach out to a trusted friend or family member',
            'Use grounding techniques (5-4-3-2-1 method)',
            'Write down your thoughts and feelings',
            'Avoid making major decisions when distressed',
          ].map((tip, index) => (
            <div key={index} className="flex gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <span className="text-purple-500 flex-shrink-0">✓</span>
              <span className="text-gray-700 dark:text-gray-300">{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Emergency;
