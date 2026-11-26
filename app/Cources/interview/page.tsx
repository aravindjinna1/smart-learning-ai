import Link from "next/link";
import { Video, Target, FileCheck2, MessageSquareText, Compass, ArrowRight, CheckCircle2 } from "lucide-react";

const INTERVIEW_ROUNDS = [
  {
    round: "Round 01",
    title: "Online Assessment & Quantitative Aptitude",
    duration: "45–60 mins",
    topics: [
      "Time, Speed, Distance, Percentages & Probability",
      "Logical Puzzles, Seating Arrangement & Syllogisms",
      "SQL Queries, Output Tracing & OOPs MCQs",
    ],
    href: "/placement-prep",
    cta: "Practice Aptitude Quiz",
  },
  {
    round: "Round 02",
    title: "DSA & Live Problem-Solving Round",
    duration: "45 mins",
    topics: [
      "Arrays, Sliding Window, Two Pointers & Hashing",
      "Trees, Graphs, BFS/DFS & Dynamic Programming",
      "Explaining Time/Space Complexity clearly out loud",
    ],
    href: "/Cources/dsa",
    cta: "Open DSA Track",
  },
  {
    round: "Round 03",
    title: "Core CS, Projects & System Design",
    duration: "45 mins",
    topics: [
      "OS (Deadlocks, Scheduling), DBMS (Normalization, Indexing), CN (TCP/HTTP)",
      "Deep-dive walkthrough of your resume projects & architecture trade-offs",
      "API design, caching, database scaling & authentication flows",
    ],
    href: "/mock-interview",
    cta: "Simulate Technical Round",
  },
  {
    round: "Round 04",
    title: "HR & Behavioral STAR Interview",
    duration: "30 mins",
    topics: [
      "Situation–Task–Action–Result storytelling for conflict & leadership",
      "Why this company, strengths/weaknesses & salary expectations",
      "Asking thoughtful closing questions to the hiring manager",
    ],
    href: "/placement-prep",
    cta: "Open STAR Answer Lab",
  },
];

export default function InterviewPrepCoursePage() {
  return (
    <main className="min-h-screen bg-[#090721] text-slate-100 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link
            href="/Cources"
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            ← Back to Courses
          </Link>
        </div>

        <header className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-pink-400 mb-2">
            End-to-End Interview Track
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Technical &amp; HR Interview Preparation
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            Walk through every hiring stage—from online aptitude screening to live 1-on-1 AI voice mock interviews and HR behavioral storytelling.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/mock-interview"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-colors"
            >
              <Video className="w-4 h-4" />
              <span>Start Live AI Mock Interview</span>
            </Link>
            <Link
              href="/placement-prep"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-100 text-sm font-semibold transition-colors"
            >
              <Target className="w-4 h-4 text-cyan-400" />
              <span>Open Placement Prep Hub</span>
            </Link>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {INTERVIEW_ROUNDS.map((item) => (
            <div
              key={item.round}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold mb-3">
                  <span className="font-mono text-pink-400">{item.round}</span>
                  <span className="text-slate-400">{item.duration}</span>
                </div>
                <h2 className="text-xl font-bold text-white">{item.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {item.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                <span>{item.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/resume"
            className="rounded-xl border border-white/10 bg-white/[0.03] hover:border-indigo-400/40 p-5 transition-colors"
          >
            <FileCheck2 className="w-5 h-5 text-amber-400 mb-3" />
            <h3 className="text-base font-bold text-white">ATS Resume Reviewer</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Ensure your resume clears automated screening before scheduling interviews.
            </p>
          </Link>

          <Link
            href="/Ask-ai"
            className="rounded-xl border border-white/10 bg-white/[0.03] hover:border-indigo-400/40 p-5 transition-colors"
          >
            <MessageSquareText className="w-5 h-5 text-cyan-400 mb-3" />
            <h3 className="text-base font-bold text-white">24/7 AI Doubt Mentor</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Ask follow-up coding, SQL, OS, or system design questions anytime.
            </p>
          </Link>

          <Link
            href="/roadmaps"
            className="rounded-xl border border-white/10 bg-white/[0.03] hover:border-indigo-400/40 p-5 transition-colors"
          >
            <Compass className="w-5 h-5 text-emerald-400 mb-3" />
            <h3 className="text-base font-bold text-white">Guided Roadmaps</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Track weekly placement milestones across Full-Stack, Backend, and Data roles.
            </p>
          </Link>
        </section>
      </div>
    </main>
  );
}
