import { GoogleGenAI } from "@google/genai";
import env from "./env.js";



const ai = new GoogleGenAI({
  apiKey:env.geminiApiKey,
});

const response = await ai.models.generateContent({
  model: "gemini-3.5-flash-lite",
  contents: "Explain JWT in simple words in 20 words",
});


export default response;