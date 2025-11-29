import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const streamGeminiResponse = async (
  prompt: string,
  onChunk: (text: string) => void
): Promise<void> => {
  if (!ai) {
    onChunk("⚠️ API Key not found. Please ensure process.env.API_KEY is set.");
    return;
  }

  try {
    const systemInstruction = `
      You are an expert technical assistant for a NAS Media System website.
      Your knowledge covers:
      1. MoviePilot: An automation tool for managing media libraries, PT/BT downloads, and scraping.
      2. Emby: A polished media server (freemium).
      3. Jellyfin: A free, open-source media server fork of Emby.
      
      Answer user questions concisely in Chinese (Simplified). 
      Format your answers with Markdown for readability (lists, bold text, code blocks).
      If a user asks for a download, refer them to the download section of the respective page.
      Compare the tools fairly if asked.
    `;

    const model = 'gemini-2.5-flash';
    
    // We create a chat session for context, or just generate content if single turn. 
    // For this simple assistant, we will use generateContentStream for single-turn logic 
    // but with a strong system instruction. If multi-turn is needed, we'd manage chat history.
    // Here we treat each query as fresh but context-aware via system prompt.

    const response = await ai.models.generateContentStream({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    for await (const chunk of response) {
      if (chunk.text) {
        onChunk(chunk.text);
      }
    }

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    onChunk(`\n\n**Error:** Failed to get response from Gemini. ${error?.message || 'Unknown error'}`);
  }
};
