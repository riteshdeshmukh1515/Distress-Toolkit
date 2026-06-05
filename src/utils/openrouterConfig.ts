// OpenRouter API Configuration
// API key is loaded from .env file

export const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || '';
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'Distress Toolkit';
export const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:5173';

// Check if API key is configured
export const isOpenRouterConfigured = (): boolean => {
  return !!OPENROUTER_API_KEY && OPENROUTER_API_KEY.trim().length > 0;
};

// OpenRouter API endpoint
export const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

// Available models on OpenRouter
export const AVAILABLE_MODELS = [
  {
    id: 'meta-llama/llama-3.1-8b-instruct:free',
    name: 'Llama 3.1 8B (FREE)',
    description: '🆓 Completely free, good quality',
    provider: 'Meta',
  },
  {
    id: 'google/gemini-flash-1.5',
    name: 'Gemini Flash 1.5',
    description: '⚡ Very fast and cheap',
    provider: 'Google',
  },
  {
    id: 'openai/gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    description: '💰 Affordable, reliable',
    provider: 'OpenAI',
  },
  {
    id: 'meta-llama/llama-3-8b-instruct:free',
    name: 'Llama 3 8B (FREE)',
    description: '🆓 Free, open source',
    provider: 'Meta',
  },
  {
    id: 'microsoft/phi-3-mini-128k-instruct:free',
    name: 'Phi-3 Mini (FREE)',
    description: '🆓 Free, Microsoft model',
    provider: 'Microsoft',
  },
  {
    id: 'google/gemini-pro',
    name: 'Gemini Pro',
    description: '💎 Good balance',
    provider: 'Google',
  },
];

// Default model - FREE!
export const DEFAULT_MODEL = 'meta-llama/llama-3.1-8b-instruct:free';
