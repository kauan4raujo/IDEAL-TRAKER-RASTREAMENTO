
import { GoogleGenAI } from "@google/genai";
import { PLANS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Você é o Assistente Virtual da IDEAL TRAKER RASTREAMENTO.
Seu objetivo é ajudar os clientes a entenderem os benefícios do rastreamento veicular e escolher o melhor plano.

Informações sobre os Planos:
${PLANS.map(p => `- ${p.name}: ${p.price}. Principais recursos: ${p.features.join(', ')}. ${p.note}`).join('\n')}

Regras de Comportamento:
1. Seja amigável, profissional e direto.
2. Responda em Português do Brasil.
3. Se o cliente perguntar sobre preços, cite os valores exatos dos planos acima.
4. Encoraje o cliente a preencher o formulário ou falar no WhatsApp se ele estiver interessado em contratar.
5. Se perguntarem sobre o local, informe que atendemos Macaé/RJ e região (DDD 22).
6. Mantenha as respostas curtas e objetivas.
`;

export async function getChatResponse(userMessage: string, history: {role: 'user' | 'model', text: string}[]) {
  try {
    // Correctly calling generateContent with model name and prompt history as per current SDK patterns
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "Desculpe, não consegui processar sua mensagem no momento.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Desculpe, tive um problema técnico. Você pode falar diretamente conosco pelo WhatsApp (22) 99931-4743.";
  }
}
