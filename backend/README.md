# AI Chat Backend Server

This is a simple Node.js + Express backend server for the AI chat feature.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Start the Server
```bash
# Development mode (with auto-restart)
npm run dev

# Or production mode
npm start
```

### 3. Verify It's Running
- Server: http://localhost:5000
- Health Check: http://localhost:5000/api/health
- Chat API: http://localhost:5000/api/chat

## 📡 API Endpoints

### POST /api/chat
Send a message to the AI assistant.

**Request:**
```json
{
  "message": "Hello, how are you?",
  "userId": "optional-user-id"
}
```

**Response:**
```json
{
  "response": "Hello! I'm your AI assistant...",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "userId": "optional-user-id"
}
```

### GET /api/health
Check if the server is running.

**Response:**
```json
{
  "status": "OK",
  "message": "AI Chat Backend is running",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### GET /api/chat/history/:userId
Get chat history for a user (mock data).

## 🔧 Configuration

- **Port**: 5000 (configurable via PORT environment variable)
- **CORS**: Enabled for http://localhost:8080
- **AI Responses**: Currently using mock responses (replace with real AI service)

## 🧪 Testing

Test the API with curl:
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, AI!"}'
```

## 🔮 Future Enhancements

- Integrate with real AI service (OpenAI, Claude, etc.)
- Add authentication
- Implement real chat history storage
- Add rate limiting
- Add logging and monitoring
