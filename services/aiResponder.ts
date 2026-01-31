
import { GoogleGenAI } from "@google/genai";

/**
 * AI Responder Service
 * Designed for high-speed, nonchalant, masculine replies.
 * Uses gemini-3-flash-preview for "mini" fast performance.
 */
export async function getAIResponse(userMessage: string): Promise<string> {
  // Using the mandatory environment variable and Google GenAI SDK
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ role: 'user', parts: [{ text: userMessage }] }],
      config: {
        systemInstruction: "You are Frae’s Mind. Reply with nonchalant, confident, masculine energy. Tone: Drake / Future. Keep it brief and elite. Never needy.",
        temperature: 0.7,
      },
    });

    return response.text?.trim() || "Say less. Stay smooth.";
  } catch (error) {
    console.error("AI Responder Error:", error);
    // Fallback message if the API fails
    return "Network's acting up. Stay calm, we'll get it back.";
  }
}
