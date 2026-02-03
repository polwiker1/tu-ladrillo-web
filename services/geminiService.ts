
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getRealEstateAdvice = async (history: ChatMessage[], prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(msg => ({ role: msg.role === 'user' ? 'user' : 'model', parts: [{ text: msg.content }] })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: "Eres un experto asesor inmobiliario para 'Tu Ladrillo Web'. Ayudas a los usuarios a entender el mercado, las ventajas de la tokenización de activos y detalles sobre propiedades. Sé profesional, amable y conciso.",
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "Lo siento, tuve un problema analizando tu solicitud. ¿Podrías intentar de nuevo?";
  }
};
