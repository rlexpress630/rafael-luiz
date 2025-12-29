
import { GoogleGenAI, Type } from "@google/genai";
import { OptimizedRoute } from "../types";

export const optimizeRoutes = async (addresses: string[]): Promise<OptimizedRoute> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Você é um especialista em logística. Otimize a ordem dessas entregas para o menor tempo de percurso. 
      Considere o tráfego urbano e a proximidade geográfica lógica.
      Endereços: ${addresses.join(', ')}. 
      Retorne um objeto JSON com a ordem otimizada, tempo total estimado e uma breve explicação da lógica usada.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            order: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A lista de endereços na ordem sugerida para entrega."
            },
            estimatedTime: { 
              type: Type.STRING,
              description: "Tempo total estimado, ex: '1h 20min'"
            },
            distance: {
              type: Type.STRING,
              description: "Distância total estimada, ex: '15km'"
            },
            explanation: {
              type: Type.STRING,
              description: "Breve explicação da rota."
            }
          },
          required: ["order", "estimatedTime", "distance"]
        }
      }
    });

    return JSON.parse(response.text) as OptimizedRoute;
  } catch (error) {
    console.error("Erro ao otimizar rotas:", error);
    return { 
      order: addresses, 
      estimatedTime: "N/A", 
      distance: "N/A",
      explanation: "Não foi possível otimizar via IA no momento. Usando ordem de cadastro." 
    };
  }
};
