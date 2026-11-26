import { NextRequest, NextResponse } from "next/server";
import {
  formatGeminiError,
  getGeminiClient,
  hasConfiguredGeminiKey,
  isApiKeyRelatedError,
  withGeminiRetry,
} from "@/app/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text = String(body?.text || "").trim();
    const voiceName = String(body?.voiceName || "Charon");

    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }

    if (!hasConfiguredGeminiKey()) {
      return NextResponse.json({
        audioBase64: null,
        fallback: "browser-speech",
      });
    }

    const ai = getGeminiClient();

    const response = await withGeminiRetry(() =>
      ai.models.generateContent({
        model: "gemini-3.8-flash-lite-tts",
        contents: [
          {
            role: "user",
            parts: [
              {
                text,
                speechMetadata: {
                  style: "Warm, natural, conversational senior tech interviewer on a video call",
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      })
    );

    const audioBase64 =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

    if (!audioBase64) {
      return NextResponse.json({
        audioBase64: null,
        fallback: "browser-speech",
      });
    }

    return NextResponse.json({
      audioBase64,
      mimeType: "audio/wav",
    });
  } catch (err) {
    if (isApiKeyRelatedError(err)) {
      return NextResponse.json({
        audioBase64: null,
        fallback: "browser-speech",
      });
    }
    const formatted = formatGeminiError(err);
    return NextResponse.json(
      { error: formatted.error, code: formatted.code },
      { status: formatted.status }
    );
  }
}
