const express = require('express');
const app = express();
const mount = require('./app');
const PORT = process.env.PORT || 5000;

// Mount the reusable app directly (it already has /api prefix)
app.use('/', mount);

// 404 handler for anything else in local dev
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
  console.log(`📡 Chat API: http://localhost:${PORT}/api/chat`);
  console.log(`🏥 Health:   http://localhost:${PORT}/api/health`);
});

module.exports = app;
