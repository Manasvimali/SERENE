const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();

// CORS configuration: allow local dev and Netlify frontend
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:8080',
  'https://millenniumgems.netlify.app', // Your Netlify site
  process.env.FRONTEND_URL, // Additional env override
].filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    console.log('CORS request from origin:', origin);
    console.log('Allowed origins:', allowedOrigins);
    
    if (!origin) {
      console.log('No origin header, allowing request');
      return callback(null, true);
    }
    
    if (allowedOrigins.includes(origin)) {
      console.log('Origin allowed:', origin);
      return callback(null, true);
    }
    
    console.log('Origin not in allowed list, but allowing anyway');
    return callback(null, true);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Handle preflight OPTIONS requests
app.options('*', (req, res) => {
  console.log('Handling OPTIONS preflight request');
  res.status(200).end();
});

app.use(express.json());

// Gemini API Configuration
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

async function callGeminiAI(message) {
  if (!GEMINI_API_KEY) {
    throw new Error('Gemini API key not configured');
  }

  const response = await axios.post(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`, {
    contents: [{
      parts: [{
        text: `You are a friendly AI assistant for Serene Bunny Support, a mental health and wellness platform. You ONLY answer medical or mental health related questions. Keep your responses short (2-3 sentences max), friendly, and supportive. If someone asks non-medical/mental health questions, politely redirect them back to health topics.\n\nUser message: ${message}`
      }]
    }],
    generationConfig: {
      maxOutputTokens: 200,
      temperature: 0.7,
      topP: 0.8,
      topK: 40
    }
  });

  return response.data.candidates[0].content.parts[0].text;
}

async function getAIResponse(message) {
  try {
    return await callGeminiAI(message);
  } catch (error) {
    console.error('Gemini API Error:', error.message);
    return "I'm having trouble connecting right now. Please try again in a moment, or reach out to a healthcare professional for immediate support.";
  }
}

// Define routes WITH the /api prefix for Render deployment
app.post('/api/chat', async (req, res) => {
  try {
    const { message, userId } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        error: 'Message is required and must be a string'
      });
    }
    if (message.length > 1000) {
      return res.status(400).json({
        error: 'Message too long (max 1000 characters)'
      });
    }

    const aiResponse = await getAIResponse(message);
    res.json({ response: aiResponse });
  } catch (error) {
    console.error('Chat API Error:', error);
    res.status(500).json({
      error: 'Internal server error',
      details: error.message
    });
  }
});

app.get('/api/health', (req, res) => {
  const geminiStatus = {
    service: 'gemini',
    configured: !!GEMINI_API_KEY,
    keyPresent: !!GEMINI_API_KEY
  };

  res.json({
    status: 'OK',
    message: 'Serene Bunny Support AI Chat Backend is running',
    timestamp: new Date().toISOString(),
    aiService: geminiStatus
  });
});

app.get('/api/chat/history/:userId', (req, res) => {
  const { userId } = req.params;
  res.json({ userId, messages: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err);
  res.status(500).json({ error: 'Something went wrong!' });
});

module.exports = app;


