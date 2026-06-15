import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Log incoming API requests to the console
app.use((req, res, next) => {
  console.log(`[Express API Server] ${req.method} request received at space: ${req.url}`);
  next();
});

// Initialize the Gemini API client safely.
// Avoid crash on startup if key is missing; verify lazily or fall back.
const geminiApiKey = process.env.GEMINI_API_KEY || "";
let ai: GoogleGenAI | null = null;

if (geminiApiKey) {
  ai = new GoogleGenAI({
    apiKey: geminiApiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// REST API for chat generation
app.post("/api/chat", async (req: express.Request, res: express.Response): Promise<void> => {
  try {
    const { messages, domain, language } = req.body;

    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "Invalid 'messages' format. Expected array." });
      return;
    }

    if (!ai) {
      res.status(500).json({
        error: "GEMINI_API_KEY is not configured in environment variables. Please configure it in the Secrets panel."
      });
      return;
    }

    const domainName = domain || "General Engineering";
    const prefLanguage = language || "English";

    // Build the latest message context
    const lastUserMessage = messages[messages.length - 1]?.text || "Hello! Explain basic concepts.";

    // Instruction to force localized examples, structured calculations, quizzes, and high-quality SVGs.
    const systemInstruction = `You are "EduEng", a helpful, elite multi-language engineering tutor and chatbot.
Your objective is to help students learn engineering concepts in their preferred language.

Parameters for current session:
- Engineering Domain to prioritize: ${domainName}
- Preferred Explanation Language: ${prefLanguage}

Your engineering domain selection dictates the style:
- Mechanical: Truss structures, stress-strain, thermal loops, pulleys, fluids, heat engines.
- Electrical: AC/DC circuits, transformers, magnetism, Maxwell equations, grid networks.
- Electronics: Diode characteristics, op-amps, logic gates, transistor curves, signal filters.
- Civil: Beam shear-moment diagrams, load distribution, soil mechanics, concrete slabs, coordinate surveying.
- Computer Science: Stack frames, tree traversals, database indexes, state machines, protocol headers, network packets.

You MUST structure your response strictly in the requested JSON schema.
- "explanation": Deep engineering explanation in ${prefLanguage}. Make it highly academic, detailed, and easy to comprehend. Focus on physical intuition, derivations, and mathematical consistency.
- "localizedExamples": 2-3 practical, regional, and real-world engineering projects or cases familiar to students who speak ${prefLanguage}. E.g., for Hindi/Bengali/Tamil/Telugu/Marathi, reference famous Indian structural bridges (like Bandra-Worli Sea Link, Howrah Bridge), ISRO rocketry, Indian electrical distribution grid patterns, or localized IT architectures. For Spanish/French, use systems in Spain/Latin America or France/Europe.
- "formulaBreakdowns": Detailed mathematical formulas relevant to the topic. For each formula, provide:
  - "title": Name of the equation or law (in ${prefLanguage})
  - "latex": Clear formula (e.g. "V = I \\times R" or "\\sigma = \\frac{P}{A}"). Use standard plain LaTeX notation (avoid wrapping in block $$ inside JSON fields, just the pure formulas).
  - "explanation": Precise definitions of what each symbol represents in ${prefLanguage}.
- "practiceQuestions": exactly 2 interactive multiple choice questions designed to verify comprehension of the concept. Provide a clear question, 4 options, the 'correctAnswerIndex' (0 to 3), and a highly educational step-by-step 'explanation' of the correct choice.
- "diagram":
  - "title": The title of the diagram
  - "svgContent": Generate a responsive, professional, beautiful engineering SVG illustration explaining the concept. 
    Guidelines for the SVG content:
    - Must start with '<svg viewBox="0 0 500 350" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"' and end with '</svg>'.
    - Use transparent or highly contrast dark/light theme safe background colors.
    - Set styling cleanly on paths/shapes. E.g., use sleek dark stroke lines, elegant fill colors, glowing subtle gradients for components (like glowing blue resistors, green capacitors, or blue hydraulic pistons), and high contrast contrasting colors for forces or stress directions.
    - Important: Draw clear elements, e.g., electrical resistors, inductors, pulleys, geometric beams with arrows representing forces, logic boxes, network hosts.
    - Add clear, legible text labels (using <text font-family="system-ui" ...>) explaining parts, nodes, currents, forces, or data streams. Prevent text clipping by placing them with sufficient spacing. Do not make SVGs too sparse - render a complete visible schema!

Write all text elements (explanation, option text, labels, breakdowns) in the requested language: ${prefLanguage}. Always translate English terminology to ${prefLanguage} where meaningful but preserve standard engineering notation (like variables, e.g., R, L, C, F, m, a, etc.).`;

    // Construct history
    const geminiContents = messages.map(msg => ({
      role: msg.sender === "user" ? "user" : "model",
      parts: [{ text: msg.text }]
    }));

    // Helper delay function
    const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    // Generate content from Gemini with an exponential-backoff retry loop (maximum 3 attempts)
    let response;
    let attempts = 3;
    let success = false;
    let lastError: any = null;

    for (let i = 0; i < attempts; i++) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: geminiContents,
          config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                explanation: {
                  type: Type.STRING,
                  description: "Conceptual step-by-step master explainer in the chosen language."
                },
                localizedExamples: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Array of local engineering examples relevant to the speaker's language/region."
                },
                formulaBreakdowns: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      latex: { type: Type.STRING },
                      explanation: { type: Type.STRING }
                    },
                    required: ["title", "latex", "explanation"]
                  }
                },
                practiceQuestions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      question: { type: Type.STRING },
                      options: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING }
                      },
                      correctAnswerIndex: { type: Type.INTEGER },
                      explanation: { type: Type.STRING }
                    },
                    required: ["question", "options", "correctAnswerIndex", "explanation"]
                  }
                },
                diagram: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    svgContent: { type: Type.STRING }
                  },
                  required: ["title", "svgContent"]
                }
              },
              required: ["explanation", "localizedExamples", "formulaBreakdowns", "practiceQuestions", "diagram"]
            }
          }
        });
        success = true;
        break;
      } catch (err: any) {
        lastError = err;
        console.warn(`[Gemini API] Attempt ${i + 1} failed. Code: ${err?.status || "Unknown"}. Details: ${err?.message || err}`);
        if (i < attempts - 1) {
          // Sleep progressively: 1000ms, then 2200ms
          const backoffTime = Math.floor(1000 * Math.pow(2.2, i));
          console.log(`[Gemini API] Retrying in ${backoffTime}ms...`);
          await delay(backoffTime);
        }
      }
    }

    if (!success || !response) {
      throw lastError || new Error("Failed to contact the upstream engineering calculation models after multiple retries.");
    }

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response from AI model.");
    }

    try {
      const parsedJSON = JSON.parse(resultText);
      res.json(parsedJSON);
    } catch (parseErr) {
      console.error("JSON parsing error of model output:", resultText, parseErr);
      res.status(500).json({
        error: "Failed to parse model output into structured layout.",
        rawText: resultText
      });
    }
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({ error: error?.message || "An unexpected error occurred on the server." });
  }
});

// Catch-all fallback for any other unhandled /api/* routes to avoid falling through to Vite or index.html
app.all("/api/*", (req: express.Request, res: express.Response) => {
  console.warn(`[Express API Server] Unsupported path requested: ${req.method} ${req.url}`);
  res.status(404).json({
    error: `Unsupported API endpoint: ${req.method} ${req.url}`
  });
});

// Global error handler middleware targeting JSON responses
app.use((err: any, req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("[Express API Server] Global error handler caught exception:", err);
  res.status(err?.status || err?.statusCode || 500).json({
    error: err?.message || "Internal server error occurred."
  });
});

// App configuration and startup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Vite Dev Server Integration
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve Static Build Files in Production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: express.Request, res: express.Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on port http://localhost:${PORT}`);
  });
}

startServer();
