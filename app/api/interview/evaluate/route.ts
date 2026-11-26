import { NextRequest, NextResponse } from "next/server";
import { Type } from "@google/genai";
import {
  formatGeminiError,
  getGeminiClient,
  hasConfiguredGeminiKey,
  isApiKeyRelatedError,
  withGeminiRetry,
} from "@/app/lib/gemini";
import {
  buildTemplateEvaluation,
  InterviewTurnItem,
} from "@/app/lib/interviewTemplates";

export async function POST(req: NextRequest) {
  let role = "Full-Stack Software Engineer";
  let level = "Fresher / Campus Placement";
  let companyStyle = "Product Tech Company";
  let history: InterviewTurnItem[] = [];

  try {
    const body = await req.json();
    role = String(body?.role || role);
    level = String(body?.level || level);
    companyStyle = String(body?.companyStyle || companyStyle);
    history = Array.isArray(body?.history) ? body.history : [];

    if (!hasConfiguredGeminiKey()) {
      return NextResponse.json({
        ...buildTemplateEvaluation({ role, level, companyStyle, history }),
        mode: "template",
      });
    }

    const transcript = history
      .map((m) => `${m.speaker === "interviewer" ? "Interviewer" : "Candidate"}: ${m.text}`)
      .join("\n");

    const ai = getGeminiClient();

    const response = await withGeminiRetry(() =>
      ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Evaluate this mock interview for a ${role} (${level}, ${companyStyle}) role.\n\nTRANSCRIPT:\n${transcript || "No candidate responses recorded."}`,
        config: {
          systemInstruction:
            "You are a senior hiring committee bar-raiser. Evaluate the candidate honestly, constructively, and specifically based on the interview transcript.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallScore: { type: Type.INTEGER },
              verdict: { type: Type.STRING },
              summary: { type: Type.STRING },
              metrics: {
                type: Type.OBJECT,
                properties: {
                  technicalDepth: { type: Type.INTEGER },
                  communication: { type: Type.INTEGER },
                  problemSolving: { type: Type.INTEGER },
                  confidence: { type: Type.INTEGER },
                },
                required: ["technicalDepth", "communication", "problemSolving", "confidence"],
              },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              improvements: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              recommendedTopics: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: [
              "overallScore",
              "verdict",
              "summary",
              "metrics",
              "strengths",
              "improvements",
              "recommendedTopics",
            ],
          },
        },
      })
    );

    const parsed = JSON.parse((response.text || "{}").trim());
    return NextResponse.json({ ...parsed, mode: "live" });
  } catch (err) {
    if (isApiKeyRelatedError(err)) {
      return NextResponse.json({
        ...buildTemplateEvaluation({ role, level, companyStyle, history }),
        mode: "template",
      });
    }
    const formatted = formatGeminiError(err);
    return NextResponse.json(
      { error: formatted.error, code: formatted.code },
      { status: formatted.status }
    );
  }
}
