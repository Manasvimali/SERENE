import { z } from 'zod';

// Chat API Request Schema
export const ChatRequestSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty').max(1000, 'Message too long'),
  userId: z.string().optional(),
});

// Chat API Response Schema
export const ChatResponseSchema = z.object({
  response: z.string(),
});

// Chat Message Schema (for UI state)
export const ChatMessageSchema = z.object({
  id: z.string(),
  content: z.string(),
  isUser: z.boolean(),
  timestamp: z.date(),
});

// Chat History Schema (for future use)
export const ChatHistorySchema = z.object({
  messages: z.array(ChatMessageSchema),
  userId: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Type exports
export type ChatRequest = z.infer<typeof ChatRequestSchema>;
export type ChatResponse = z.infer<typeof ChatResponseSchema>;
export type ChatMessage = z.infer<typeof ChatMessageSchema>;
export type ChatHistory = z.infer<typeof ChatHistorySchema>;
