interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[];
    };
  }[];
}

export interface InsightData {
  feasibility: {
    status: 'viable' | 'needs_adjustment' | 'unfeasible';
    content: string;
  };
  diagnosis: {
    content: string;
  };
  suggestions: {
    items: string[];
  };
  extraIncome: {
    items: string[];
  };
  investment: {
    items: string[];
  };
  motivation: {
    content: string;
  };
}

const API_KEY = String(import.meta.env.VITE_GEMINI_API_KEY);
const MODEL_NAME = 'gemini-flash-latest';
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;

const callGeminiAPI = async (prompt: string) => {
  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`);
  }

  return (await response.json()) as GeminiResponse;
};

export const getInsight = async (prompt: string) => {
  const response = await callGeminiAPI(prompt);
  const json = response.candidates[0].content.parts[0].text;
  return JSON.parse(json) as InsightData;
};

export async function getEducatorResponse(
  question: string,
  simulation: { goalName: string; goalAmount: string; goalDeadline: string },
) {
  const prompt = `Você é um educador financeiro acolhedor e objetivo. Responda em português do Brasil, em texto simples e curto, sem markdown. Considere esta simulação: meta ${simulation.goalName}, custo ${simulation.goalAmount}, prazo ${simulation.goalDeadline} meses. Responda à dúvida abaixo com orientação prática, sem prometer resultados e sem inventar dados pessoais. Dúvida: ${question}`;
  const response = await callGeminiAPI(prompt);
  return response.candidates[0].content.parts[0].text.trim();
}
