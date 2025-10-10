import { ChatRequestSchema, ChatResponseSchema, type ChatRequest, type ChatResponse } from './api-schemas';

// API Configuration
// Prefer env override; otherwise use localhost in dev and relative in prod
const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL)
    ? import.meta.env.VITE_API_URL
    : (typeof window !== 'undefined' && window.location.hostname === 'localhost'
        ? 'http://localhost:5000'
        : '');

// Generic API error class
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public statusText: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Generic fetch wrapper with error handling
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new ApiError(
        `API request failed: ${response.statusText}`,
        response.status,
        response.statusText
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    
    // Handle network errors
    throw new ApiError(
      'Network error: Unable to connect to the server',
      0,
      'Network Error'
    );
  }
}

// Chat API functions
export const chatApi = {
  // Send a message to the AI chat
  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    // Validate input
    const validatedRequest = ChatRequestSchema.parse(request);
    
    const response = await apiRequest<ChatResponse>('/api/chat', {
      method: 'POST',
      body: JSON.stringify(validatedRequest),
    });

    // Validate response
    return ChatResponseSchema.parse(response);
  },

  // Future: Get chat history for a user
  async getChatHistory(userId: string): Promise<any> {
    const response = await apiRequest<any>(`/api/chat/history/${userId}`, {
      method: 'GET',
    });
    
    return response;
  },
};

// Export types for use in components
export type { ChatRequest, ChatResponse } from './api-schemas';
