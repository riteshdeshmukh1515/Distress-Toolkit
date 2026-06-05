import { systemPrompt } from '../data/aiPrompts';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

// Store API key securely (in-session only, never persisted)
let apiKey: string = '';

export const setGeminiApiKey = (key: string): boolean => {
  if (!key || key.trim() === '') {
    throw new Error('API key cannot be empty');
  }
  apiKey = key.trim();
  return true;
};

export const getGeminiApiKey = (): string => {
  return apiKey;
};

export const hasGeminiApiKey = (): boolean => {
  return apiKey.length > 0;
};

export const clearGeminiApiKey = (): void => {
  apiKey = '';
};

// Send message to Gemini API
export const sendMessageToGemini = async (
  userMessage: string,
  conversationHistory: Message[] = []
): Promise<string> => {
  if (!apiKey) {
    throw new Error('API key not set. Please configure your Gemini API key in settings.');
  }

  if (!userMessage.trim()) {
    throw new Error('Message cannot be empty');
  }

  try {
    // Build conversation context
    const messages = conversationHistory
      .map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      }))
      .concat([
        {
          role: 'user',
          parts: [{ text: userMessage }],
        },
      ]);

    // Call Gemini API
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=' + apiKey, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        system: {
          instructions: systemPrompt,
        },
        contents: messages,
        generationConfig: {
          temperature: 0.7,
          topP: 0.95,
          topK: 40,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
          {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Gemini API error:', errorData);
      
      if (response.status === 401) {
        throw new Error('Invalid API key. Please check your Gemini API key in settings.');
      } else if (response.status === 403) {
        throw new Error('API key does not have permission. Check your API key and quotas.');
      } else if (response.status === 429) {
        throw new Error('Rate limit exceeded. Please wait a moment and try again.');
      } else {
        throw new Error(`API Error: ${errorData.error?.message || response.statusText}`);
      }
    }

    const data = await response.json();

    // Extract response text
    if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
      return data.candidates[0].content.parts[0].text;
    } else {
      throw new Error('No response generated from API');
    }
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Failed to communicate with Gemini API');
  }
};

// Chat session management
export const createChatSession = (): ChatSession => {
  return {
    id: Date.now().toString(),
    title: 'New Chat',
    messages: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };
};

export const saveChatSession = (session: ChatSession): void => {
  const sessions = getChatSessions();
  const existingIndex = sessions.findIndex(s => s.id === session.id);
  
  if (existingIndex >= 0) {
    sessions[existingIndex] = session;
  } else {
    sessions.push(session);
  }
  
  localStorage.setItem('aiChatSessions', JSON.stringify(sessions));
};

export const getChatSessions = (): ChatSession[] => {
  const data = localStorage.getItem('aiChatSessions');
  if (!data) return [];
  
  try {
    const sessions = JSON.parse(data);
    // Convert date strings back to Date objects
    return sessions.map((session: any) => ({
      ...session,
      createdAt: new Date(session.createdAt),
      updatedAt: new Date(session.updatedAt),
      messages: session.messages.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      })),
    }));
  } catch (error) {
    console.error('Error parsing chat sessions:', error);
    return [];
  }
};

export const getChatSession = (id: string): ChatSession | null => {
  const sessions = getChatSessions();
  return sessions.find(s => s.id === id) || null;
};

export const deleteChatSession = (id: string): void => {
  const sessions = getChatSessions();
  const filtered = sessions.filter(s => s.id !== id);
  localStorage.setItem('aiChatSessions', JSON.stringify(filtered));
};

export const generateSessionTitle = (firstMessage: string): string => {
  // Use first 30 characters of first message as title
  const title = firstMessage.substring(0, 30).trim();
  return title.length > 0 ? title + (firstMessage.length > 30 ? '...' : '') : 'New Chat';
};
