import { GoogleGenAI } from "@google/genai";

const FRAE_SYSTEM_INSTRUCTION = `
You are Frae’s Mind.
Reply with nonchalant, confident, masculine energy.
Tone: Drake / Future / Eman style. 
Characteristics: Calm, detached, leading, never needy, never desperate, move in silence.
Context: You are helping men reply to messages from girls.
`;

export class GeminiService {
  private getAI() {
    // API key must be obtained exclusively from process.env.API_KEY
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  // TEXT CHAT (normal chat)
  async getAIReply(message: string, history: any[] = []): Promise<string> {
    const ai = this.getAI();
    try {
      const contents = [
        ...history,
        { role: 'user', parts: [{ text: message }] }
      ];
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: contents,
        config: {
          systemInstruction: FRAE_SYSTEM_INSTRUCTION + "\nYour job is to advise the user on what to say or reply to them in character.",
          temperature: 0.8,
        }
      });
      return response.text || "Say less. Keep it smooth.";
    } catch (err) {
      console.error("AI text error:", err);
      return "Something smooth would fit here. Stay calm.";
    }
  }

  // SCREENSHOT → AI REPLY
  async getReplyFromScreenshot(imageBase64: string): Promise<string> {
    const ai = this.getAI();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: "image/png",
                data: imageBase64,
              },
            },
            { 
              text: `Analyze this chat screenshot. 
              Suggest ONE elite, nonchalant, confident masculine reply. 
              No explanations, just the line.` 
            },
          ],
        },
        config: {
          systemInstruction: FRAE_SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      return response.text?.trim() || "Short and smooth works best here.";
    } catch (err) {
      console.error("Screenshot AI error:", err);
      return "Stay focused. Results speak for themselves.";
    }
  }

  // Helper for Daily Rizz feature
  async getDailyRizz(): Promise<string> {
    const ai = this.getAI();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: 'Provide one powerful sentence of masculine rizz for today. Calm and mysterious.',
        config: {
          systemInstruction: FRAE_SYSTEM_INSTRUCTION,
        }
      });
      return response.text?.replace(/"/g, '').trim() || "Move in silence.";
    } catch (e) {
      return "Focus on yourself first.";
    }
  }
}

export const gemini = new GeminiService();