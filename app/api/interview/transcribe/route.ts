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
    const formData = await req.formData();
    const audioFile = formData.get("audio");

    if (!audioFile || !(audioFile instanceof File)) {
      return NextResponse.json({ error: "Audio file is required" }, { status: 400 });
    }

    if (!hasConfiguredGeminiKey()) {
      return NextResponse.json({ transcript: "", mode: "template" });
    }

    const arrayBuffer = await audioFile.arrayBuffer();
    const base64Audio = Buffer.from(arrayBuffer).toString("base64");
    const mimeType = audioFile.type || "audio/webm";

    const ai = getGeminiClient();
    const response = await withGeminiRetry(() =>
      ai.models.generateContent({
        model: "gemini-3.5-transcribe",
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: base64Audio,
              },
            },
            {
              text: "Transcribe the candidate's spoken interview answer accurately into clean plain text.",
            },
          ],
        },
      })
    );

    return NextResponse.json({ transcript: (response.text || "").trim(), mode: "live" });
  } catch (err) {
    if (isApiKeyRelatedError(err)) {
      return NextResponse.json({ transcript: "", mode: "template" });
    }
    const formatted = formatGeminiError(err);
    return NextResponse.json(
      { error: formatted.error, code: formatted.code },
      { status: formatted.status }
    );
  }
}
