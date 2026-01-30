
import { GoogleGenAI } from "@google/genai";

// Initialize GoogleGenAI using the process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLore = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Você é um narrador de um jogo de aventura para crianças de 10-12 anos chamado "Ilhas do Poder". Escreva um pequeno texto em Português Brasileiro (máximo 3 frases) sobre: ${topic}. O tom deve ser mágico, encorajador e divertido.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    // Access the text property directly from the response
    return response.text || "Uma nova lenda está sendo escrita nas Ilhas do Poder!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "O mundo das ilhas flutuantes aguarda sua coragem!";
  }
};

export const generateNPCDialogue = async (npcName: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Você é o NPC ${npcName} no jogo Ilhas do Poder. Fale com o jogador sobre ${context}. Use Português Brasileiro. Seja amigável e use gírias leves de aventura. Máximo 150 caracteres.`,
    });
    // Access the text property directly from the response
    return response.text;
  } catch (error) {
    return "Olá, jovem explorador! Pronto para a aventura?";
  }
};
