import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy Gemini AI Client Helper
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 1. AI Investment Coach Endpoint
app.post("/api/coach", async (req, res) => {
  try {
    const { prompt, context } = req.body;

    if (!prompt || typeof prompt !== "string") {
      res.status(400).json({ error: "Prompt string is required." });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback response if GEMINI_API_KEY is not set
      res.json({
        answer: `As your Uganda Securities Exchange (USE) Investment Coach, here is key guidance:

1. **Market Context**: Uganda's stock market features solid dividend-yielding companies like MTN Uganda (MTNU), Stanbic Bank Uganda (SBU), and Airtel Uganda.
2. **Strategy**: Diversify your UGX portfolio across telecommunications and banking sectors to balance capital growth and steady MoMo dividend payouts.
3. **Withholding Tax**: Dividend payments on USE listed equities are subject to 15% withholding tax for local Ugandan residents (10% for EAC residents).

*(Note: Add your GEMINI_API_KEY in Settings > Secrets to enable dynamic AI reasoning with live market context!)*`,
      });
      return;
    }

    const contextStr = context ? JSON.stringify(context) : "No extra context provided.";

    const systemInstruction = `You are "SenteAI", an expert, friendly AI Investment Coach and Financial Advisor specializing in the Uganda Securities Exchange (USE) and Ugandan local economic context.
Your goal is to educate Ugandan retail investors, explain stock market trends (e.g. MTNU, SBU, AIRTEL, UMEME, DFCU, BATU, etc.), explain Mobile Money stock trading, treasury bills vs equities, withholding taxes, and offer prudent, actionable financial guidance.

Guidelines:
- Keep answers clear, structured with markdown (bolding, bullet points, headers).
- Always reference UGX currency amounts when discussing prices or investments.
- Highlight dividend yields, risk factors, and long-term holding strategies.
- Maintain an encouraging, educational tone tailored for Ugandan investors (from Kampala to Gulu, Mbarara to Jinja).
- Do not make guaranteed financial return promises, but offer realistic historical perspective on USE stocks.

Current User Context / Portfolio Data:
${contextStr}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const answer = response.text || "I was unable to generate a response at this moment. Please try again.";
    res.json({ answer });
  } catch (error: any) {
    console.error("Error in /api/coach:", error);
    res.status(500).json({
      error: "Failed to process request with AI Coach.",
      details: error.message || String(error),
    });
  }
});

// 2. AI News Summarizer Endpoint
app.post("/api/news/summarize", async (req, res) => {
  try {
    const { title, content, symbol } = req.body;

    if (!title || !content) {
      res.status(400).json({ error: "Title and content are required." });
      return;
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Fallback response
      res.json({
        summary: `This article discusses recent developments concerning ${symbol || "the Uganda Securities Exchange"}. Key operational performance and dividend outlooks indicate ongoing market engagement.`,
        keyTakeaways: [
          "Ugandan retail investors should track quarterly earnings announcements.",
          "Mobile Money dividend distributions provide direct liquidity to investors.",
          "Monitor Bank of Uganda Central Bank Rate (CBR) movements for interest rate impact."
        ],
        marketImpact: "NEUTRAL",
        simplifiedExplanation: "The company or economy is making strategic moves that could influence future stock dividend payouts and overall market sentiment in Uganda.",
      });
      return;
    }

    const prompt = `Analyze the following Ugandan financial/market news article titled "${title}":

Article Body:
${content}

${symbol ? `Associated USE Stock: ${symbol}` : ""}

Provide a structured JSON output matching this schema:
{
  "summary": "Concise 2-3 sentence overview in simple English",
  "keyTakeaways": ["Takeaway 1 for USE stock investors", "Takeaway 2", "Takeaway 3"],
  "marketImpact": "POSITIVE | NEUTRAL | NEGATIVE",
  "simplifiedExplanation": "1-2 sentence ELI5 (Explain Like I'm 5) explanation for a beginner Ugandan investor"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.3,
      },
    });

    const rawText = response.text || "{}";
    const result = JSON.parse(rawText);

    res.json({
      summary: result.summary || "Summary unavailable.",
      keyTakeaways: result.keyTakeaways || [],
      marketImpact: result.marketImpact || "NEUTRAL",
      simplifiedExplanation: result.simplifiedExplanation || "",
    });
  } catch (error: any) {
    console.error("Error in /api/news/summarize:", error);
    res.status(500).json({
      error: "Failed to summarize news article.",
      details: error.message || String(error),
    });
  }
});

// Vite Middleware for Development vs Production Static File Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
