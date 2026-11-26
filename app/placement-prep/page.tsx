"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, Sparkles, ArrowRight, RotateCcw } from "lucide-react";

type PrepTab = "aptitude" | "companies" | "behavioral";

interface AptitudeQuestion {
  id: string;
  category: "Quantitative" | "Logical" | "Verbal & Data";
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const APTITUDE_QUESTIONS: AptitudeQuestion[] = [
  {
    id: "q1",
    category: "Quantitative",
    question:
      "A train 150 meters long passes a pole in 15 seconds and another train of the same length travelling in the opposite direction in 12 seconds. What is the speed of the second train?",
    options: ["36 km/hr", "45 km/hr", "54 km/hr", "60 km/hr"],
    correctIndex: 2,
    explanation:
      "Speed of 1st train = 150/15 = 10 m/s. Combined relative speed = (150+150)/12 = 25 m/s. So 2nd train speed = 25 - 10 = 15 m/s = 15 × (18/5) = 54 km/hr.",
  },
  {
    id: "q2",
    category: "Quantitative",
    question:
      "Two pipes A and B can fill a tank in 20 and 30 minutes respectively. If both pipes are opened together, after how many minutes should pipe B be closed so the tank is filled in 15 minutes total?",
    options: ["6 minutes", "7.5 minutes", "10 minutes", "12 minutes"],
    correctIndex: 1,
    explanation:
      "In 15 minutes, pipe A fills 15/20 = 3/4 of the tank. Pipe B needs to fill the remaining 1/4, which takes (1/4) × 30 = 7.5 minutes.",
  },
  {
    id: "q3",
    category: "Logical",
    question:
      "In a certain code language, PLACEMENT is written as QMBDFNFOU. How is INTERVIEW written in that code?",
    options: ["JOUFSWJFX", "JOUFSWJFY", "JOVFSWJFX", "KOUFSWJFX"],
    correctIndex: 0,
    explanation:
      "Each letter is shifted forward by +1 in the alphabet: I→J, N→O, T→U, E→F, R→S, V→W, I→J, E→F, W→X.",
  },
  {
    id: "q4",
    category: "Logical",
    question:
      "A candidate walks 10 m North, turns Right and walks 15 m, then turns Right and walks 10 m, and finally turns Left and walks 5 m. How far is the candidate from the starting point?",
    options: ["15 m", "20 m", "25 m", "30 m"],
    correctIndex: 1,
    explanation:
      "North 10 m and South 10 m cancel out vertically. Horizontally, the candidate moved 15 m East and then another 5 m East = 20 m East.",
  },
  {
    id: "q5",
    category: "Verbal & Data",
    question:
      "A placement batch has 120 students. 65% cleared Coding Round 1, and of those who cleared Round 1, 50% cleared the Technical Interview. How many students cleared the Technical Interview?",
    options: ["36", "39", "42", "45"],
    correctIndex: 1,
    explanation:
      "Students clearing Round 1 = 0.65 × 120 = 78. Students clearing Technical = 0.50 × 78 = 39.",
  },
  {
    id: "q6",
    category: "Quantitative",
    question:
      "How many 4-letter distinct passwords can be formed using the letters of the word CODE without repetition?",
    options: ["12", "16", "24", "64"],
    correctIndex: 2,
    explanation:
      "Since all 4 letters (C, O, D, E) are distinct and repetition is not allowed, total permutations = 4! = 24.",
  },
];

const COMPANY_TRACKS = [
  {
    id: "product",
    title: "Product & MAANG-Style Placements",
    focus: "DSA, Problem Solving, Low-Level Design & Behavioral Bar",
    accent: "#6366f1",
    checklist: [
      "Master Sliding Window, Two Pointers, Binary Search & Trees/Graphs",
      "Solve 75+ medium LeetCode-pattern problems with time/space analysis",
      "Prepare 2 deep-dive architecture stories from your own projects",
      "Practice System Design basics (Caching, Rate Limiting, DB Indexing)",
      "Complete 3 live AI Technical Mock Interviews before applying",
    ],
  },
  {
    id: "startup",
    title: "High-Growth Tech Startups",
    focus: "Full-Stack Execution, Product Ownership & Practical Debugging",
    accent: "#22d3ee",
    checklist: [
      "Build and deploy 2 end-to-end projects with real APIs & authentication",
      "Practice machine-coding rounds (React state, REST APIs, DB schemas)",
      "Know Git workflows, Docker basics, and clean error handling",
      "Tailor your 1-page ATS resume to highlight measurable product impact",
      "Rehearse ownership & fast-iteration answers in AI Mock Meet",
    ],
  },
  {
    id: "campus",
    title: "Campus & Enterprise Hiring Drives",
    focus: "Aptitude Speed, Core CS Subjects (OS, DBMS, CN) & HR Fit",
    accent: "#e879f9",
    checklist: [
      "Score 85%+ on timed Quantitative, Logical & Verbal aptitude rounds",
      "Revise OOPs, SQL Joins, Normalization, ACID properties & OS scheduling",
      "Write clean array/string programs in Python, Java, or C++ under 20 mins",
      "Prepare crisp answers for 'Tell me about yourself' & relocation/teamwork",
      "Verify resume formatting for campus ATS shortlisting",
    ],
  },
];

const HR_PROMPTS = [
  "Tell me about yourself and why you are excited about this role.",
  "Describe a difficult bug or project conflict and how you resolved it.",
  "Why should we hire you over other candidates with a similar GPA?",
  "Tell me about a time you failed or missed a deadline. What did you learn?",
];

const subscribeChecklist = (cb: () => void) => {
  window.addEventListener("prep-checklist-change", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("prep-checklist-change", cb);
    window.removeEventListener("storage", cb);
  };
};

const getChecklistSnapshot = () =>
  localStorage.getItem("learnexa_prep_checklist") || "{}";
const getServerChecklistSnapshot = () => "{}";

export default function PlacementPrepPage() {
  const [activeTab, setActiveTab] = useState<PrepTab>("aptitude");

  // Aptitude state
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  // Checklist persisted in localStorage
  const rawChecklist = useSyncExternalStore(
    subscribeChecklist,
    getChecklistSnapshot,
    getServerChecklistSnapshot
  );
  const checkedMap: Record<string, boolean> = (() => {
    try {
      return JSON.parse(rawChecklist);
    } catch {
      return {};
    }
  })();

  const toggleCheck = (key: string) => {
    const next = { ...checkedMap, [key]: !checkedMap[key] };
    localStorage.setItem("learnexa_prep_checklist", JSON.stringify(next));
    window.dispatchEvent(new Event("prep-checklist-change"));
  };

  // Behavioral STAR Lab state
  const [selectedHrPrompt, setSelectedHrPrompt] = useState(HR_PROMPTS[0]);
  const [starDraft, setStarDraft] = useState("");
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  const filteredQuestions =
    categoryFilter === "All"
      ? APTITUDE_QUESTIONS
      : APTITUDE_QUESTIONS.filter((q) => q.category === categoryFilter);

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = APTITUDE_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  const requestStarFeedback = async () => {
    if (!starDraft.trim() || feedbackLoading) return;
    setFeedbackLoading(true);
    setFeedbackError(null);
    setAiFeedback(null);

    try {
      const res = await fetch("/api/app/ai/askai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "chat",
          prompt: `Evaluate this student's placement HR interview answer using the STAR (Situation, Task, Action, Result) framework. Give a score out of 10, highlight what worked, and provide a tighter, stronger 4-sentence rewrite.\n\nQuestion: "${selectedHrPrompt}"\nCandidate Draft: "${starDraft}"`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || data?.message || "Failed to evaluate");
      setAiFeedback(data.text || "No feedback generated.");
    } catch (err) {
      setFeedbackError(
        err instanceof Error ? err.message : "Could not reach AI mentor"
      );
    } finally {
      setFeedbackLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#090721] text-slate-100 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
              End-to-End Placement Preparation
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Placement Prep Hub
            </h1>
            <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
              Practice quantitative aptitude assessments, track company-wise hiring checklists, and refine behavioral STAR answers with instant AI coaching.
            </p>
          </div>
          <Link
            href="/mock-interview"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Launch Live AI Mock Interview</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Segmented Tab Controls */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-white/[0.04] border border-white/10 w-fit mb-10">
          {(
            [
              { id: "aptitude", label: "Aptitude & Reasoning" },
              { id: "companies", label: "Company Hiring Tracks" },
              { id: "behavioral", label: "HR & STAR Answer Lab" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── TAB 1: APTITUDE PRACTICE ── */}
        {activeTab === "aptitude" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-4">
              <div className="flex flex-wrap items-center gap-2">
                {["All", "Quantitative", "Logical", "Verbal & Data"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      categoryFilter === cat
                        ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/40"
                        : "bg-white/[0.04] text-slate-400 border border-white/10 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 text-xs sm:text-sm">
                <span className="text-slate-300 tabular-nums">
                  Score:{" "}
                  <strong className="text-white">
                    {correctCount}/{APTITUDE_QUESTIONS.length}
                  </strong>{" "}
                  <span className="text-slate-500">({answeredCount} attempted)</span>
                </span>
                {answeredCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedAnswers({})}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredQuestions.map((q, idx) => {
                const chosen = selectedAnswers[q.id];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                        <span>
                          Question {idx + 1} · {q.category}
                        </span>
                        {isAnswered && (
                          <span
                            className={`inline-flex items-center gap-1 font-semibold ${
                              isCorrect ? "text-emerald-400" : "text-rose-400"
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                              </>
                            ) : (
                              <>
                                <XCircle className="w-3.5 h-3.5" /> Incorrect
                              </>
                            )}
                          </span>
                        )}
                      </div>

                      <p className="text-sm sm:text-base font-semibold text-slate-100 leading-relaxed">
                        {q.question}
                      </p>

                      <div className="mt-4 space-y-2.5">
                        {q.options.map((opt, oIdx) => {
                          let style =
                            "bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]";
                          if (isAnswered) {
                            if (oIdx === q.correctIndex) {
                              style =
                                "bg-emerald-500/15 border-emerald-400/50 text-emerald-200";
                            } else if (oIdx === chosen) {
                              style =
                                "bg-rose-500/15 border-rose-400/50 text-rose-200";
                            } else {
                              style =
                                "bg-white/[0.02] border-white/5 text-slate-500";
                            }
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setSelectedAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                              }
                              className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors ${style}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {isAnswered && (
                      <div className="rounded-xl bg-indigo-600/10 border border-indigo-400/25 p-3.5 text-xs text-slate-300 leading-relaxed">
                        <strong className="text-indigo-300">Explanation: </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── TAB 2: COMPANY PLACEMENT TRACKS ── */}
        {activeTab === "companies" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {COMPANY_TRACKS.map((track) => {
              const completed = track.checklist.filter(
                (_, i) => checkedMap[`${track.id}-${i}`]
              ).length;
              const pct = Math.round((completed / track.checklist.length) * 100);

              return (
                <div
                  key={track.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span className="font-semibold" style={{ color: track.accent }}>
                        {pct}% Complete
                      </span>
                      <span className="text-slate-400 tabular-nums">
                        {completed}/{track.checklist.length} done
                      </span>
                    </div>

                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-5">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, background: track.accent }}
                      />
                    </div>

                    <h2 className="text-lg font-bold text-white">{track.title}</h2>
                    <p className="text-xs text-slate-400 mt-1 mb-5">{track.focus}</p>

                    <div className="space-y-3">
                      {track.checklist.map((item, i) => {
                        const key = `${track.id}-${i}`;
                        const done = !!checkedMap[key];
                        return (
                          <label
                            key={key}
                            className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-slate-300 hover:text-white"
                          >
                            <input
                              type="checkbox"
                              checked={done}
                              onChange={() => toggleCheck(key)}
                              className="mt-0.5 rounded accent-indigo-500 w-4 h-4 shrink-0"
                            />
                            <span className={done ? "line-through text-slate-500" : ""}>
                              {item}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <Link
                    href="/mock-interview"
                    className="text-xs font-bold text-indigo-400 hover:text-indigo-300 pt-3 border-t border-white/10"
                  >
                    Practice this track in AI Meet →
                  </Link>
                </div>
              );
            })}
          </div>
        )}

        {/* ── TAB 3: HR & BEHAVIORAL STAR LAB ── */}
        {activeTab === "behavioral" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-3">
              <h2 className="text-base font-bold text-white mb-2">
                Select an HR Interview Prompt
              </h2>
              {HR_PROMPTS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setSelectedHrPrompt(p)}
                  className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm leading-relaxed transition-colors ${
                    selectedHrPrompt === p
                      ? "bg-indigo-600/20 border-indigo-400/50 text-white font-semibold"
                      : "bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.06]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-1">
                  Active Question
                </p>
                <h3 className="text-lg font-bold text-white">{selectedHrPrompt}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Structure your draft using Situation → Task → Action → Measurable Result.
                </p>
              </div>

              <textarea
                rows={6}
                value={starDraft}
                onChange={(e) => setStarDraft(e.target.value)}
                placeholder="Write your answer draft here…"
                className="w-full rounded-xl bg-[#0d0a29] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-400 resize-none"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={requestStarFeedback}
                  disabled={!starDraft.trim() || feedbackLoading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-sm font-bold transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{feedbackLoading ? "Evaluating Answer…" : "Evaluate with AI"}</span>
                </button>
                <Link
                  href="/mock-interview"
                  className="text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Or speak this live in AI Mock Meet →
                </Link>
              </div>

              {feedbackError && (
                <div className="rounded-xl bg-rose-500/15 border border-rose-400/30 px-4 py-3 text-xs text-rose-200">
                  {feedbackError}
                </div>
              )}

              {aiFeedback && (
                <div className="rounded-xl bg-indigo-600/10 border border-indigo-400/30 p-4 text-sm text-slate-200 whitespace-pre-line leading-relaxed">
                  {aiFeedback}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
