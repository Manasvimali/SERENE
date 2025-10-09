# 🔑 API Key Setup Guide

This guide shows you exactly where and how to insert your AI service API key.

## 📁 **Step 1: Create Environment File**

### **Option A: Manual Creation**
1. **Navigate to the `backend` folder** in your project
2. **Create a new file** called `.env` (no extension)
3. **Add your API key** using the format below

### **Option B: Copy Template**
1. **Copy** `backend/env-template.txt` to `backend/.env`
2. **Edit** the `.env` file with your actual API key

## 🔧 **Step 2: Configure Your API Key**

### **For OpenAI (GPT-3.5/GPT-4):**
```env
# OpenAI Configuration
OPENAI_API_KEY=sk-your-openai-api-key-here
AI_SERVICE=openai
PORT=5000
NODE_ENV=development
```

### **For Anthropic (Claude):**
```env
# Anthropic Configuration
ANTHROPIC_API_KEY=sk-ant-your-anthropic-api-key-here
AI_SERVICE=anthropic
PORT=5000
NODE_ENV=development
```

### **For Google AI (Gemini):**
```env
# Google AI Configuration
GOOGLE_API_KEY=your-google-api-key-here
AI_SERVICE=google
PORT=5000
NODE_ENV=development
```

## 📍 **Exact File Location**

Your `.env` file should be located at:
```
f:\prototype11\serene-bunny-support-main\serene-bunny-support-main\
└── backend/
    ├── .env                    ← YOUR API KEY GOES HERE
    ├── package.json
    ├── server.js
    └── env-template.txt
```

## 🚀 **Step 3: Install New Dependencies**

After adding your API key, install the new dependencies:

```bash
cd backend
npm install
```

## ✅ **Step 4: Verify Configuration**

### **Check Health Endpoint:**
Visit: `http://localhost:5000/api/health`

You should see:
```json
{
  "status": "OK",
  "message": "AI Chat Backend is running",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "aiService": {
    "service": "openai",
    "configured": true,
    "keyPresent": true
  }
}
```

### **Test Chat API:**
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, AI!"}'
```

## 🔒 **Security Notes**

- **Never commit** your `.env` file to version control
- **Keep your API key** private and secure
- **Use environment variables** in production
- **Monitor your API usage** to avoid unexpected charges

## 🧪 **Testing Your Setup**

1. **Start backend:** `cd backend && npm start`
2. **Check health:** Visit `http://localhost:5000/api/health`
3. **Start frontend:** `npm run dev`
4. **Test chat:** Visit `http://localhost:8080/chat`
5. **Send message:** Type "Hello!" and see real AI response

## 🚨 **Troubleshooting**

### **"API key not configured" Error:**
- Check that `.env` file exists in `backend/` folder
- Verify API key format (no extra spaces or quotes)
- Restart the backend server after adding the key

### **"Invalid API key" Error:**
- Verify your API key is correct
- Check if the key has expired
- Ensure you have credits/quota remaining

### **"Service not available" Error:**
- Check your internet connection
- Verify the AI service is operational
- Check API service status pages

## 📞 **Getting API Keys**

### **OpenAI:**
1. Visit: https://platform.openai.com/api-keys
2. Create new API key
3. Copy the key (starts with `sk-`)

### **Anthropic:**
1. Visit: https://console.anthropic.com/
2. Go to API Keys section
3. Create new key (starts with `sk-ant-`)

### **Google AI:**
1. Visit: https://makersuite.google.com/app/apikey
2. Create new API key
3. Copy the key

## 🎯 **Quick Start Commands**

```bash
# 1. Navigate to backend
cd backend

# 2. Create .env file (Windows)
echo OPENAI_API_KEY=your-key-here > .env
echo AI_SERVICE=openai >> .env

# 3. Install dependencies
npm install

# 4. Start server
npm start

# 5. Test in another terminal
curl http://localhost:5000/api/health
```

Your AI chat is now ready with real AI responses! 🎉
