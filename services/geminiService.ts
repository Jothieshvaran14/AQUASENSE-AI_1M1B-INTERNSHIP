import { GoogleGenAI, Type } from "@google/genai";
import { WaterUsageData, AnalysisReport } from "../types";

const apiKey = process.env.API_KEY;

// Schema definition matching the AnalysisReport interface
const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    usageSummary: {
      type: Type.STRING,
      description: "Brief interpretation of the provided data.",
    },
    riskLevel: {
      type: Type.STRING,
      enum: ["Low", "Medium", "High"],
      description: "Classify water usage risk.",
    },
    riskJustification: {
      type: Type.STRING,
      description: "One line justification for the risk level.",
    },
    benchmarkLogic: {
      type: Type.STRING,
      description: "Explicit explanation of the benchmark logic used (e.g. per-capita daily consumption vs efficient standards).",
    },
    keyObservations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3-5 bullet points highlighting inefficiencies or patterns.",
    },
    recommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
        },
      },
      description: "4-6 actionable steps tailored to the user.",
    },
    estimatedImpact: {
      type: Type.STRING,
      description: "Approximate percentage or qualitative reduction in water usage.",
    },
    sustainabilityInsight: {
      type: Type.STRING,
      description: "Short note linking actions to water conservation and UN SDG 6.",
    },
    benchmarkComparison: {
      type: Type.OBJECT,
      description: "Numeric comparison for charting purposes.",
      properties: {
        userUsage: { type: Type.NUMBER, description: "The user's input monthly usage in liters." },
        efficientUsage: { type: Type.NUMBER, description: "Estimated efficient monthly usage for this household size (benchmark)." },
        averageUsage: { type: Type.NUMBER, description: "Estimated average (business as usual) monthly usage for this household size." },
      },
      required: ["userUsage", "efficientUsage", "averageUsage"],
    },
  },
  required: [
    "usageSummary",
    "riskLevel",
    "riskJustification",
    "benchmarkLogic",
    "keyObservations",
    "recommendations",
    "estimatedImpact",
    "sustainabilityInsight",
    "benchmarkComparison"
  ],
};

export const analyzeWaterUsage = async (data: WaterUsageData): Promise<AnalysisReport> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    You are AquaSense AI, an AI-powered sustainability assistant focused on responsible household water usage.
    Analyze the following household water usage data:
    
    - Household Size: ${data.householdSize} people
    - Monthly Water Usage: ${data.monthlyUsage} Liters
    - Activities: ${data.activities.join(", ")}
    - Location: ${data.locationType}
    - Water Source: ${data.waterSource}

    Your mission is to help users understand their water consumption patterns and guide them toward sustainable behavior aligned with UN SDG 6.
    
    Provide a structured analysis including a risk assessment, observations, personalized recommendations, and a benchmark comparison (numbers for a chart).
    
    When determining the Risk Level, explicitly calculate and state the benchmark logic in the 'benchmarkLogic' field. 
    For example: "Based on a daily per-capita consumption of X liters, which exceeds the efficient standard of Y liters/day for this region."
    
    Tone: Clear, concise, professional, sustainability-focused, non-judgmental.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        systemInstruction: "You are AquaSense AI. Provide strictly formatted JSON output based on the user's water usage data.",
      },
    });

    const text = response.text;
    if (!text) {
        throw new Error("Empty response from AI");
    }

    return JSON.parse(text) as AnalysisReport;
  } catch (error) {
    console.error("Error analyzing water usage:", error);
    throw error;
  }
};