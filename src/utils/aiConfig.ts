// AI Configuration for Google Gemini API
// Users can paste their API key here or in the settings

export interface AIConfig {
  apiKey: string;
  model: string;
  temperature: number;
}

// Default configuration
const DEFAULT_CONFIG: AIConfig = {
  apiKey: '',
  model: 'gemini-1.5-flash', // Most reliable model
  temperature: 0.7,
};

// Load configuration from localStorage
export const loadAIConfig = (): AIConfig => {
  const saved = localStorage.getItem('aiConfig');
  if (saved) {
    try {
      return { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
    } catch (error) {
      console.error('Error loading AI config:', error);
    }
  }
  return DEFAULT_CONFIG;
};

// Save configuration to localStorage
export const saveAIConfig = (config: AIConfig): void => {
  localStorage.setItem('aiConfig', JSON.stringify(config));
};

// Check if AI is configured
export const isAIConfigured = (): boolean => {
  const config = loadAIConfig();
  return !!config.apiKey && config.apiKey.trim().length > 0;
};

// Get API key
export const getAPIKey = (): string => {
  const config = loadAIConfig();
  return config.apiKey;
};

// Set API key
export const setAPIKey = (apiKey: string): void => {
  const config = loadAIConfig();
  saveAIConfig({ ...config, apiKey });
};

// Clear API key
export const clearAPIKey = (): void => {
  const config = loadAIConfig();
  saveAIConfig({ ...config, apiKey: '' });
};
