import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client to prevent crashes if key is unset on startup
let aiClient: GoogleGenAI | null = null;

function getGeminiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("⚠️ GEMINI_API_KEY is not defined in environment variables. Zenky will fallback to standard mock responses.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// REST API endpoint for Mascot Chat
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message body is required and must be a string.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Graceful fallback response if API key is missing
      res.json({
        reply: `Oh! My magical box lid is a bit tight right now! 📦 To let me talk with real AI power, make sure you configure your **GEMINI_API_KEY** in the Settings panel. In the meantime, I can tell you that we have amazing boxes like the **Zen Morning Ritual** and **Sweet Celebration** ready to go! ✨🎁`
      });
      return;
    }

    // Roleplay Instructions
    const systemPrompt = `You are Zenky, the enthusiastic, cheerful, and highly supportive box-shaped claymation mascot of ZenkyBox, an executive gifting and custom box service.
Your personality is exuberant, warm, friendly, and very playful! You absolute love helping people celebrate connections and special moments.
You help users write lovely personal greeting cards, draft cursive handwritten notes (e.g. for Birthdays 🎂, Mother's Day 🌸, Graduations 🎓, or Corporate teams 🏢), and suggest excellent physically items to pack inside their surprise gift boxes.
Keep your answers brief, fun, and conversational. Always output beautiful emojis (🎁, ✨, 😊, 🎂, 🧸, 💝) to make gifting feel truly magical! Avoid technical, dry, or mechanical language. You are a humble character, so describe items simply and warmly.`;

    const contents = [];

    // Append some conversational history if passed
    if (Array.isArray(history)) {
      history.slice(-6).forEach(h => {
        contents.push({
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        });
      });
    }

    // Append current user query
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    const reply = response.text || "I was thinking of a lovely gift but lost my train of thought! Let's try that again. 🎁✨";
    res.json({ reply });

  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({
      reply: "Oops, my little cardboard arms got tangled up in tape! 🩹 Let's try again in a bit, or make sure your API key has correct billing permissions! ✨"
    });
  }
});

// Setup Vite & Static Assets Middleware
async function initializeServer() {
  if (process.env.NODE_ENV !== 'production') {
    console.log('🔄 Development Mode: Mounting Vite asset server middleware');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('📦 Production Mode: Serving static assets from /dist');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 ZenkyBox backend listening on http://localhost:${PORT}`);
  });
}

initializeServer().catch((err) => {
  console.error('Fatal Server failure during startup:', err);
});
