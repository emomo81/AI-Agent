require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Setup
const db = new Database('database.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    platform TEXT
  );
`);
db.exec(`
  CREATE TABLE IF NOT EXISTS content (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    input_url TEXT,
    analysis_result TEXT,
    remix_script TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`);

// Gemini Setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Viral Content Remix Agent Backend is running' });
});

app.post('/api/analyze', async (req, res) => {
  try {
    const { url, description } = req.body;
    // Mock analysis for now if no direct video download capability
    // In a real generic agent, we'd use yt-dlp to get subtitles/metadata
    
    // Using Gemini to simulate analysis based on user description + URL context
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `
      You are a Viral Content Analyst. Analyze the potential of this content: ${url}.
      User description: ${description || "No description provided."}.
      
      1. What makes this viral?
      2. Provide a 'Reaction' strategy.
      3. Provide a 'Remix' strategy.
      Return JSON format.
    `;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Save to DB
    const stmt = db.prepare('INSERT INTO content (input_url, analysis_result) VALUES (?, ?)');
    const info = stmt.run(url, text);
    
    res.json({ success: true, id: info.lastInsertRowid, analysis: text });
  } catch (error) {
    console.error('Error in /api/analyze:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
