"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FolderGit2 } from "lucide-react";

interface RoadmapTrack {
  id: string;
  role: string;
  duration: string;
  outcome: string;
  accent: string;
  courseLink: string;
  phases: {
    phase: string;
    weeks: string;
    topics: string[];
    project: string;
  }[];
}

const ROADMAPS: RoadmapTrack[] = [
  {
    id: "fullstack",
    role: "Full-Stack Software Engineer",
    duration: "12 Weeks",
    outcome: "Ready for product startups, SaaS teams, and SDE-1 campus interviews.",
    accent: "#6366f1",
    courseLink: "/Cources/web-dev",
    phases: [
      {
        phase: "01. Web & JavaScript Core",
        weeks: "Weeks 1–3",
        topics: [
          "Semantic HTML5, Responsive CSS Grid & Flexbox",
          "Modern ES6+, Closures, Promises, Async/Await & Fetch API",
          "Git branching, Pull Requests & Clean Commit Hygiene",
        ],
        project: "Build a responsive job-tracker board with local persistence",
      },
      {
        phase: "02. React, Next.js & TypeScript",
        weeks: "Weeks 4–7",
        topics: [
          "Component composition, hooks, state management & form validation",
          "TypeScript interfaces, generics & API contract typing",
          "Next.js App Router, SSR/CSR boundaries & dynamic routes",
        ],
        project: "Build a multi-page learning dashboard with dynamic filtering",
      },
      {
        phase: "03. Backend APIs, Databases & Auth",
        weeks: "Weeks 8–10",
        topics: [
          "RESTful APIs with Node/Express or Next.js Route Handlers",
          "Relational SQL & NoSQL modeling, indexing & query optimization",
          "JWT authentication, password hashing & input validation",
        ],
        project: "Deploy an end-to-end authenticated interview prep portal",
      },
      {
        phase: "04. Placement Sprints & Mock Interviews",
        weeks: "Weeks 11–12",
        topics: [
          "Top 50 Arrays, Strings, Trees & Sliding Window DSA problems",
          "ATS-friendly 1-page resume scoring & project bullet quantification",
          "3 full AI voice mock interviews (Technical + Behavioral)",
        ],
        project: "Final Placement Readiness Review & Resume Lock",
      },
    ],
  },
  {
    id: "dsa-sde",
    role: "DSA & Competitive Placement Track",
    duration: "10 Weeks",
    outcome: "Crack online coding assessments and technical DSA rounds.",
    accent: "#22d3ee",
    courseLink: "/Cources/dsa",
    phases: [
      {
        phase: "01. Complexity, Arrays & Strings",
        weeks: "Weeks 1–2",
        topics: [
          "Big-O Time & Space Complexity analysis",
          "Two Pointers, Sliding Window & Prefix Sums",
          "Hashing patterns & frequency maps",
        ],
        project: "Complete 25 curated Array & String timed problems",
      },
      {
        phase: "02. Recursion, Linked Lists & Stacks",
        weeks: "Weeks 3–5",
        topics: [
          "Recursion trees, Backtracking & Subset/Permutation patterns",
          "Fast/Slow pointers, Linked List reversal & cycle detection",
          "Monotonic Stack & Queue patterns",
        ],
        project: "Complete 25 curated Linear & Recursion problems",
      },
      {
        phase: "03. Trees, Graphs & Dynamic Programming",
        weeks: "Weeks 6–8",
        topics: [
          "BFS, DFS, Binary Search Trees & Lowest Common Ancestor",
          "Shortest paths, Topological Sort & Union-Find",
          "1D/2D Memoization, Knapsack & LIS DP patterns",
        ],
        project: "Complete 30 curated Tree, Graph & DP problems",
      },
      {
        phase: "04. Mock Assessments & Live Explanations",
        weeks: "Weeks 9–10",
        topics: [
          "Explain brute-force to optimal trade-offs out loud",
          "Core CS revision: OS, DBMS & Computer Networks",
          "Live AI DSA Mock Interview practice",
        ],
        project: "2 timed 60-minute assessment simulations + AI Mock Meet",
      },
    ],
  },
  {
    id: "aiml",
    role: "AI / ML & Data Science Track",
    duration: "12 Weeks",
    outcome: "Target Data Analyst, ML Engineer, and AI Developer roles.",
    accent: "#e879f9",
    courseLink: "/Cources/ai-ml",
    phases: [
      {
        phase: "01. Python, NumPy, Pandas & SQL",
        weeks: "Weeks 1–3",
        topics: [
          "Python data structures, list comprehensions & clean modules",
          "Data wrangling, missing values & joins in Pandas and SQL",
          "Exploratory Data Analysis & visual storytelling",
        ],
        project: "Analyze a real hiring dataset with an interactive report",
      },
      {
        phase: "02. Classical ML & Statistics",
        weeks: "Weeks 4–7",
        topics: [
          "Probability, hypothesis testing & evaluation metrics (F1, ROC-AUC)",
          "Linear/Logistic Regression, Trees, Random Forests & XGBoost",
          "Feature engineering & cross-validation pipelines in Scikit-learn",
        ],
        project: "Build an end-to-end salary & placement prediction model",
      },
      {
        phase: "03. Deep Learning & LLM Applications",
        weeks: "Weeks 8–10",
        topics: [
          "Neural networks, PyTorch fundamentals & Transformer concepts",
          "Prompt engineering, structured outputs & RAG architectures",
          "Deploying AI endpoints safely behind server-side APIs",
        ],
        project: "Build an AI document analyzer with structured JSON scoring",
      },
      {
        phase: "04. Portfolio & AI Mock Interviews",
        weeks: "Weeks 11–12",
        topics: [
          "ML system design & metric trade-off questions",
          "Quantifying model impact on your ATS resume",
          "Live AI Data Science Mock Interview sessions",
        ],
        project: "Mock ML Round + ATS Resume Review",
      },
    ],
  },
];

const subscribeRoadmap = (cb: () => void) => {
  window.addEventListener("roadmap-progress-change", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("roadmap-progress-change", cb);
    window.removeEventListener("storage", cb);
  };
};

const getRoadmapSnapshot = () =>
  localStorage.getItem("learnexa_roadmap_progress") || "{}";
const getServerRoadmapSnapshot = () => "{}";

export default function RoadmapsPage() {
  const [selectedId, setSelectedId] = useState(ROADMAPS[0].id);

  const rawProgress = useSyncExternalStore(
    subscribeRoadmap,
    getRoadmapSnapshot,
    getServerRoadmapSnapshot
  );
  const progressMap: Record<string, boolean> = (() => {
    try {
      return JSON.parse(rawProgress);
    } catch {
      return {};
    }
  })();

  const toggleTopic = (key: string) => {
    const next = { ...progressMap, [key]: !progressMap[key] };
    localStorage.setItem("learnexa_roadmap_progress", JSON.stringify(next));
    window.dispatchEvent(new Event("roadmap-progress-change"));
  };

  const activeTrack = ROADMAPS.find((r) => r.id === selectedId) || ROADMAPS[0];
  const allTopicKeys = activeTrack.phases.flatMap((p, pIdx) =>
    p.topics.map((_, tIdx) => `${activeTrack.id}-${pIdx}-${tIdx}`)
  );
  const doneCount = allTopicKeys.filter((k) => progressMap[k]).length;
  const pct = Math.round((doneCount / allTopicKeys.length) * 100);

  return (
    <main className="min-h-screen bg-[#090721] text-slate-100 px-6 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
            Upskilling &amp; Career Tracks
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Guided Career Roadmaps
          </h1>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            Pick a target role, check off milestones as you learn, build portfolio capstones, and validate your readiness in an AI Mock Interview.
          </p>
        </div>

        {/* Track Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {ROADMAPS.map((track) => {
            const selected = track.id === activeTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedId(track.id)}
                className={`text-left rounded-2xl p-5 border transition-all ${
                  selected
                    ? "bg-white/[0.07] border-indigo-400/60"
                    : "bg-white/[0.03] border-white/10 hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold" style={{ color: track.accent }}>
                    {track.duration}
                  </span>
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <h2 className="text-base font-bold text-white">{track.role}</h2>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  {track.outcome}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Track Progress Summary */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-bold text-white">{activeTrack.role} Progress</span>
              <span className="text-slate-300 tabular-nums">
                {doneCount}/{allTopicKeys.length} milestones ({pct}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${pct}%`, background: activeTrack.accent }}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={activeTrack.courseLink}
              className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white"
            >
              Open Course Material
            </Link>
            <Link
              href="/mock-interview"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white"
            >
              <span>Test in AI Interview</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Phases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeTrack.phases.map((phase, pIdx) => (
            <div
              key={phase.phase}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="font-bold" style={{ color: activeTrack.accent }}>
                    {phase.weeks}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-slate-500" />
                </div>
                <h3 className="text-lg font-bold text-white mb-4">{phase.phase}</h3>

                <div className="space-y-3">
                  {phase.topics.map((topic, tIdx) => {
                    const key = `${activeTrack.id}-${pIdx}-${tIdx}`;
                    const checked = !!progressMap[key];
                    return (
                      <label
                        key={key}
                        className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-slate-300 hover:text-white"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleTopic(key)}
                          className="mt-0.5 w-4 h-4 rounded accent-indigo-500 shrink-0"
                        />
                        <span className={checked ? "line-through text-slate-500" : ""}>
                          {topic}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-start gap-2.5 text-xs text-slate-300">
                <FolderGit2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Milestone Project:</strong> {phase.project}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
