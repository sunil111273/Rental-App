import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

// Initialize client once
// NOTE: Using 'process.env.API_KEY' as strictly required.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const scoutNeighborhood = async (
  query: string,
  history: ChatMessage[],
  userLocation?: GeolocationCoordinates
): Promise<ChatMessage> => {
  
  const modelId = "gemini-2.5-flash";

  // Prepare tool config
  const tools = [{ googleMaps: {} }];
  
  // Add location context if available
  const toolConfig = userLocation ? {
    retrievalConfig: {
      latLng: {
        latitude: userLocation.latitude,
        longitude: userLocation.longitude
      }
    }
  } : undefined;

  // Convert history to content format (simplified for this specific prompt flow)
  // For a full chat, we would map the history. Here we treat it as a single turn for simplicity
  // or append previous context if needed.
  
  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: query,
      config: {
        tools: tools,
        toolConfig: toolConfig,
        systemInstruction: `You are "Scout", a helpful real estate assistant for the "Haven" rental app. 
        Your goal is to help users find neighborhoods, local amenities (parks, schools, gyms), and specific places of interest that make a rental desirable.
        Always use the Google Maps tool to provide concrete examples and locations. 
        If the user asks for specific rental listings, explain that you can help them identify the best AREAS to look in, or find amenities nearby, but they should check the "Listings" tab for current house availability.
        Be concise, friendly, and professional. Format your response with Markdown.`,
      }
    });

    // Extract text
    const text = response.text || "I couldn't find that information.";
    
    // Extract grounding metadata
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;

    return {
      id: crypto.randomUUID(),
      role: 'model',
      text: text,
      groundingMetadata: groundingMetadata,
      timestamp: Date.now()
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      id: crypto.randomUUID(),
      role: 'model',
      text: "I'm having trouble connecting to the map service right now. Please check your API key configuration or try again later.",
      timestamp: Date.now()
    };
  }
};