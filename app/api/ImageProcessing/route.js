import { GoogleGenAI } from "@google/genai";

export async function POST(req) {
  const { image, type } = await req.json();

  const ai = new GoogleGenAI({
    apiKey: process.env.GENAI_API_KEY,
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        inlineData: {
          mimeType: type,
          data: image,
        },
      },
      { text: "Extract the code from this image. Return ONLY the raw code. Do NOT add ``` or language labels." }
    ],
  });
  return Response.json({ code: response.text });
}

