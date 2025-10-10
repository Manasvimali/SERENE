const app = require('../backend/app');

// Vercel serverless function entry. Vercel injects (req, res)
module.exports = (req, res) => app(req, res);


