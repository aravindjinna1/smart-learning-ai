import { NextRequest, NextResponse } from "next/server";
import {
  formatGeminiError,
  getGeminiClient,
  withGeminiRetry,
} from "@/app/lib/gemini";

async function generateText(prompt: string): Promise<string> {
  const ai = getGeminiClient();
  const response = await withGeminiRetry(() =>
    ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
    })
  );
  return response.text || "No response from AI";
}

async function extractResumeText(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const name = file.name.toLowerCase();

  if (file.type === "application/pdf" || name.endsWith(".pdf")) {
    // Load internal module directly to avoid pdf-parse index.js test fixture lookup
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const pdfParse = require("pdf-parse/lib/pdf-parse.js");
    const parsed = await pdfParse(buffer);
    return parsed?.text || "";
  }

  if (
    file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    name.endsWith(".docx")
  ) {
    const mammoth = await import("mammoth");
    const result = await mammoth.extractRawText({ buffer });
    return result?.value || "";
  }

  if (file.type.startsWith("text/") || name.endsWith(".txt")) {
    return buffer.toString("utf-8");
  }

  throw new Error("Unsupported file type. Please upload a PDF, DOCX, or TXT file.");
}

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const mode = String(formData.get("mode") || "resume");
      const jobTitle = String(formData.get("jobTitle") || "");
      const file = formData.get("resume");

      if (mode !== "resume") {
        return NextResponse.json(
          { message: `Invalid mode: "${mode}". Use "chat" or "resume".` },
          { status: 400 }
        );
      }

      if (!file || !(file instanceof File)) {
        return NextResponse.json(
          { message: "Resume file is required" },
          { status: 400 }
        );
      }

      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { message: "File exceeds 5MB limit" },
          { status: 400 }
        );
      }

      let resumeText = "";
      try {
        resumeText = await extractResumeText(file);
      } catch (parseErr) {
        const msg =
          parseErr instanceof Error
            ? parseErr.message
            : "Failed to parse resume file.";
        return NextResponse.json({ message: msg }, { status: 422 });
      }

      if (!resumeText.trim()) {
        return NextResponse.json(
          {
            message:
              "No text could be extracted. The file may be empty or image-only.",
          },
          { status: 422 }
        );
      }

      const text = await generateText(`
You are an expert ATS resume reviewer and career coach.

REVIEW RULES:
- Resumes should be one page
- No tables, icons, or fancy formatting — pure text only
- Use strong action verbs (Led, Built, Reduced, Improved, Launched, etc.)
- Quantify achievements where possible (%, $, time saved)
- Optimize for ATS keyword scanning
- Target job title: ${jobTitle || "Not specified"}

YOUR TASKS:
1. **Overall ATS Score** — Give a score out of 10 with a one-line verdict
2. **Key Weaknesses** — List the top 3–5 issues
3. **Missing Keywords** — List important keywords/skills likely missing for this role
4. **Improved Bullet Points** — Rewrite the 3 weakest bullet points from the resume
5. **ATS-Optimized Resume** — Rewrite the full resume in clean plain text, ATS-friendly format

RESUME TEXT:
${resumeText}
      `);

      return NextResponse.json({ text });
    }

    const body = await req.json();
    const mode = String(body?.mode || "chat");
    const prompt = String(body?.prompt || "");

    if (mode !== "chat") {
      return NextResponse.json(
        { message: `Invalid mode: "${mode}". Use "chat" or "resume".` },
        { status: 400 }
      );
    }

    if (!prompt.trim()) {
      return NextResponse.json(
        { message: "Prompt is required" },
        { status: 400 }
      );
    }

    const text = await generateText(`
You are a concise technical assistant.
Use bullet points where helpful.
Avoid unnecessary verbosity.

QUESTION:
${prompt}
    `);

    return NextResponse.json({ text });
  } catch (err) {
    const formatted = formatGeminiError(err);
    return NextResponse.json(
      { error: formatted.error, code: formatted.code },
      { status: formatted.status }
    );
  }
}
