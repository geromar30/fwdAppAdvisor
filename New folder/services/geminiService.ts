
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

export class GeminiService {
  /**
   * Sends a message to the AI and returns the response.
   * Re-initializes the AI instance per call to ensure the latest API key is used.
   */
  public async sendMessage(message: string, history: any[] = []) {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.9, // Higher temperature for more hospitable and creative Taglish
          topP: 0.95,
          topK: 40
        },
        history: history
      });
      
      const response = await chat.sendMessage({ message });
      return response.text || "Pasensya na po, Teacher. Medyo nahihirapan po akong kumonekta. Maaari niyo po bang subukan muli o i-chat na lang po si Geromar?";
    } catch (error: any) {
      console.error("Gemini Error:", error);
      if (error?.message?.includes("entity was not found")) {
        return "Pasensya na po, Teacher. May kaunting teknikal na aberya. Maaari niyo po bang i-refresh ang page o direkta na lang po kayong mag-chat kay Geromar sa https://m.me/geromar.albao.";
      }
      return "Pasensya na po, Teacher. Ang aking koneksyon ay pansamantalang nawala. Maaari niyo po ba akong kausapin muli sa ilang sandali?";
    }
  }
}

export const aniAssistant = new GeminiService();
