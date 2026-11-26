import Link from "next/link";
import { GraduationCap, Video, FileText, Compass, Target, Users } from "lucide-react";

const PILLARS = [
  {
    step: "01",
    title: "Structured Technical Foundations",
    description:
      "Master Data Structures, Python, Web Development, Cloud, DevOps, and AI/ML with curated video playlists, notes, and hands-on coding concepts.",
    icon: GraduationCap,
    href: "/Cources",
    cta: "Explore Courses",
  },
  {
    step: "02",
    title: "Role-Based Upskilling Roadmaps",
    description:
      "Follow clear week-by-week learning roadmaps tailored to Full-Stack, Backend, Data Science, and Campus Placement roles with progress tracking.",
    icon: Compass,
    href: "/roadmaps",
    cta: "View Roadmaps",
  },
  {
    step: "03",
    title: "Aptitude & Company Prep Drills",
    description:
      "Sharpen quantitative aptitude, logical reasoning, company-specific hiring patterns, and behavioral STAR answers in one dedicated workspace.",
    icon: Target,
    href: "/placement-prep",
    cta: "Open Prep Hub",
  },
  {
    step: "04",
    title: "ATS Resume Scoring & Rewriting",
    description:
      "Upload your resume PDF or DOCX and get instant ATS keyword analysis, bullet-point rewrites, and job-specific tailoring powered by AI.",
    icon: FileText,
    href: "/resume",
    cta: "Build Resume",
  },
  {
    step: "05",
    title: "Live AI Voice Mock Interviews",
    description:
      "Simulate real 1-on-1 technical and HR video interviews with a spoken AI interviewer and receive an actionable hiring-committee scorecard.",
    icon: Video,
    href: "/mock-interview",
    cta: "Start Mock Meet",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#090721] text-slate-100">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-3">
              About Learnexa
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight text-balance">
              Built to Take Students From First Line of Code to Offer Letter
            </h1>
            <p className="mt-5 text-base text-slate-300 leading-relaxed">
              Most learners struggle not because they lack effort, but because preparation is fragmented across scattered playlists, outdated PDFs, and zero real interview practice. Learnexa unifies skill-building, aptitude practice, ATS resume optimization, and spoken AI mock interviews in one coherent platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/mock-interview"
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-colors"
              >
                Try AI Mock Interview
              </Link>
              <Link
                href="/#pricing"
                className="px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-100 text-sm font-semibold transition-colors"
              >
                View Placement Plans
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d0a29] min-h-[300px]">
            <img
              src="/images/about-studio.jpg"
              alt="Students collaborating on placement preparation inside the Learnexa career studio"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090721]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-sm font-semibold text-white">
                End-to-End Placement &amp; Upskilling Ecosystem
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Designed for campus placements, off-campus drives, and early-career engineering switches.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="border-y border-white/10 bg-white/[0.02] py-14 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
              Final-Year Students
            </p>
            <h2 className="text-lg font-bold text-white">Campus Placement Readiness</h2>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Prepare for online assessments, DSA rounds, core CS subjects, and HR interviews with structured drills and live mock rounds.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
              Job Seekers &amp; Freshers
            </p>
            <h2 className="text-lg font-bold text-white">ATS Resumes That Pass Screeners</h2>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Eliminate guesswork by scoring your resume against real target job titles and rewriting weak project bullets before applying.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-fuchsia-400 mb-2">
              Upskilling Professionals
            </p>
            <h2 className="text-lg font-bold text-white">Guided Tech Stack Transitions</h2>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Follow focused roadmaps in Cloud, DevOps, Full-Stack, and AI/ML with 24/7 AI mentoring whenever you hit a roadblock.
            </p>
          </div>
        </div>
      </section>

      {/* 5-Stage End-to-End Pipeline */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
            How Learnexa Works
          </p>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Five Connected Stages to Your Next Role
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-indigo-400">
                      STAGE {item.step}
                    </span>
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  {item.cta} →
                </Link>
              </div>
            );
          })}

          <div className="rounded-2xl border border-indigo-400/30 bg-indigo-600/10 p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-cyan-300">
                  COMMUNITY
                </span>
                <Users className="w-5 h-5 text-indigo-300" />
              </div>
              <h3 className="text-lg font-bold text-white">Start Your Prep Plan Today</h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Start free or unlock unlimited live AI voice mock interviews and ATS resume rewrites with Pro Monthly (₹499) or Quarterly (₹1,299).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/#pricing"
                className="text-xs font-bold text-white hover:text-cyan-300 transition-colors"
              >
                Compare Pricing Plans →
              </Link>
              <Link
                href="/contact"
                className="text-xs font-bold text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                Contact Support →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
