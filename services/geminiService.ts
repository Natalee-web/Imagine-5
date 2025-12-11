import { GoogleGenAI, Type } from "@google/genai";
import { SentimentAnalysisResult } from "../types";
import { GEMINI_MODEL_NAME } from "../constants";

// Initialize the API client
// Ideally, in a real app, this might be wrapped in a class or context, 
// but for this scope, a singleton instance approach works well.
const apiKey = process.env.API_KEY || ''; 

// We instantiate purely to check if key exists, but actual calls create instances to be safe
// or reuse if the library supports it. The instructions say "Create a new GoogleGenAI instance right before making an API call" 
// is specifically for Veo/API Key selection flows, but good practice generally if keys might change. 
// However, for standard env usage, global instance is usually fine. 
// We will follow the safe pattern of creating it in the function.

export const analyzeSentiment = async (text: string): Promise<SentimentAnalysisResult> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `Analyze the sentiment of the following text: "${text}".
  Provide a detailed breakdown including the overall sentiment label, a score from -100 (most negative) to 100 (most positive), 
  a confidence score, a breakdown of specific emotions detected (e.g., Joy, Anger, Sadness, Surprise, Fear, Trust, Anticipation) with their intensity (0-100), 
  key phrases or entities, a brief summary of the content, and if the sentiment is negative, provide constructive feedback on how it could be improved.
  `;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: { 
              type: Type.STRING, 
              enum: ["Positive", "Negative", "Neutral"] 
            },
            score: { type: Type.NUMBER, description: "Sentiment score between -100 and 100" },
            confidence: { type: Type.NUMBER, description: "Confidence percentage 0-100" },
            emotions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  score: { type: Type.NUMBER }
                }
              }
            },
            keywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            summary: { type: Type.STRING },
            constructiveFeedback: { type: Type.STRING, nullable: true }
          },
          required: ["sentiment", "score", "confidence", "emotions", "keywords", "summary"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response received from the model.");
    }

    const data = JSON.parse(resultText) as SentimentAnalysisResult;
    return data;

  } catch (error) {
    console.error("Sentiment analysis failed:", error);
    throw new Error("Failed to analyze sentiment. Please try again.");
  }
};