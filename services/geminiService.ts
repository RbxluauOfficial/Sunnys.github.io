
import { GoogleGenAI, Type } from "@google/genai";
import { LessonAnalysis, ImageFile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeLesson(
  text: string,
  images: ImageFile[],
  funMode: boolean
): Promise<LessonAnalysis> {
  const model = 'gemini-3-flash-preview';
  
  const systemInstruction = `
    You are Sunny, the world's most detailed educational analyzer for kids. Your mission is to leave NO detail behind.
    
    STRICT CONTENT RULES:
    1. TOTAL EXHAUSTION: Capture every single name, date, number, location, and micro-detail from the source.
    2. TABULAR ARRAY (LEARNING MATRIX): This must be an EXHAUSTIVE list. Every sentence of the source should effectively be represented here. Each row: "Concept", "Simple Explanation", "Source Detail". Make this table as long as necessary.
    3. DETAILED BREAKDOWN: Group details into logical story-like chapters.
    4. FUN FACTS: Create a list of 5-8 interesting "micro-details" or nuances found in the text that are often overlooked.
    5. SIMPLICITY: Explain like I'm 8 years old, but do not sacrifice detail.
    
    GEORGIAN GRAMMAR (NON-NEGOTIABLE):
    - If the source is Georgian, use only the highest level of literary Georgian.
    - NO GRAMMATICAL ERRORS. Strictly check noun cases (ბრუნვები), verb moods (მწკრივები), and agreement (შეთანხმება).
    - Use clear, correct punctuation and sentence structure. Avoid "translated" sounding phrases.
    
    JSON RESPONSE SCHEMA:
    - title: Creative title.
    - summary: 3 clear sentences.
    - keyPoints: The absolute most vital facts.
    - detailedBreakdown: [{sectionTitle, sectionContent}] - Logical grouping of every detail.
    - tabularAnalysis: [{concept, explanation, detail}] - COMPREHENSIVE table covering the whole text.
    - simplifiedExplanation: The perfect analogy.
    - flashcards: 12-15 items.
    - quiz: 10 high-quality questions.
    - funFacts: [string, string, ...] - A list of micro-details/interesting observations.

    Output MUST be JSON. Language must match input.
  `;

  const prompt = text || (images.length > 0 ? "Exhaustively analyze every tiny detail from these images. Fill the tabular array and fun facts list with everything you see. Match source language perfectly." : "Exhaustively analyze every tiny detail from this text. Fill the tabular array and fun facts list with everything you see. Match source language perfectly.");

  const contents: any[] = [{ text: prompt }];
  
  images.forEach(img => {
    contents.push({
      inlineData: {
        data: img.base64.split(',')[1],
        mimeType: img.mimeType
      }
    });
  });

  const response = await ai.models.generateContent({
    model,
    contents: { parts: contents },
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          keyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
          detailedBreakdown: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                sectionTitle: { type: Type.STRING },
                sectionContent: { type: Type.STRING }
              },
              required: ["sectionTitle", "sectionContent"]
            }
          },
          tabularAnalysis: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                concept: { type: Type.STRING },
                explanation: { type: Type.STRING },
                detail: { type: Type.STRING }
              },
              required: ["concept", "explanation", "detail"]
            }
          },
          simplifiedExplanation: { type: Type.STRING },
          flashcards: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                answer: { type: Type.STRING }
              },
              required: ["question", "answer"]
            }
          },
          quiz: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING, enum: ["mc", "sa"] },
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctAnswerIndex: { type: Type.NUMBER },
                modelAnswer: { type: Type.STRING },
                explanation: { type: Type.STRING }
              },
              required: ["type", "question", "explanation"]
            }
          },
          funFacts: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["title", "summary", "keyPoints", "detailedBreakdown", "tabularAnalysis", "simplifiedExplanation", "flashcards", "quiz", "funFacts"]
      }
    }
  });

  if (!response.text) throw new Error("Failed to get response from Gemini");
  return JSON.parse(response.text);
}
