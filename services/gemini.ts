
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getGeminiResponse = async (history: ChatMessage[], message: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: "你是一个专业的宠物领养助理。你的目标是帮助用户了解宠物详情，提供养宠建议，并协助他们完成领养流程。请保持友好、耐心且专业的语气。",
      },
    });
    return response.text || "对不起，我现在无法回答。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "由于网络原因，我暂时无法处理您的请求。";
  }
};
