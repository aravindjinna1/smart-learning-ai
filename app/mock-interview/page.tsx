"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  MessageSquare,
  Subtitles,
  Volume2,
  VolumeX,
  Send,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  ArrowRight,
  Clock,
} from "lucide-react";

type Phase = "lobby" | "meet" | "evaluating" | "report";

interface TranscriptEntry {
  speaker: "interviewer" | "candidate";
  text: string;
  timestamp: string;
}

interface EvaluationReport {
  overallScore: number;
  verdict: string;
  summary: string;
  metrics: {
    technicalDepth: number;
    communication: number;
    problemSolving: number;
    confidence: number;
  };
  strengths: string[];
  improvements: string[];
  recommendedTopics: string[];
}

const ROLES = [
  "Full-Stack Software Engineer",
  "Frontend Engineer (React & Next.js)",
  "Backend & System Design Engineer",
  "Data Science & ML Engineer",
  "DSA & Problem Solving Round",
  "HR & Behavioral Round",
];

const LEVELS = [
  "Fresher / Campus Placement",
  "1–3 Years Experience",
  "Senior Engineer (3+ Years)",
];

const COMPANY_STYLES = [
  "Product Tech Company",
  "High-Growth Startup",
  "Campus / Enterprise Drive",
];

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

export default function MockInterviewPage() {
  const [phase, setPhase] = useState<Phase>("lobby");

  // Setup options
  const [role, setRole] = useState(ROLES[0]);
  const [level, setLevel] = useState(LEVELS[0]);
  const [companyStyle, setCompanyStyle] = useState(COMPANY_STYLES[0]);
  const [resumeSummary, setResumeSummary] = useState("");

  // Media & device states
  const [cameraOn, setCameraOn] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [deviceNotice, setDeviceNotice] = useState<string | null>(null);

  // Live Meet state
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [stage, setStage] = useState("Opening");
  const [interviewerSpeaking, setInterviewerSpeaking] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [transcribing, setTranscribing] = useState(false);
  const [draftAnswer, setDraftAnswer] = useState("");
  const [liveSpeechPreview, setLiveSpeechPreview] = useState("");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [report, setReport] = useState<EvaluationReport | null>(null);

  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const lobbyVideoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);
  const speakerOnRef = useRef(speakerOn);

  useEffect(() => {
    speakerOnRef.current = speakerOn;
  }, [speakerOn]);

  const toggleSpeaker = () => {
    const next = !speakerOn;
    speakerOnRef.current = next;
    setSpeakerOn(next);
    if (!next) {
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setInterviewerSpeaking(false);
    }
  };

  // Call timer
  useEffect(() => {
    if (phase !== "meet") return;
    const id = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  // Auto-scroll transcript
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript, thinking]);

  // Attach local camera stream whenever video element mounts or camera toggles
  useEffect(() => {
    const attach = (el: HTMLVideoElement | null) => {
      if (el && streamRef.current) {
        el.srcObject = streamRef.current;
      }
    };
    if (cameraOn) {
      attach(lobbyVideoRef.current);
      attach(localVideoRef.current);
    }
  }, [cameraOn, phase]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const toggleCamera = async () => {
    setDeviceNotice(null);
    if (cameraOn) {
      if (streamRef.current) {
        streamRef.current.getVideoTracks().forEach((t) => t.stop());
      }
      setCameraOn(false);
      return;
    }

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setDeviceNotice("Camera API is unavailable in this browser context. You can continue with audio or text.");
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      setCameraOn(true);
      if (lobbyVideoRef.current) lobbyVideoRef.current.srcObject = stream;
      if (localVideoRef.current) localVideoRef.current.srcObject = stream;
    } catch {
      setDeviceNotice("Camera access was declined or unavailable. Continuing in audio/text interview mode.");
      setCameraOn(false);
    }
  };

  const speakViaBrowserVoice = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window && speakerOnRef.current) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.rate = 1.0;
        utter.onend = () => setInterviewerSpeaking(false);
        utter.onerror = () => setInterviewerSpeaking(false);
        window.speechSynthesis.speak(utter);
        return;
      } catch {
        // ignore
      }
    }
    setInterviewerSpeaking(false);
  };

  const playInterviewerVoice = async (text: string) => {
    if (!speakerOnRef.current) return;

    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      audioPlayerRef.current = null;
    }

    try {
      setInterviewerSpeaking(true);
      const res = await fetch("/api/interview/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, voiceName: "Charon" }),
      });

      if (!res.ok) {
        speakViaBrowserVoice(text);
        return;
      }

      const data = await res.json();
      if (!speakerOnRef.current) {
        setInterviewerSpeaking(false);
        return;
      }

      if (!data?.audioBase64) {
        speakViaBrowserVoice(text);
        return;
      }

      const audio = new Audio(`data:${data.mimeType || "audio/wav"};base64,${data.audioBase64}`);
      audioPlayerRef.current = audio;
      audio.onended = () => setInterviewerSpeaking(false);
      audio.onerror = () => speakViaBrowserVoice(text);
      await audio.play();
    } catch {
      speakViaBrowserVoice(text);
    }
  };

  const requestInterviewerTurn = async (
    historyToSend: TranscriptEntry[],
    candidateMessage?: string
  ) => {
    setThinking(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/interview/turn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          level,
          companyStyle,
          resumeSummary,
          history: historyToSend.map((h) => ({ speaker: h.speaker, text: h.text })),
          candidateMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Failed to reach AI interviewer");
      }

      const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const aiEntry: TranscriptEntry = {
        speaker: "interviewer",
        text: data.reply,
        timestamp: now,
      };
      if (data.stage) setStage(data.stage);
      setTranscript((prev) => [...prev, aiEntry]);
      setThinking(false);
      void playInterviewerVoice(data.reply);
    } catch (err) {
      setThinking(false);
      const msg = err instanceof Error ? err.message : "Could not connect to AI interviewer";
      setErrorMsg(msg);
    }
  };

  const startMeet = async () => {
    setTranscript([]);
    setElapsedSeconds(0);
    setReport(null);
    setErrorMsg(null);
    setPhase("meet");
    await requestInterviewerTurn([]);
  };

  const sendCandidateAnswer = async (answerText: string) => {
    const clean = answerText.trim();
    if (!clean || thinking || transcribing) return;

    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const entry: TranscriptEntry = {
      speaker: "candidate",
      text: clean,
      timestamp: now,
    };

    const nextHistory = [...transcript, entry];
    setTranscript(nextHistory);
    setDraftAnswer("");
    setLiveSpeechPreview("");

    await requestInterviewerTurn(transcript, clean);
  };

  const startVoiceAnswer = async () => {
    setErrorMsg(null);
    if (micActive) {
      // Stop recording / recognition
      setMicActive(false);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      return;
    }

    // Stop AI playback if currently speaking
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      setInterviewerSpeaking(false);
    }

    // Try Web Speech API first for live preview alongside MediaRecorder
    type SpeechRecCtor = new () => {
      continuous: boolean;
      interimResults: boolean;
      lang: string;
      onresult: (event: { results: ArrayLike<{ 0: { transcript: string } }> }) => void;
      onerror: () => void;
      onend: () => void;
      start: () => void;
      stop: () => void;
    };

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecCtor;
      webkitSpeechRecognition?: SpeechRecCtor;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    let liveCaptured = "";

    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = "en-US";
        rec.onresult = (event) => {
          let combined = "";
          for (let i = 0; i < event.results.length; i++) {
            combined += event.results[i][0].transcript + " ";
          }
          liveCaptured = combined.trim();
          setLiveSpeechPreview(liveCaptured);
        };
        rec.onerror = () => {
          // MediaRecorder handles transcription fallback
        };
        rec.start();
        recognitionRef.current = rec;
      } catch {
        // fallback to MediaRecorder only
      }
    }

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setErrorMsg("Microphone access is not supported in this browser. Use the response box to type your answer.");
        return;
      }
      const micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(micStream);
      audioChunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
      };

      recorder.onstop = async () => {
        micStream.getTracks().forEach((t) => t.stop());
        if (recognitionRef.current) {
          try {
            recognitionRef.current.stop();
          } catch {
            // ignore
          }
          recognitionRef.current = null;
        }

        if (liveCaptured.trim()) {
          await sendCandidateAnswer(liveCaptured);
          return;
        }

        const blob = new Blob(audioChunksRef.current, { type: recorder.mimeType || "audio/webm" });
        if (blob.size < 500) return;

        setTranscribing(true);
        try {
          const fd = new FormData();
          fd.append("audio", blob, "answer.webm");
          const res = await fetch("/api/interview/transcribe", {
            method: "POST",
            body: fd,
          });
          const data = await res.json();
          setTranscribing(false);
          if (res.ok && data?.transcript) {
            await sendCandidateAnswer(data.transcript);
          } else if (data?.mode === "template") {
            setLiveSpeechPreview("");
            setDeviceNotice("Live voice transcription requires Chrome speech recognition or an API key—type your answer anytime in the response box.");
          } else {
            setErrorMsg(data?.error || "Could not transcribe voice answer. You can type your response below.");
          }
        } catch {
          setTranscribing(false);
          setErrorMsg("Voice transcription failed. You can type your response below.");
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setMicActive(true);
    } catch {
      setMicActive(false);
      setErrorMsg("Microphone permission denied or unavailable. Please type your answer in the Meet chat panel.");
    }
  };

  const endInterview = async () => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setInterviewerSpeaking(false);
    if (micActive && mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
      setMicActive(false);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      setCameraOn(false);
    }

    setPhase("evaluating");
    setErrorMsg(null);

    try {
      const res = await fetch("/api/interview/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          level,
          companyStyle,
          history: transcript.map((t) => ({ speaker: t.speaker, text: t.text })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Evaluation failed");
      setReport(data);
      setPhase("report");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not generate report");
      setPhase("report");
    }
  };

  const latestAiCaption =
    [...transcript].reverse().find((t) => t.speaker === "interviewer")?.text || "";

  return (
    <main className="min-h-screen bg-[#090721] text-slate-100">
      {/* ── PHASE 1: PRE-JOIN MEET LOBBY ── */}
      {phase === "lobby" && (
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
              Live AI Interview Studio
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
              1-on-1 AI Mock Interview Meet
            </h1>
            <p className="mt-3 text-slate-400 text-base max-w-2xl leading-relaxed">
              Practice in a realistic video-call environment with Alex Rivera, an AI senior engineering interviewer who speaks out loud, reacts to your answers, probes follow-ups, and grades your placement readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Camera / Meet Preview */}
            <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div>
                <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#0e0b2e] border border-white/10 flex items-center justify-center">
                  {cameraOn ? (
                    <video
                      ref={lobbyVideoRef}
                      autoPlay
                      muted
                      playsInline
                      className="w-full h-full object-cover scale-x-[-1]"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-center px-6">
                      <img
                        src="/images/interviewer.jpg"
                        alt="AI Interviewer Alex Rivera"
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-full object-cover border-2 border-indigo-400/50 mb-3"
                      />
                      <p className="text-sm font-semibold text-slate-200">
                        Alex Rivera is ready in the interview room
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Turn on your camera below to preview video, or join directly in voice/text mode.
                      </p>
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-sm text-xs font-medium text-slate-200">
                    {cameraOn ? "Camera Preview Active" : "Camera Off"}
                  </div>
                </div>

                {deviceNotice && (
                  <div className="mt-4 rounded-xl bg-amber-500/10 border border-amber-400/30 px-4 py-2.5 text-xs text-amber-200">
                    {deviceNotice}
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleCamera}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                      cameraOn
                        ? "bg-indigo-600/20 border-indigo-400/40 text-indigo-200"
                        : "bg-white/[0.05] border-white/10 text-slate-300 hover:bg-white/[0.1]"
                    }`}
                  >
                    {cameraOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                    {cameraOn ? "Camera On" : "Enable Camera"}
                  </button>

                  <button
                    type="button"
                    onClick={toggleSpeaker}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                      speakerOn
                        ? "bg-white/[0.06] border-white/15 text-slate-200"
                        : "bg-rose-500/15 border-rose-400/30 text-rose-200"
                    }`}
                  >
                    {speakerOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    {speakerOn ? "AI Voice On" : "AI Voice Muted"}
                  </button>
                </div>

                <span className="text-xs text-slate-400">Supports Mic Voice + Live Chat</span>
              </div>
            </div>

            {/* Right: Interview Configuration */}
            <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Target Interview Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full rounded-xl bg-[#0d0a2b] border border-white/15 px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-indigo-400"
                  >
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Experience Level
                    </label>
                    <select
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      className="w-full rounded-xl bg-[#0d0a2b] border border-white/15 px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-indigo-400"
                    >
                      {LEVELS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Company Style
                    </label>
                    <select
                      value={companyStyle}
                      onChange={(e) => setCompanyStyle(e.target.value)}
                      className="w-full rounded-xl bg-[#0d0a2b] border border-white/15 px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-indigo-400"
                    >
                      {COMPANY_STYLES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Skills or Project Highlights (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={resumeSummary}
                    onChange={(e) => setResumeSummary(e.target.value)}
                    placeholder="e.g., Built an e-commerce app with React, Node.js, PostgreSQL. Preparing for campus placements."
                    className="w-full rounded-xl bg-[#0d0a2b] border border-white/15 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-400 resize-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={startMeet}
                className="w-full py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-950/50"
              >
                <span>Join Live AI Interview Meet</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── PHASE 2: LIVE MEET EXPERIENCE ── */}
      {phase === "meet" && (
        <div className="flex flex-col min-h-[calc(100vh-73px)] bg-[#07051a]">
          {/* Meet Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-3.5 border-b border-white/10 bg-[#0b0826]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse shrink-0" />
              <div className="min-w-0">
                <h1 className="text-sm font-bold text-white truncate">
                  Learnexa Meet · {role}
                </h1>
                <p className="text-xs text-slate-400 truncate">
                  {companyStyle} · Stage: {stage}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-300 font-mono tabular-nums">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.05] border border-white/10">
                <Clock className="w-3.5 h-3.5 text-indigo-400" />
                {formatDuration(elapsedSeconds)}
              </span>
            </div>
          </div>

          {errorMsg && (
            <div className="mx-6 mt-3 rounded-xl bg-rose-500/15 border border-rose-400/30 px-4 py-2.5 text-xs text-rose-200 flex items-center justify-between gap-3">
              <span>{errorMsg}</span>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => void requestInterviewerTurn(transcript)}
                  disabled={thinking}
                  className="px-2.5 py-1 rounded-lg bg-rose-500/25 hover:bg-rose-500/40 text-white font-semibold transition-colors"
                >
                  Retry
                </button>
                <button type="button" onClick={() => setErrorMsg(null)} className="font-bold">
                  ✕
                </button>
              </div>
            </div>
          )}

          {/* Main Stage + Transcript Drawer */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 sm:p-6">
            {/* Video Stage */}
            <div
              className={`${
                sidebarOpen ? "lg:col-span-8" : "lg:col-span-12"
              } relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d0a29] min-h-[420px] sm:min-h-[520px] flex items-center justify-center`}
            >
              {/* AI Interviewer Feed */}
              <img
                src="/images/interviewer.jpg"
                alt="Alex Rivera — AI Interviewer"
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                  interviewerSpeaking ? "scale-[1.015]" : "scale-100"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/30" />

              {/* Top-left Interviewer Nameplate & Speaking Indicator */}
              <div className="absolute top-4 left-4 flex items-center gap-3 px-3.5 py-2 rounded-xl bg-black/65 backdrop-blur-md border border-white/10">
                <div className="flex items-end gap-0.5 h-4">
                  <span
                    className={`w-1 rounded-full bg-indigo-400 transition-all ${
                      interviewerSpeaking ? "h-4 animate-pulse" : "h-1.5"
                    }`}
                  />
                  <span
                    className={`w-1 rounded-full bg-cyan-400 transition-all ${
                      interviewerSpeaking ? "h-3 animate-pulse" : "h-1"
                    }`}
                  />
                  <span
                    className={`w-1 rounded-full bg-indigo-400 transition-all ${
                      interviewerSpeaking ? "h-4 animate-pulse" : "h-1.5"
                    }`}
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-none">
                    Alex Rivera (AI Interviewer)
                  </p>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    {thinking
                      ? "Reviewing your answer…"
                      : interviewerSpeaking
                      ? "Speaking…"
                      : micActive
                      ? "Listening to you…"
                      : "Waiting for your response"}
                  </p>
                </div>
              </div>

              {/* Candidate Self-View Tile (PiP) */}
              <div className="absolute top-4 right-4 w-36 sm:w-48 aspect-video rounded-xl overflow-hidden border border-white/20 bg-[#131036] shadow-2xl flex items-center justify-center">
                {cameraOn ? (
                  <video
                    ref={localVideoRef}
                    autoPlay
                    muted
                    playsInline
                    className="w-full h-full object-cover scale-x-[-1]"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-2">
                    <div className="w-9 h-9 rounded-full bg-indigo-600/40 border border-indigo-400/50 flex items-center justify-center text-xs font-bold text-white">
                      YOU
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1">Camera Off</span>
                  </div>
                )}
                <span className="absolute bottom-1.5 left-2 text-[10px] font-semibold text-white/90 bg-black/60 px-1.5 py-0.5 rounded">
                  You
                </span>
              </div>

              {/* Live Captions Overlay */}
              {captionsOn && (latestAiCaption || liveSpeechPreview) && (
                <div className="absolute bottom-5 left-4 right-4 sm:left-12 sm:right-12 flex justify-center pointer-events-none">
                  <div className="max-w-2xl rounded-xl bg-black/75 backdrop-blur-md border border-white/10 px-5 py-3 text-center">
                    <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                      {micActive && liveSpeechPreview ? (
                        <>
                          <span className="text-cyan-300 font-semibold">You: </span>
                          {liveSpeechPreview}
                        </>
                      ) : (
                        <>
                          <span className="text-indigo-300 font-semibold">Alex: </span>
                          {latestAiCaption}
                        </>
                      )}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar: Live Transcript & Response Input */}
            {sidebarOpen && (
              <div className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#0d0a29] flex flex-col h-[520px]">
                <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Interview Transcript &amp; Answer Box
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {transcript.length} turns
                  </span>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {transcript.map((item, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl p-3 text-xs sm:text-sm leading-relaxed ${
                        item.speaker === "interviewer"
                          ? "bg-white/[0.05] border border-white/10 text-slate-200"
                          : "bg-indigo-600/25 border border-indigo-400/30 text-indigo-100 ml-6"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400 mb-1">
                        <span>
                          {item.speaker === "interviewer" ? "Alex Rivera" : "You"}
                        </span>
                        <span>{item.timestamp}</span>
                      </div>
                      <p>{item.text}</p>
                    </div>
                  ))}

                  {thinking && (
                    <div className="rounded-xl p-3 bg-white/[0.04] border border-white/10 text-xs text-slate-400">
                      Alex is thinking about your answer…
                    </div>
                  )}
                  {transcribing && (
                    <div className="rounded-xl p-3 bg-cyan-500/10 border border-cyan-400/30 text-xs text-cyan-200">
                      Transcribing your spoken answer…
                    </div>
                  )}
                  <div ref={transcriptEndRef} />
                </div>

                {/* Quick Text / Code Response Input */}
                <div className="p-3 border-t border-white/10 bg-[#090720]">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void sendCandidateAnswer(draftAnswer);
                    }}
                    className="flex items-end gap-2"
                  >
                    <textarea
                      rows={2}
                      value={draftAnswer}
                      onChange={(e) => setDraftAnswer(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          void sendCandidateAnswer(draftAnswer);
                        }
                      }}
                      placeholder="Type an answer or code snippet (or click Speak below)…"
                      className="flex-1 rounded-xl bg-white/[0.05] border border-white/10 px-3 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-400 resize-none"
                    />
                    <button
                      type="submit"
                      disabled={!draftAnswer.trim() || thinking || transcribing}
                      aria-label="Send answer"
                      className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white transition-colors shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>

          {/* Meet Bottom Control Bar */}
          <div className="px-6 py-4 border-t border-white/10 bg-[#0b0826] flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={startVoiceAnswer}
              disabled={thinking || transcribing}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition-all ${
                micActive
                  ? "bg-rose-600 hover:bg-rose-500 text-white shadow-[0_0_24px_rgba(225,29,72,0.45)]"
                  : "bg-indigo-600 hover:bg-indigo-500 text-white"
              } disabled:opacity-40`}
            >
              {micActive ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{micActive ? "Stop & Send Voice" : "Speak Answer"}</span>
            </button>

            <button
              type="button"
              onClick={toggleCamera}
              aria-label={cameraOn ? "Turn camera off" : "Turn camera on"}
              className={`p-3 rounded-full border transition-colors ${
                cameraOn
                  ? "bg-white/10 border-white/20 text-white"
                  : "bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10"
              }`}
            >
              {cameraOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={toggleSpeaker}
              aria-label={speakerOn ? "Mute interviewer audio" : "Unmute interviewer audio"}
              className={`p-3 rounded-full border transition-colors ${
                speakerOn
                  ? "bg-white/10 border-white/20 text-white"
                  : "bg-rose-500/20 border-rose-400/40 text-rose-200"
              }`}
            >
              {speakerOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setCaptionsOn(!captionsOn)}
              aria-label="Toggle live captions"
              className={`p-3 rounded-full border transition-colors ${
                captionsOn
                  ? "bg-indigo-600/25 border-indigo-400/40 text-indigo-200"
                  : "bg-white/[0.04] border-white/10 text-slate-300"
              }`}
            >
              <Subtitles className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle transcript panel"
              className={`p-3 rounded-full border transition-colors ${
                sidebarOpen
                  ? "bg-indigo-600/25 border-indigo-400/40 text-indigo-200"
                  : "bg-white/[0.04] border-white/10 text-slate-300"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={endInterview}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-bold transition-colors ml-2"
            >
              <PhoneOff className="w-4 h-4" />
              <span>End &amp; Evaluate</span>
            </button>
          </div>
        </div>
      )}

      {/* ── PHASE 3: EVALUATING ── */}
      {phase === "evaluating" && (
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-400/40 flex items-center justify-center mb-5">
            <Sparkles className="w-7 h-7 text-indigo-400 animate-pulse" />
          </div>
          <h2 className="text-2xl font-extrabold text-white">
            Generating Your Placement Interview Report…
          </h2>
          <p className="text-sm text-slate-400 mt-2 max-w-md">
            Evaluating technical accuracy, clarity, problem-solving structure, and communication from your live interview session.
          </p>
        </div>
      )}

      {/* ── PHASE 4: EVALUATION REPORT ── */}
      {phase === "report" && (
        <div className="max-w-5xl mx-auto px-6 py-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Mock Interview Scorecard
              </p>
              <h1 className="text-3xl font-extrabold text-white mt-1">{role}</h1>
              <p className="text-xs text-slate-400 mt-1">
                {level} · {companyStyle} · Duration {formatDuration(elapsedSeconds)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPhase("lobby")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>New Mock Interview</span>
            </button>
          </div>

          {errorMsg && (
            <div className="mb-6 rounded-xl bg-rose-500/15 border border-rose-400/30 px-4 py-3 text-sm text-rose-200">
              {errorMsg}
            </div>
          )}

          {report && (
            <div className="space-y-6">
              {/* Top Score & Verdict */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-indigo-400/30 bg-indigo-600/10 p-6 flex flex-col justify-center">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    Overall Readiness
                  </span>
                  <div className="text-5xl font-extrabold text-white mt-2 tabular-nums">
                    {report.overallScore}
                    <span className="text-lg text-slate-400 font-semibold">/100</span>
                  </div>
                  <p className="text-sm font-bold text-cyan-300 mt-2">{report.verdict}</p>
                </div>

                <div className="md:col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3">
                    Committee Summary
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">{report.summary}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5 pt-4 border-t border-white/10">
                    {[
                      { label: "Technical", val: report.metrics.technicalDepth },
                      { label: "Communication", val: report.metrics.communication },
                      { label: "Problem Solving", val: report.metrics.problemSolving },
                      { label: "Confidence", val: report.metrics.confidence },
                    ].map((m) => (
                      <div key={m.label}>
                        <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                          <span>{m.label}</span>
                          <span className="font-bold text-white tabular-nums">{m.val}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                            style={{ width: `${Math.min(100, Math.max(0, m.val))}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Strengths & Improvements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <h3 className="text-sm font-bold text-emerald-300 flex items-center gap-2 mb-4">
                    <CheckCircle2 className="w-4 h-4" />
                    Key Strengths
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    {report.strengths.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span className="text-emerald-400 mt-1">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2 mb-4">
                    <AlertCircle className="w-4 h-4" />
                    Areas to Improve
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    {report.improvements.map((imp) => (
                      <li key={imp} className="flex items-start gap-2">
                        <span className="text-amber-400 mt-1">•</span>
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recommended Next Steps */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-white mb-2">
                    Recommended Focus Topics
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">
                    {report.recommendedTopics.join(" · ")}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/placement-prep"
                    className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white"
                  >
                    Placement Prep Hub
                  </Link>
                  <Link
                    href="/Cources"
                    className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white"
                  >
                    Study Courses →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
