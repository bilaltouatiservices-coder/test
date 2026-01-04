
import { GoogleGenAI, Type } from "@google/genai";
import { Project } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateProjectStructure = async (prompt: string): Promise<Project> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Transform this project idea into a structured plan: "${prompt}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          category: { type: Type.STRING },
          healthScore: { type: Type.NUMBER },
          tasks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                status: { type: Type.STRING, enum: ['todo', 'in-progress', 'done'] },
                priority: { type: Type.STRING, enum: ['low', 'medium', 'high'] },
                estimatedHours: { type: Type.NUMBER }
              },
              required: ['id', 'title', 'status', 'priority']
            }
          },
          milestones: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                date: { type: Type.STRING },
                completed: { type: Type.BOOLEAN }
              },
              required: ['id', 'title', 'date', 'completed']
            }
          }
        },
        required: ['name', 'description', 'tasks', 'milestones']
      }
    }
  });

  const data = JSON.parse(response.text || '{}');
  return {
    ...data,
    id: Math.random().toString(36).substr(2, 9),
    createdAt: new Date().toISOString(),
    healthScore: data.healthScore || 85
  };
};

export const getProjectInsights = async (project: Project): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this project structure and provide 3 key executive insights for the project manager. Focus on risks and resource optimization: ${JSON.stringify(project)}`,
  });
  return response.text || "No insights available.";
};
