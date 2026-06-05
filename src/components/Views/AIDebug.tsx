import React, { useState } from 'react';
import { AlertCircle, CheckCircle, XCircle, Loader2, RefreshCw } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { getAPIKey, loadAIConfig } from '../../utils/aiConfig';

const AIDebug: React.FC = () => {
  const [testing, setTesting] = useState(false);
  const [results, setResults] = useState<any>(null);

  const testConnection = async () => {
    setTesting(true);
    const testResults: any = {
      timestamp: new Date().toISOString(),
      checks: [],
    };

    // Check 1: API Key exists
    const apiKey = getAPIKey();
    testResults.checks.push({
      name: 'API Key Configured',
      status: !!apiKey && apiKey.length > 0,
      message: apiKey ? `Key found (${apiKey.substring(0, 8)}...)` : 'No API key found',
      fix: 'Go to Settings and paste your API key',
    });

    // Check 2: API Key format
    if (apiKey) {
      const isValidFormat = apiKey.startsWith('AIza') && apiKey.length > 30;
      testResults.checks.push({
        name: 'API Key Format',
        status: isValidFormat,
        message: isValidFormat ? 'Valid format' : 'Invalid format - should start with AIza',
        fix: 'Get a new API key from Google AI Studio',
      });
    }

    // Check 3: Configuration
    const config = loadAIConfig();
    testResults.checks.push({
      name: 'Configuration Loaded',
      status: true,
      message: `Model: ${config.model}, Temp: ${config.temperature}`,
      fix: null,
    });

    // Check 4: Test API call
    if (apiKey && apiKey.startsWith('AIza')) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        
        const result = await model.generateContent('Say "Hello" in one word only.');
        const response = await result.response;
        const text = response.text();

        testResults.checks.push({
          name: 'API Connection Test',
          status: true,
          message: `Success! Response: "${text.substring(0, 50)}..."`,
          fix: null,
        });
      } catch (error: any) {
        let errorMsg = error.message || 'Unknown error';
        let fix = 'Check your API key and try again';

        if (errorMsg.includes('API_KEY_INVALID')) {
          fix = 'Your API key is invalid. Generate a new one at Google AI Studio';
        } else if (errorMsg.includes('404')) {
          errorMsg = 'Model not found - trying different model...';
          fix = 'Try using gemini-pro instead of gemini-1.5-flash';
        } else if (errorMsg.includes('quota')) {
          fix = 'You have exceeded your quota. Check Google Cloud Console';
        } else if (errorMsg.includes('PERMISSION_DENIED')) {
          fix = 'API key does not have permission. Enable Generative Language API';
        }

        testResults.checks.push({
          name: 'API Connection Test',
          status: false,
          message: errorMsg,
          fix: fix,
        });

        // Try alternative model
        try {
          const genAIAlt = new GoogleGenerativeAI(apiKey);
          const modelAlt = genAIAlt.getGenerativeModel({ model: 'gemini-pro' });
          const resultAlt = await modelAlt.generateContent('Say "Hello" in one word only.');
          const responseAlt = await resultAlt.response;
          const textAlt = responseAlt.text();

          testResults.checks.push({
            name: 'Alternative Model Test (gemini-pro)',
            status: true,
            message: `Success with gemini-pro! Response: "${textAlt.substring(0, 50)}..."`,
            fix: 'Use gemini-pro instead of gemini-1.5-flash in Settings',
          });
        } catch (altError: any) {
          testResults.checks.push({
            name: 'Alternative Model Test (gemini-pro)',
            status: false,
            message: altError.message || 'Also failed',
            fix: null,
          });
        }
      }
    }

    setResults(testResults);
    setTesting(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          AI Assistant Diagnostic Tool
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          This tool will help identify why the AI Assistant is not working.
        </p>

        <button
          onClick={testConnection}
          disabled={testing}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 flex items-center gap-2"
        >
          {testing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Running Tests...
            </>
          ) : (
            <>
              <RefreshCw className="w-5 h-5" />
              Run Diagnostic
            </>
          )}
        </button>
      </div>

      {results && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm space-y-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Diagnostic Results
          </h3>

          {results.checks.map((check: any, index: number) => (
            <div
              key={index}
              className={`p-4 rounded-lg border-2 ${
                check.status
                  ? 'bg-green-50 dark:bg-green-900/20 border-green-500'
                  : 'bg-red-50 dark:bg-red-900/20 border-red-500'
              }`}
            >
              <div className="flex items-start gap-3">
                {check.status ? (
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
                )}
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-1">
                    {check.name}
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 mb-2">
                    {check.message}
                  </p>
                  {check.fix && (
                    <div className="mt-2 p-2 bg-white dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-700 dark:text-gray-300">
                          <strong>Fix:</strong> {check.fix}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-2">
              Quick Fixes
            </h4>
            <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-300">
              <li>1. Get API key: <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="underline">Google AI Studio</a></li>
              <li>2. Go to Settings in AI Assistant</li>
              <li>3. Paste your full API key (starts with AIza)</li>
              <li>4. Select model: gemini-1.5-flash or gemini-pro</li>
              <li>5. Click Save Settings</li>
              <li>6. Refresh this page</li>
              <li>7. Run this diagnostic again</li>
            </ul>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
        <h3 className="font-bold text-gray-900 dark:text-white mb-3">
          Common Issues & Solutions
        </h3>
        <div className="space-y-3 text-sm">
          <div>
            <strong className="text-purple-700 dark:text-purple-300">Issue:</strong> "API_KEY_INVALID"<br />
            <strong className="text-purple-700 dark:text-purple-300">Fix:</strong> Generate a new API key at Google AI Studio
          </div>
          <div>
            <strong className="text-purple-700 dark:text-purple-300">Issue:</strong> "Model not found"<br />
            <strong className="text-purple-700 dark:text-purple-300">Fix:</strong> Use "gemini-1.5-flash" or "gemini-pro" model
          </div>
          <div>
            <strong className="text-purple-700 dark:text-purple-300">Issue:</strong> "PERMISSION_DENIED"<br />
            <strong className="text-purple-700 dark:text-purple-300">Fix:</strong> Enable "Generative Language API" in Google Cloud Console
          </div>
          <div>
            <strong className="text-purple-700 dark:text-purple-300">Issue:</strong> "Quota exceeded"<br />
            <strong className="text-purple-700 dark:text-purple-300">Fix:</strong> Wait for quota reset or upgrade billing
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIDebug;
