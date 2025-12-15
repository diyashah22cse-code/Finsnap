import { GoogleGenAI, Type } from "@google/genai";
import { BillData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeBillImage = async (base64Image: string): Promise<Omit<BillData, 'id' | 'createdAt'>> => {
  const modelId = "gemini-2.5-flash"; // Efficient for vision tasks

  const prompt = `
    Analyze this bill/receipt image. 
    Extract the following details:
    - Vendor name
    - Date (format YYYY-MM-DD, estimate if missing based on current year)
    - Total Amount (numeric)
    - Currency (e.g., INR, USD, EUR)
    - Category (Best fit one of: Food & Dining, Groceries, Transportation, Utilities, Shopping, Health, Entertainment, Business, Other)
    - A brief summary of the expense.
    - A list of line items (name, quantity, price).
    
    If visual quality is poor, do your best to infer from context.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg", // Assuming JPEG for simplicity, can strictly detect if needed
              data: base64Image
            }
          },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            vendor: { type: Type.STRING },
            date: { type: Type.STRING, description: "YYYY-MM-DD format" },
            totalAmount: { type: Type.NUMBER },
            currency: { type: Type.STRING },
            category: { type: Type.STRING },
            summary: { type: Type.STRING },
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  quantity: { type: Type.NUMBER },
                  price: { type: Type.NUMBER }
                }
              }
            }
          },
          required: ["vendor", "date", "totalAmount", "currency", "category", "items"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(text);

  } catch (error) {
    console.error("Error analyzing bill:", error);
    throw new Error("Failed to analyze bill image. Please try again.");
  }
};