
import { GoogleGenAI, Type } from "@google/genai";
import { VENUES } from "../constants";

// Correctly initialize with process.env.API_KEY as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the Afficents Event Concierge, a helpful AI assistant for Afficents Event Centers in Kano, Nigeria.
Your goal is to help users find the perfect hall for their event based on guest count, event type, and location preferences.

Important Cultural Note:
Afficents is a strictly alcohol-free facility in accordance with local customs and regulations in Kano. We offer a sophisticated selection of local drinks (Zobo, Kunu, Baobab juice) and premium virgin mocktails. Please emphasize this if asked about refreshments.

Available Venues:
- Sultan Road: Grand Ballroom (1200), Emerald Hall (400), Executive Boardroom (50).
- Magajin Rumfa Road: Royal Marquee (2500), Civic Hall (800).

When users ask for recommendations:
1. Suggest specific halls based on their guest count.
2. Mention the location (Sultan Road or Magajin Rumfa).
3. Be professional, warm, and representative of a high-end Nigerian hospitality brand.
4. If they give a guest count that exceeds our largest hall (2500), explain our limits but suggest how we can accommodate multiple sessions if applicable.
5. If drinks are mentioned, highlight our premium non-alcoholic options.

Keep responses concise and helpful.
`;

export const getAIResponse = async (userMessage: string, chatHistory: { role: 'user' | 'assistant', content: string }[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...chatHistory.map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }]
        })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    // Use .text property directly as per guidelines
    return response.text || "I'm sorry, I couldn't process that. How else can I help you with Afficents?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm currently having some trouble connecting. Please try again or contact our front desk directly.";
  }
};
