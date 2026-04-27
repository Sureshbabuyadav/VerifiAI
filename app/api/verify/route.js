import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

// Initialize the SDK
// Note: In Next.js route handlers, env vars are accessed via process.env
const apiKey = process.env.GEMINI_API_KEY;

export async function POST(request) {
  try {
    const { query } = await request.json();

    if (!query || query.trim() === '') {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    if (!apiKey) {
      return NextResponse.json({ error: 'Gemini API Key is not configured' }, { status: 500 });
    }

    const ai = new GoogleGenAI({ apiKey: apiKey });

    // Configuration
    const model = process.env.PRIMARY_FAST_MODEL || 'gemini-2.5-flash';
    const systemInstruction = `You are an expert fact-checker and journalism verification engine. Analyze the user's text for factual accuracy, logical fallacies, and misleading language. Rely on your internal knowledge base. Do not hallucinate facts; if a claim lacks sufficient public evidence, you must label it 'Unverifiable'. Output your response in strictly valid JSON format with the keys: 'credibility_score' (integer 0-100), 'verdict' (string), 'reasoning' (array of strings), and 'detected_bias' (string).`;

    const response = await ai.models.generateContent({
      model: model,
      contents: [
        {
          role: 'user',
          parts: [{ text: `Please verify this claim or text:\n\n${query}` }]
        }
      ],
      config: {
        systemInstruction: systemInstruction,
        temperature: parseFloat(process.env.TEMPERATURE || '0.1'),
        maxOutputTokens: parseInt(process.env.MAX_TOKENS || '1024'),
        responseMimeType: "application/json",
      }
    });

    if (response.text) {
      const parsedData = JSON.parse(response.text);
      return NextResponse.json(parsedData);
    } else {
      throw new Error("No text returned from Gemini API");
    }
  } catch (error) {
    console.error('Error in verification API:', error);
    return NextResponse.json(
      { error: 'Failed to process verification request' },
      { status: 500 }
    );
  }
}
