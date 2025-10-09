import { useMutation, useQueryClient } from '@tanstack/react-query';
import { chatApi, ApiError } from '@/lib/api';
import { type ChatRequest, type ChatResponse } from '@/lib/api-schemas';
import { toast } from 'sonner';

// Query keys for React Query
export const chatKeys = {
  all: ['chat'] as const,
  history: (userId: string) => [...chatKeys.all, 'history', userId] as const,
};

// Hook for sending chat messages
export function useChat() {
  const queryClient = useQueryClient();

  const sendMessageMutation = useMutation({
    mutationFn: async (request: ChatRequest): Promise<ChatResponse> => {
      return await chatApi.sendMessage(request);
    },
    onSuccess: (data) => {
      // Success toast
      toast.success('Message sent successfully!');
    },
    onError: (error: Error) => {
      // Error handling with detailed messages
      if (error instanceof ApiError) {
        switch (error.status) {
          case 400:
            toast.error('Invalid message format. Please check your input.');
            break;
          case 401:
            toast.error('Authentication required. Please log in.');
            break;
          case 429:
            toast.error('Too many requests. Please wait a moment before sending another message.');
            break;
          case 500:
            toast.error('Server error. Please try again later.');
            break;
          default:
            toast.error(`Error: ${error.message}`);
        }
      } else {
        toast.error('Network error. Please check your connection.');
      }
    },
  });

  // Function to send a message
  const sendMessage = async (message: string, userId?: string) => {
    try {
      const response = await sendMessageMutation.mutateAsync({
        message,
        userId,
      });
      return response;
    } catch (error) {
      // Error is already handled in onError
      throw error;
    }
  };

  return {
    sendMessage,
    isLoading: sendMessageMutation.isPending,
    error: sendMessageMutation.error,
    isSuccess: sendMessageMutation.isSuccess,
    reset: sendMessageMutation.reset,
  };
}

// Hook for chat history (future use)
export function useChatHistory(userId: string) {
  return useMutation({
    mutationFn: async () => {
      return await chatApi.getChatHistory(userId);
    },
    onError: (error: Error) => {
      if (error instanceof ApiError) {
        toast.error(`Failed to load chat history: ${error.message}`);
      } else {
        toast.error('Failed to load chat history');
      }
    },
  });
}
