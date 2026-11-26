import { NextRequest, NextResponse } from "next/server";
import {
  formatGeminiError,
  getGeminiClient,
  hasConfiguredGeminiKey,
  isApiKeyRelatedError,
  withGeminiRetry,
} from "@/app/lib/gemini";
import {
  buildTemplateTurnReply,
  getInterviewStage,
} from "@/app/lib/interviewTemplates";

interface TurnMessage {
  speaker: "interviewer" | "candidate";
  text: string;
}

export async function POST(req: NextRequest) {
  let role = "Full-Stack Software Engineer";
  let level = "Fresher / Campus Placement";
  let companyStyle = "Product Tech Company";
  let resumeSummary = "";
  let turnCount = 0;
  let candidateMessage = "";

  try {
    const body = await req.json();
    role = String(body?.role || role);
    level = String(body?.level || level);
    companyStyle = String(body?.companyStyle || companyStyle);
    resumeSummary = String(body?.resumeSummary || "").trim();
    const history: TurnMessage[] = Array.isArray(body?.history) ? body.history : [];
    candidateMessage = String(body?.candidateMessage || "").trim();

    turnCount =
      history.filter((h) => h.speaker === "candidate").length + (candidateMessage ? 1 : 0);

    if (!hasConfiguredGeminiKey()) {
      const template = buildTemplateTurnReply({
        role,
        level,
        companyStyle,
        resumeSummary,
        turnCount,
        candidateMessage,
      });
      return NextResponse.json({ ...template, mode: "template" });
    }

    const ai = getGeminiClient();

    const transcript = [
      ...history,
      ...(candidateMessage ? [{ speaker: "candidate" as const, text: candidateMessage }] : []),
    ]
      .map((m) => `${m.speaker === "interviewer" ? "Interviewer (Alex)" : "Candidate"}: ${m.text}`)
      .join("\n");

    const systemInstruction = `You are Alex Rivera, a warm, sharp Senior Engineering Manager conducting a live 1-on-1 video mock interview for a ${role} position (${level}, ${companyStyle} interview style).

SPEAKING STYLE RULES:
- Speak naturally as a real person on a Google Meet / Zoom call.
- Keep responses concise (2 to 4 spoken sentences max) so they sound natural when read aloud.
- Do NOT use markdown formatting, bullet lists, asterisks, or emojis in your spoken response.
- React genuinely to what the candidate just said before asking your next question.
- Ask ONE focused question or follow-up at a time.
- Progress naturally:
  - Turn 0 (Opening): Warm greeting, introduce yourself briefly, and ask the candidate to introduce themselves and highlight a project they are proud of.
  - Turns 1–2: Probe technical fundamentals, architecture decisions, or trade-offs relevant to ${role}.
  - Turns 3–4: Present a practical problem-solving, debugging, or system design scenario.
  - Turn 5+: Behavioral / collaboration / ownership question, or wrap up warmly if the candidate asks to conclude.
${resumeSummary ? `\nCandidate background/skills provided:\n${resumeSummary}` : ""}`;

    const prompt =
      turnCount === 0
        ? "Start the live mock interview now with your natural opening greeting and first question."
        : `Here is the live interview transcript so far:\n\n${transcript}\n\nRespond naturally as Alex (the interviewer) to the candidate's latest answer and continue the interview.`;

    const response = await withGeminiRetry(() =>
      ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction,
        },
      })
    );

    const reply =
      (response.text || "").trim() ||
      "Thanks for sharing that. Could you walk me through a challenging technical problem you solved recently?";

    return NextResponse.json({
      reply,
      stage: getInterviewStage(turnCount),
      mode: "live",
    });
  } catch (err) {
    if (isApiKeyRelatedError(err)) {
      const template = buildTemplateTurnReply({
        role,
        level,
        companyStyle,
        resumeSummary,
        turnCount,
        candidateMessage,
      });
      return NextResponse.json({ ...template, mode: "template" });
    }
    const formatted = formatGeminiError(err);
    return NextResponse.json(
      { error: formatted.error, code: formatted.code },
      { status: formatted.status }
    );
  }
}
