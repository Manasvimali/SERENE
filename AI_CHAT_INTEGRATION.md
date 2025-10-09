# AI Chat Integration Guide

This document outlines the complete integration of an AI chat feature into your React frontend application.

## 📁 Files Created/Modified

### New Files Created:

1. **`src/lib/api-schemas.ts`** - Zod schemas for API validation
2. **`src/lib/api.ts`** - API client functions
3. **`src/hooks/useChat.ts`** - React Query hooks for chat functionality
4. **`src/components/AIChat.tsx`** - Main chat UI component
5. **`src/pages/Chat.tsx`** - Chat page wrapper

### Modified Files:

1. **`src/App.tsx`** - Added `/chat` route

## 🚀 How to Use

### 1. Start Your Backend Server
Make sure your Node.js + Express server is running on `http://localhost:5000` with the `/api/chat` endpoint available.

### 2. Access the Chat Feature
Navigate to `http://localhost:8080/chat` in your browser to access the AI chat interface.

### 3. Chat Interface Features
- **Real-time messaging**: Type and send messages instantly
- **Loading states**: Shows "AI is thinking..." while processing
- **Error handling**: Displays user-friendly error messages via Sonner toasts
- **Message history**: Maintains conversation within the session
- **Responsive design**: Works on desktop and mobile
- **Keyboard shortcuts**: Press Enter to send, Shift+Enter for new line

## 🏗️ Architecture Overview

### API Layer (`src/lib/`)
- **`api-schemas.ts`**: Zod schemas for type-safe API communication
- **`api.ts`**: HTTP client with error handling and validation

### Data Layer (`src/hooks/`)
- **`useChat.ts`**: React Query hooks for state management and API calls

### UI Layer (`src/components/` & `src/pages/`)
- **`AIChat.tsx`**: Complete chat interface with shadcn/ui components
- **`Chat.tsx`**: Page wrapper for routing integration

## 🔧 Key Features Implemented

### ✅ Type Safety
- Full TypeScript support with Zod validation
- Type-safe API requests and responses
- Proper error type definitions

### ✅ Error Handling
- Network error detection
- HTTP status code handling (400, 401, 429, 500)
- User-friendly error messages via Sonner toasts
- Graceful fallback for failed requests

### ✅ Loading States
- Visual loading indicators
- Disabled input during API calls
- "AI is thinking..." message display

### ✅ User Experience
- Auto-scroll to latest messages
- Message timestamps
- Clear chat functionality
- Responsive design with Tailwind CSS
- shadcn/ui component consistency

### ✅ Future-Ready
- Prepared for chat history API (`/api/chat/history/:userId`)
- Extensible message types
- User authentication integration

## 🎨 UI Components Used

- **Card**: Main chat container
- **ScrollArea**: Message history with auto-scroll
- **Input**: Message input field
- **Button**: Send button with loading state
- **Badge**: AI status indicator
- **Separator**: Visual divider
- **Icons**: Lucide React icons (Send, Bot, User, etc.)

## 🔄 Data Flow

1. **User types message** → Input validation
2. **User clicks send** → `useChat.sendMessage()` called
3. **API request** → `chatApi.sendMessage()` with Zod validation
4. **Response received** → Message added to UI state
5. **Error handling** → Toast notification if failed

## 🛠️ Customization Options

### Styling
- Modify colors in `AIChat.tsx` (currently uses `#2B7542` green theme)
- Adjust Tailwind classes for different layouts
- Customize message bubble styles

### Functionality
- Add message persistence (localStorage/database)
- Implement typing indicators
- Add file upload support
- Customize AI response formatting

### API Integration
- Change API base URL in `src/lib/api.ts`
- Add authentication headers
- Implement rate limiting
- Add request/response logging

## 🧪 Testing the Integration

1. **Start your backend server** on port 5000
2. **Start your frontend** (`npm run dev`)
3. **Navigate to** `http://localhost:8080/chat`
4. **Send a test message** and verify the AI response
5. **Test error scenarios** by stopping the backend server

## 🔮 Future Enhancements

### Chat History
```typescript
// Already prepared in useChat.ts
const { getChatHistory } = useChatHistory(userId);
```

### Message Persistence
```typescript
// Add to AIChat.tsx
useEffect(() => {
  const savedMessages = localStorage.getItem('chat-messages');
  if (savedMessages) {
    setMessages(JSON.parse(savedMessages));
  }
}, []);
```

### Real-time Updates
- WebSocket integration for live chat
- Typing indicators
- Message status (sent, delivered, read)

## 📝 Notes

- The chat component is standalone and doesn't interfere with existing functionality
- All error handling is centralized in the `useChat` hook
- The UI follows your existing design system with shadcn/ui and Tailwind CSS
- TypeScript ensures type safety throughout the integration
- The implementation is ready for production with proper error handling

## 🚨 Troubleshooting

### Common Issues:

1. **CORS Errors**: Ensure your backend allows requests from `http://localhost:8080`
2. **API Not Found**: Verify backend is running on port 5000
3. **TypeScript Errors**: Run `npm run lint` to check for issues
4. **Styling Issues**: Ensure Tailwind CSS is properly configured

### Debug Steps:
1. Check browser console for errors
2. Verify network requests in DevTools
3. Test API endpoint directly with Postman
4. Check React Query DevTools for state issues
