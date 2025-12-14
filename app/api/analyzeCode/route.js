import { GoogleGenAI } from "@google/genai";

export async function POST(req) {
  try {
    const { file } = await req.json();

    const ai = new GoogleGenAI({
      apiKey: process.env.GENAI_API_KEY,
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { text: file },
            {
              text: `
Return ONLY a valid JSON object in EXACT format:
{
  "info": "brief explanation of the content",
  "code": "raw code only"
}
No markdown, no backticks, no extra text.
              `,
            },
          ],
        },
      ],
    });

    // EXTRACT actual text correctly
    const raw = response?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    let parsed = { info: "", code: "" };

    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      console.error("JSON parse failed:", raw, err);
    }

    return Response.json(parsed);
  } catch (err) {
    console.error("Server error in /api/analyzeCode:", err);
    return Response.json({ info: "", code: "" }, { status: 500 });
  }
}
