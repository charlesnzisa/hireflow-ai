import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

type GenerateResponse = {
  questions: string[];
  traits: string[];
  evaluationAreas: string[];
};

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing Gemini API key" },
        { status: 500 }
      );
    }

    const { jobTitle } = await req.json();

    if (!jobTitle || typeof jobTitle !== "string") {
      return NextResponse.json(
        { error: "Job title is required" },
        { status: 400 }
      );
    }

    const cleanJobTitle = jobTitle.trim().slice(0, 100);

    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: {
        temperature: 0.65,
        responseMimeType: "application/json",
      },
    });

    const prompt = `
You are an experienced hiring manager helping a founder prepare for interviews.

For this role:
${cleanJobTitle}

Generate:
1. Exactly 3 thoughtful, role-specific interview questions.
2. Exactly 4 candidate traits to look for.
3. Exactly 3 evaluation areas.

Make the output practical, concise, and useful for a real hiring conversation.

Return ONLY valid JSON in this exact format:

{
  "questions": [
    "question one",
    "question two",
    "question three"
  ],
  "traits": [
    "trait one",
    "trait two",
    "trait three",
    "trait four"
  ],
  "evaluationAreas": [
    "area one",
    "area two",
    "area three"
  ]
}
`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const parsed = JSON.parse(text) as GenerateResponse;

    if (
      !Array.isArray(parsed.questions) ||
      !Array.isArray(parsed.traits) ||
      !Array.isArray(parsed.evaluationAreas)
    ) {
      return NextResponse.json(
        { error: "Invalid AI response format" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      questions: parsed.questions.slice(0, 3),
      traits: parsed.traits.slice(0, 4),
      evaluationAreas: parsed.evaluationAreas.slice(0, 3),
    });
  } catch (error) {
    console.error("Generate API error:", error);

    return NextResponse.json(
      { error: "Failed to generate interview kit" },
      { status: 500 }
    );
  }
}