export interface InterviewTurnItem {
  speaker: "interviewer" | "candidate";
  text: string;
}

export function getInterviewStage(turnCount: number): string {
  if (turnCount === 0) return "Opening";
  if (turnCount <= 2) return "Core Technical";
  if (turnCount <= 4) return "Problem Solving";
  return "Behavioral & Wrap-up";
}

export function buildTemplateTurnReply(params: {
  role: string;
  level: string;
  companyStyle: string;
  resumeSummary?: string;
  turnCount: number;
  candidateMessage?: string;
}): { reply: string; stage: string } {
  const { role, level, companyStyle, resumeSummary, turnCount, candidateMessage } = params;
  const stage = getInterviewStage(turnCount);

  if (turnCount === 0) {
    const contextNote = resumeSummary
      ? " I've looked over the background notes you shared, and I'm looking forward to hearing more."
      : "";
    return {
      stage,
      reply: `Hi, welcome to the call! I'm Alex Rivera, and I'll be conducting your ${role} mock interview in a ${companyStyle} style for the ${level} track.${contextNote} To get us started, could you briefly introduce yourself and walk me through one project you're most proud of building?`,
    };
  }

  const lower = (candidateMessage || "").toLowerCase();

  if (turnCount === 1) {
    if (role.toLowerCase().includes("frontend")) {
      return {
        stage,
        reply:
          "Thanks for walking through that, that gives me great context. Focusing on frontend architecture, how do you decide between lifting state up, using React Context, or reaching for an external state library when a page starts growing complex?",
      };
    }
    if (role.toLowerCase().includes("backend")) {
      return {
        stage,
        reply:
          "Appreciate the clear introduction! Let's dig into backend fundamentals: suppose one of your API endpoints suddenly slows down under traffic spikes—what are the first three metrics or database bottlenecks you would inspect, and how would you fix them?",
      };
    }
    if (role.toLowerCase().includes("data")) {
      return {
        stage,
        reply:
          "That sounds like a solid foundation. Jumping into ML fundamentals: when your model achieves high accuracy on training data but performs poorly on validation data, what concrete steps do you take to diagnose and reduce that overfitting?",
      };
    }
    if (role.toLowerCase().includes("hr")) {
      return {
        stage,
        reply:
          "Thank you for sharing your background so clearly. Tell me about a time when you disagreed with a teammate or had to adapt quickly after unexpected feedback—how did you handle the conversation and move the work forward?",
      };
    }
    return {
      stage,
      reply:
        "Thanks for sharing that! Let's dive into core technical fundamentals: in that project or stack, what was the trickiest bug or performance trade-off you ran into, and how did you design the fix?",
    };
  }

  if (turnCount === 2) {
    return {
      stage,
      reply:
        lower.length > 40
          ? "Good breakdown of the trade-offs there. Taking that one step deeper, how do you make sure your code stays reliable as edge cases grow—for example, handling invalid inputs, authentication boundaries, or automated tests?"
          : "Got it. Could you walk me through a concrete technical example of how you structure error handling and data validation so failures don't cascade to the end user?",
    };
  }

  if (turnCount === 3) {
    if (role.toLowerCase().includes("dsa")) {
      return {
        stage,
        reply:
          "Now let's tackle a problem-solving scenario. Suppose you're given an unsorted stream of integers and need to find the top K most frequent elements efficiently—how would you approach it, and what would the time and space complexity be?",
      };
    }
    return {
      stage,
      reply:
        "Now let's shift to a practical problem-solving scenario. Imagine you're asked to design a placement portal feature where 10,000 students submit applications simultaneously at a deadline—how would you design the flow so submissions stay fast and nothing gets dropped?",
    };
  }

  if (turnCount === 4) {
    return {
      stage,
      reply:
        "Nice thought process on scaling and reliability. If one downstream service—say email notifications or resume parsing—started timing out during peak load, how would you decouple it so the user's main action still succeeds cleanly?",
    };
  }

  if (turnCount === 5) {
    return {
      stage,
      reply:
        "That makes a lot of sense. Shifting to a behavioral question before we wrap up: tell me about a tight deadline or high-pressure sprint where you had to prioritize ruthlessly—what did you cut or communicate, and what was the outcome?",
    };
  }

  return {
    stage,
    reply:
      "Thank you for walking through that thoughtfully—we've covered introductions, core fundamentals, problem solving, and collaboration. Do you have any questions for me about the team or role, or feel free to click 'End & Evaluate' whenever you're ready to review your scorecard!",
  };
}

export function buildTemplateEvaluation(params: {
  role: string;
  level: string;
  companyStyle: string;
  history: InterviewTurnItem[];
}) {
  const { role, history } = params;
  const candidateTurns = history.filter((h) => h.speaker === "candidate");
  const totalWords = candidateTurns.reduce(
    (sum, t) => sum + t.text.trim().split(/\s+/).filter(Boolean).length,
    0
  );

  const depthBoost = Math.min(18, candidateTurns.length * 4 + Math.floor(totalWords / 35));
  const base = candidateTurns.length === 0 ? 62 : 70 + depthBoost;
  const overallScore = Math.min(94, Math.max(60, base));

  const technicalDepth = Math.min(95, overallScore + 2);
  const communication = Math.min(95, overallScore + (totalWords > 45 ? 4 : -2));
  const problemSolving = Math.min(94, overallScore - 1);
  const confidence = Math.min(95, overallScore + (candidateTurns.length >= 3 ? 3 : -3));

  const verdict =
    overallScore >= 82
      ? "Strong Hire Signal"
      : overallScore >= 72
      ? "Hire / Solid Readiness"
      : "Developing — Keep Practicing";

  return {
    overallScore,
    verdict,
    summary:
      candidateTurns.length > 0
        ? `You completed ${candidateTurns.length} interview response${
            candidateTurns.length > 1 ? "s" : ""
          } (${totalWords} words) for the ${role} track. Your communication stayed structured, and continuing to quantify impact and state time/space or architecture trade-offs upfront will raise your bar-raiser signal further.`
        : `Session preview completed for the ${role} track. Try speaking or typing 3–5 detailed responses across technical and behavioral stages to unlock full transcript-grounded feedback.`,
    metrics: {
      technicalDepth,
      communication,
      problemSolving,
      confidence,
    },
    strengths: [
      `Clear engagement with the ${role} interview flow and prompt structure.`,
      candidateTurns.length >= 2
        ? "Maintained composure across follow-up technical and scenario questions."
        : "Completed the live Meet workflow cleanly from greeting to wrap-up.",
      "Concise conversational pacing suited for 1-on-1 video interviews.",
    ],
    improvements: [
      "Include concrete metrics (latency reduced, users served, complexity bounds) in technical examples.",
      "Follow the STAR structure (Situation, Task, Action, Result) tightly on behavioral answers.",
      "Talk through edge cases and trade-offs out loud before settling on one design.",
    ],
    recommendedTopics: [
      `${role} Core Architecture & Trade-offs`,
      "Time & Space Complexity Walkthroughs",
      "STAR Behavioral Storytelling",
    ],
  };
}
