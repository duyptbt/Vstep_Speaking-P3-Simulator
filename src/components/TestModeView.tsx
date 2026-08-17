import React, { useState, useEffect, useRef } from "react";
import { QuestionSet, TestResult, RecordingChunk, AppTheme, AppLayout, MindMapNode } from "../types";
import { speakText, stopSpeaking } from "../utils/tts";
import { SpeechToTextEngine } from "../utils/audio";
import { THEMES } from "../utils/theme";
import { MindMapDiagram } from "./MindMapDiagram";
import {
  Clock,
  Mic,
  Volume2,
  CheckCircle2,
  AlertTriangle,
  Play,
  Sparkles,
  Edit3,
  FileText,
  Trash2,
  ArrowRight,
  ShieldAlert,
  Lightbulb,
  HelpCircle,
  Plus,
  Compass,
  Columns,
  Rows,
  Check
} from "lucide-react";

interface TestModeViewProps {
  questionSet: QuestionSet;
  onFinishTest: (result: TestResult) => void;
  currentTheme?: AppTheme;
  currentLayout?: AppLayout;
  onToggleLayout?: (layout: AppLayout) => void;
}

export const TestModeView: React.FC<TestModeViewProps> = ({
  questionSet,
  onFinishTest,
  currentTheme = "light",
  currentLayout = "split",
  onToggleLayout
}) => {
  const theme = THEMES[currentTheme] || THEMES.light;
  const isLight = theme.isLight;

  // Phase: "idle" | "prep" | "response" | "finished"
  const [phase, setPhase] = useState<"idle" | "prep" | "response" | "finished">("idle");
  const [prepTimeLeft, setPrepTimeLeft] = useState<number>(60); // 1 minute prep time = 60s
  const [responseTimeLeft, setResponseTimeLeft] = useState<number>(240); // 4 minutes response time = 240s
  const [userNotes, setUserNotes] = useState<string>("");
  const [liveTranscript, setLiveTranscript] = useState<string>("");
  const [micActive, setMicActive] = useState<boolean>(false);
  const [audioLevel, setAudioLevel] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [layoutMode, setLayoutMode] = useState<AppLayout>(currentLayout);

  // Audio Recording Refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const speechEngineRef = useRef<SpeechToTextEngine | null>(null);
  const timerIntervalRef = useRef<any>(null);
  const notesAreaRef = useRef<HTMLTextAreaElement | null>(null);

  const { question } = questionSet;

  // Sync layout mode with prop
  useEffect(() => {
    setLayoutMode(currentLayout);
  }, [currentLayout]);

  // Clean up timers & recording on unmount
  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      stopRecordingMedia();
      stopSpeaking();
    };
  }, []);

  // Timer Effect: 1-minute Prep (60s) -> Auto transition to 4-minute Response (240s)
  useEffect(() => {
    if (phase === "prep") {
      timerIntervalRef.current = setInterval(() => {
        setPrepTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current);
            // Automatic switch to 4-minute response timer & microphone recording!
            startResponsePhase();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (phase === "response") {
      timerIntervalRef.current = setInterval(() => {
        setResponseTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerIntervalRef.current);
            completeTestSession();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [phase]);

  // Start Prep Session (1 minute prep timer + note taking split view)
  const startPrepPhase = () => {
    setErrorMessage(null);
    setLiveTranscript("");
    setUserNotes("");
    setPrepTimeLeft(60);
    setResponseTimeLeft(240);
    audioChunksRef.current = [];
    setPhase("prep");

    // Speak initial situation intro to guide student
    speakText(`VSTEP Speaking Part 3. Topic Development. You have 1 minute to read the mind map and follow-up questions and prepare your notes.`);

    // Focus on notes editor after render
    setTimeout(() => {
      if (notesAreaRef.current) {
        notesAreaRef.current.focus();
      }
    }, 250);
  };

  // Start Response Phase (4 minutes response timer + microphone recording)
  const startResponsePhase = async () => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    stopSpeaking();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Setup Web Audio Analyser for VU Meter
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioContextRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      // Start VU meter animation loop
      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const updateLevel = () => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const average = sum / dataArray.length;
        setAudioLevel(Math.min(100, Math.round((average / 128) * 100)));
        animFrameRef.current = requestAnimationFrame(updateLevel);
      };
      updateLevel();

      // Setup MediaRecorder
      const mediaRecorder = new MediaRecorder(stream, { mimeType: getSupportedMimeType() });
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.start(500); // chunk every 500ms
      setMicActive(true);

      // Start Speech Recognition
      const engine = new SpeechToTextEngine((transcript) => {
        setLiveTranscript(transcript);
      });
      speechEngineRef.current = engine;
      engine.start();

      setPhase("response");

      // Notify candidate that 4-minute response timer started
      speakText("Prep time is up. Your 4-minute response timer has started. Speak your answer now.");
    } catch (err: any) {
      console.error("Microphone access failed:", err);
      setErrorMessage("Microphone access is required to record your speaking answer. Please grant microphone permission in your browser.");
      setPhase("idle");
    }
  };

  const getSupportedMimeType = () => {
    if (MediaRecorder.isTypeSupported("audio/webm;codecs=opus")) return "audio/webm;codecs=opus";
    if (MediaRecorder.isTypeSupported("audio/webm")) return "audio/webm";
    if (MediaRecorder.isTypeSupported("audio/mp4")) return "audio/mp4";
    if (MediaRecorder.isTypeSupported("audio/ogg")) return "audio/ogg";
    return "";
  };

  const stopRecordingMedia = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
    }
    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      audioContextRef.current.close();
    }
    if (speechEngineRef.current) {
      speechEngineRef.current.stop();
    }
    setMicActive(false);
  };

  // Complete Test Session
  const completeTestSession = () => {
    setPhase("finished");
    stopSpeaking();
    stopRecordingMedia();

    const capturedTranscript = speechEngineRef.current ? speechEngineRef.current.stop() : liveTranscript;

    const mimeType = mediaRecorderRef.current?.mimeType || "audio/webm";
    const combinedBlob = new Blob(audioChunksRef.current, { type: mimeType });
    const combinedUrl = URL.createObjectURL(combinedBlob);

    const recordingChunk: RecordingChunk = {
      questionId: question.id,
      blob: combinedBlob,
      url: combinedUrl,
      durationMs: (240 - responseTimeLeft) * 1000,
      timestamp: Date.now(),
      transcript: capturedTranscript || liveTranscript || "Candidate spoke Part 3 Topic Development response."
    };

    const result: TestResult = {
      setId: questionSet.id,
      setTitle: questionSet.title,
      mode: "test",
      prepDurationSeconds: 60 - prepTimeLeft,
      responseDurationSeconds: 240 - responseTimeLeft,
      totalDurationSeconds: (60 - prepTimeLeft) + (240 - responseTimeLeft),
      recordedAt: new Date().toLocaleString("vi-VN"),
      notesTaken: userNotes || "(No notes taken during prep time)",
      combinedAudioBlob: combinedBlob,
      combinedAudioUrl: combinedUrl,
      userTranscripts: {
        [question.id]: capturedTranscript || liveTranscript || "Recorded VSTEP Part 3 topic development response."
      },
      audioChunks: [recordingChunk]
    };

    onFinishTest(result);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Quick Note Inserter helper
  const insertTemplateToNotes = (snippet: string) => {
    setUserNotes((prev) => {
      const separator = prev.trim() ? "\n" : "";
      return prev + separator + snippet;
    });
    if (notesAreaRef.current) {
      notesAreaRef.current.focus();
    }
  };

  const handleMindMapNodeClick = (node: MindMapNode) => {
    setSelectedNodeId(node.id);
    const subText = node.subPoints && node.subPoints.length > 0 ? ` (${node.subPoints[0]})` : "";
    insertTemplateToNotes(`• ${node.title}${subText}`);
  };

  const toggleLayout = (newLayout: AppLayout) => {
    setLayoutMode(newLayout);
    if (onToggleLayout) onToggleLayout(newLayout);
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6">
      
      {/* 1. IDLE / START BANNER */}
      {phase === "idle" && (
        <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-3xl p-6 sm:p-12 text-center shadow-lg relative overflow-hidden transition-colors duration-200`}>
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-500" />

          <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner ${
            isLight
              ? "bg-amber-100/80 border border-amber-300 text-amber-700"
              : "bg-amber-500/10 border border-amber-500/30 text-amber-400"
          }`}>
            <Clock className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>

          <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${
            isLight
              ? "bg-amber-100 border border-amber-300 text-amber-800"
              : "bg-amber-500/10 border border-amber-500/30 text-amber-300"
          }`}>
            VSTEP Part 3 • Topic Development (Phát Triển Chủ Đề)
          </span>

          <h2 className={`text-2xl sm:text-4xl font-extrabold ${theme.textPrimary} mb-3 tracking-tight`}>
            VSTEP Speaking Part 3 Simulator
          </h2>

          <p className={`text-sm sm:text-base ${theme.textSecondary} max-w-2xl mx-auto mb-8 leading-relaxed`}>
            You will be given <strong>1 minute of Prep Time</strong> to read the mind map, brainstorm ideas, and take notes in the scratchpad. As soon as the 1-minute prep timer ends (or when you click <strong>"Start Response Now"</strong>), the <strong>4-minute Response Timer</strong> starts automatically along with live microphone recording.
          </p>

          {errorMessage && (
            <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-600 text-xs sm:text-sm flex items-center gap-2 max-w-lg mx-auto">
              <AlertTriangle className="w-5 h-5 flex-shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Test Structure Cards */}
          <div className={`${theme.subCardBg} border ${theme.subCardBorder} rounded-2xl p-6 max-w-2xl mx-auto mb-8 text-left space-y-4 shadow-xs`}>
            <div className={`flex items-center gap-2 font-bold text-sm uppercase tracking-wider ${isLight ? "text-amber-700" : "text-amber-400"}`}>
              <Sparkles className="w-4 h-4" />
              Official VSTEP Part 3 Timing & Rules
            </div>
            <div className={`text-xs sm:text-sm ${theme.textSecondary} space-y-3`}>
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-amber-500/20 text-amber-700 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5 border border-amber-400/40">
                  1
                </span>
                <p>
                  <strong>Timer 1 - Prep Time (1 Minute):</strong> Read the topic statement, explore the interactive mind map diagram, review the 3 follow-up questions, and type your outline in the scratchpad.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-rose-500/20 text-rose-700 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5 border border-rose-400/40">
                  2
                </span>
                <p>
                  <strong>Timer 2 - Response Time (4 Minutes):</strong> Activates automatically as soon as prep time ends. Live microphone recording begins. Speak your Topic Development (~2.5 mins) and answer all 3 Follow-up Questions (~1.5 mins).
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-indigo-500/20 text-indigo-700 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5 border border-indigo-400/40">
                  3
                </span>
                <p>
                  <strong>Flexible Layouts & Lighter Themes:</strong> Choose between Side-by-Side Split View or Stacked View, and switch between crisp light themes or comfortable dark palettes.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={startPrepPhase}
            className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white rounded-2xl font-bold text-base sm:text-lg shadow-lg shadow-amber-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3 mx-auto"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Start 1-Min Prep & Test Simulator</span>
          </button>
        </div>
      )}

      {/* 2. ACTIVE TEST SCREEN (PREP OR RESPONSE PHASE) */}
      {(phase === "prep" || phase === "response") && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* TOP CONTROL BAR: DUAL TIMERS, AUDIO METER & LAYOUT TOGGLE */}
          <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-4 sm:p-6 shadow-md flex flex-col md:flex-row items-center justify-between gap-4 transition-colors duration-200`}>
            
            {/* Timer Display */}
            <div className="flex items-center space-x-4">
              {phase === "prep" ? (
                <div className="flex items-center space-x-3">
                  <div className={`px-4 py-2 rounded-xl border font-mono text-2xl font-extrabold flex items-center gap-2 ${
                    prepTimeLeft <= 10
                      ? "bg-rose-500/20 border-rose-500 text-rose-600 animate-pulse"
                      : isLight
                      ? "bg-amber-100 border-amber-400 text-amber-800"
                      : "bg-amber-500/20 border-amber-500/40 text-amber-300"
                  }`}>
                    <Clock className={`w-6 h-6 ${isLight ? "text-amber-700" : "text-amber-400"}`} />
                    <span>{formatTime(prepTimeLeft)}</span>
                  </div>
                  <div>
                    <span className={`text-xs font-bold uppercase tracking-wider block ${isLight ? "text-amber-800" : "text-amber-400"}`}>
                      Timer 1: Prep Time (1 Min)
                    </span>
                    <span className={`text-[11px] ${theme.textMuted}`}>
                      {prepTimeLeft <= 10 ? "⚠️ Response Timer starting in seconds..." : "Reading mind map & taking notes"}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <div className={`px-4 py-2 rounded-xl font-mono text-2xl font-extrabold flex items-center gap-2 ${
                    isLight
                      ? "bg-rose-100 border border-rose-300 text-rose-800"
                      : "bg-rose-500/20 border border-rose-500/40 text-rose-300"
                  }`}>
                    <Clock className="w-6 h-6 text-rose-500 animate-spin" />
                    <span>{formatTime(responseTimeLeft)}</span>
                  </div>
                  <div>
                    <span className={`text-xs font-bold uppercase tracking-wider block ${isLight ? "text-rose-700" : "text-rose-400"}`}>
                      Timer 2: Response Time (4 Min)
                    </span>
                    <span className={`text-[11px] ${theme.textMuted}`}>Live speech recording active</span>
                  </div>
                </div>
              )}
            </div>

            {/* Middle Status / Audio Meter / Layout Switcher */}
            <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-start">
              
              {/* Layout Switcher (Split vs Stacked) */}
              <div className={`p-1 rounded-xl border flex items-center space-x-1 ${
                isLight ? "bg-slate-100 border-slate-200" : "bg-slate-800/80 border-slate-700/80"
              }`}>
                <button
                  onClick={() => toggleLayout("split")}
                  className={`p-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                    layoutMode === "split"
                      ? "bg-amber-600 text-white shadow-xs"
                      : isLight ? "text-slate-600 hover:text-slate-900" : "text-slate-300 hover:text-white"
                  }`}
                  title="Side-by-Side Split View"
                >
                  <Columns className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Split</span>
                </button>
                <button
                  onClick={() => toggleLayout("stacked")}
                  className={`p-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                    layoutMode === "stacked"
                      ? "bg-amber-600 text-white shadow-xs"
                      : isLight ? "text-slate-600 hover:text-slate-900" : "text-slate-300 hover:text-white"
                  }`}
                  title="Full-Width Stacked View"
                >
                  <Rows className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Stacked</span>
                </button>
              </div>

              {/* Status / Recording Meter */}
              {phase === "prep" ? (
                <div className={`flex items-center space-x-2 text-xs font-semibold px-3 py-1.5 rounded-xl border ${
                  isLight
                    ? "bg-amber-50 border-amber-200 text-amber-800"
                    : "bg-slate-800/80 border-slate-700 text-amber-300"
                }`}>
                  <Edit3 className="w-4 h-4 text-amber-600" />
                  <span className="hidden sm:inline">Prep Active - Type Notes Below</span>
                </div>
              ) : (
                <div className={`flex items-center space-x-3 px-3 py-1.5 rounded-xl border ${
                  isLight
                    ? "bg-rose-50 border-rose-200 text-rose-800"
                    : "bg-slate-800/80 border-slate-700 text-rose-300"
                }`}>
                  <div className="flex items-center space-x-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-600"></span>
                    </span>
                    <span className="text-xs font-bold">Recording</span>
                  </div>

                  {/* Audio Meter Visualizer */}
                  <div className="flex items-end gap-1 h-4 w-16">
                    {[...Array(6)].map((_, i) => {
                      const barHeight = Math.min(100, Math.max(20, (audioLevel * (i + 1)) / 3));
                      return (
                        <div
                          key={i}
                          className="w-1.5 rounded-t bg-rose-600 transition-all duration-75"
                          style={{ height: `${barHeight}%` }}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div>
              {phase === "prep" ? (
                <button
                  onClick={startResponsePhase}
                  className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-rose-600/30 transition flex items-center gap-2 w-full md:w-auto justify-center"
                >
                  <span>Start Response Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={completeTestSession}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/30 transition flex items-center gap-2 w-full md:w-auto justify-center"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Finish & View Summary</span>
                </button>
              )}
            </div>
          </div>

          {/* Time Progress Bar */}
          <div className={`w-full rounded-full h-2 overflow-hidden border ${isLight ? "bg-slate-200 border-slate-300" : "bg-slate-800 border-slate-700"}`}>
            {phase === "prep" ? (
              <div
                className="bg-amber-500 h-2 transition-all duration-1000"
                style={{ width: `${(prepTimeLeft / 60) * 100}%` }}
              />
            ) : (
              <div
                className="bg-rose-500 h-2 transition-all duration-1000"
                style={{ width: `${(responseTimeLeft / 240) * 100}%` }}
              />
            )}
          </div>

          {/* LAYOUT CONTAINER: SPLIT VIEW OR STACKED VIEW */}
          <div className={layoutMode === "split" ? "grid grid-cols-1 lg:grid-cols-2 gap-6" : "space-y-6"}>
            
            {/* COLUMN 1: TOPIC DEVELOPMENT, MIND MAP DIAGRAM & 3 FOLLOW-UP QUESTIONS */}
            <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-5 sm:p-7 shadow-md space-y-6 flex flex-col justify-between transition-colors duration-200`}>
              <div className="space-y-5">
                
                {/* Header */}
                <div className={`flex items-center justify-between border-b pb-3 ${isLight ? "border-slate-200" : "border-slate-800"}`}>
                  <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isLight ? "text-amber-800" : "text-amber-400"}`}>
                    <Compass className="w-4 h-4" />
                    {question.partTitle || "PART 3: TOPIC DEVELOPMENT (5')"}
                  </span>
                  <button
                    onClick={() => speakText(`Topic: ${question.topic}. Follow up questions: ${question.followUpQuestions.map(q => q.question).join(". ")}`)}
                    className={`p-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1 border ${
                      isLight
                        ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                        : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
                    }`}
                    title="Listen to Topic & Questions"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                    <span className="hidden sm:inline">Listen</span>
                  </button>
                </div>

                {/* Topic Statement Box */}
                <div className={`rounded-xl p-4 sm:p-5 border ${
                  isLight
                    ? "bg-amber-50/70 border-amber-200 text-slate-900"
                    : "bg-slate-800/80 border-slate-700/80 text-white"
                }`}>
                  <span className={`text-[10px] font-bold uppercase tracking-wider block mb-1 ${isLight ? "text-amber-800" : "text-amber-400"}`}>
                    Main Topic Statement
                  </span>
                  <h3 className={`text-sm sm:text-base font-bold leading-relaxed ${isLight ? "text-slate-900" : "text-white"}`}>
                    "{question.topic}"
                  </h3>
                </div>

                {/* Mind Map Interactive Visual Component */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-700" : "text-slate-400"}`}>
                      Mind Map Ideas (Click any idea to add to scratchpad):
                    </span>
                  </div>

                  <MindMapDiagram
                    centralIdea={question.centralIdea}
                    nodes={question.mindMapNodes}
                    selectedNodeId={selectedNodeId}
                    onSelectNode={handleMindMapNodeClick}
                    interactive={true}
                    currentTheme={currentTheme}
                  />
                </div>

                {/* 3 Follow-up Questions Card */}
                <div className={`border rounded-xl p-4 space-y-3 ${
                  isLight
                    ? "bg-slate-50 border-slate-200"
                    : "bg-slate-950/80 border-slate-800"
                }`}>
                  <div className={`flex items-center justify-between border-b pb-2 ${isLight ? "border-slate-200" : "border-slate-800"}`}>
                    <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isLight ? "text-indigo-800" : "text-indigo-300"}`}>
                      <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
                      Follow-up Questions (3 Questions)
                    </span>
                    <span className={`text-[10px] ${theme.textMuted}`}>Answer after topic dev</span>
                  </div>

                  <div className="space-y-2.5">
                    {question.followUpQuestions.map((fu) => (
                      <div
                        key={fu.id}
                        className={`p-3 rounded-lg space-y-1 border transition ${
                          isLight
                            ? "bg-white border-slate-200 hover:border-slate-300"
                            : "bg-slate-900/90 border-slate-800 hover:border-slate-700"
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <span className={`w-5 h-5 rounded text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5 border ${
                            isLight
                              ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                              : "bg-indigo-500/20 text-indigo-300 border-indigo-500/30"
                          }`}>
                            {fu.questionNumber}
                          </span>
                          <div className="flex-1">
                            <p className={`text-xs sm:text-sm font-medium ${isLight ? "text-slate-800" : "text-slate-200"}`}>
                              {fu.question}
                            </p>
                            {fu.guideTips && (
                              <p className={`text-[11px] mt-1 italic ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                                💡 Tip: {fu.guideTips}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => speakText(fu.question)}
                            className={`p-1 ${isLight ? "text-slate-500 hover:text-slate-900" : "text-slate-400 hover:text-white"}`}
                            title="Read question"
                          >
                            <Volume2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Bottom Pro Tip */}
              <div className={`pt-3 border-t flex items-center justify-between text-xs ${
                isLight ? "border-slate-200 text-slate-600" : "border-slate-800 text-slate-400"
              }`}>
                <span className="flex items-center gap-1 font-medium">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  Target: 2.5m topic dev + 1.5m for 3 follow-ups
                </span>
                <span className={`font-semibold ${isLight ? "text-amber-800" : "text-amber-400"}`}>VSTEP Part 3</span>
              </div>
            </div>

            {/* COLUMN 2: SCRATCHPAD NOTEPAD & LIVE TRANSCRIPT PREVIEW */}
            <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-5 sm:p-7 shadow-md flex flex-col justify-between space-y-5 transition-colors duration-200`}>
              
              <div className="space-y-4">
                {/* Scratchpad Header */}
                <div className={`flex items-center justify-between border-b pb-3 ${isLight ? "border-slate-200" : "border-slate-800"}`}>
                  <div className="flex items-center space-x-2">
                    <Edit3 className="w-4 h-4 text-amber-600" />
                    <h3 className={`text-sm font-bold uppercase tracking-wider ${theme.textPrimary}`}>
                      Candidate Scratchpad (Ghi Chú 1 Phút)
                    </h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setUserNotes("")}
                      className={`p-1.5 rounded-lg text-xs transition ${
                        isLight
                          ? "hover:bg-slate-100 text-slate-500 hover:text-rose-600"
                          : "hover:bg-slate-800 text-slate-400 hover:text-rose-400"
                      }`}
                      title="Clear Notes"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Quick Outline Insert Buttons */}
                <div className="space-y-1.5">
                  <span className={`text-[11px] font-medium block ${theme.textMuted}`}>
                    Quick Outline Inserters (Click to insert structure):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => insertTemplateToNotes("1. Intro: Agree with statement (rephrase topic)")}
                      className={`px-2 py-1 rounded-md text-[11px] font-medium transition border ${
                        isLight
                          ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                          : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
                      }`}
                    >
                      + Intro
                    </button>
                    <button
                      onClick={() => insertTemplateToNotes("2. Idea 1: " + (question.mindMapNodes[0]?.title || "Save time"))}
                      className={`px-2 py-1 rounded-md text-[11px] font-medium transition border ${
                        isLight
                          ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                          : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
                      }`}
                    >
                      + Idea 1
                    </button>
                    <button
                      onClick={() => insertTemplateToNotes("3. Idea 2: " + (question.mindMapNodes[1]?.title || "Atmosphere"))}
                      className={`px-2 py-1 rounded-md text-[11px] font-medium transition border ${
                        isLight
                          ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                          : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
                      }`}
                    >
                      + Idea 2
                    </button>
                    <button
                      onClick={() => insertTemplateToNotes("4. Idea 3: " + (question.mindMapNodes[2]?.title || "Food choices"))}
                      className={`px-2 py-1 rounded-md text-[11px] font-medium transition border ${
                        isLight
                          ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                          : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
                      }`}
                    >
                      + Idea 3
                    </button>
                    <button
                      onClick={() => insertTemplateToNotes("5. Own Idea: Social bonding & no cleaning")}
                      className={`px-2 py-1 rounded-md text-[11px] font-medium transition border ${
                        isLight
                          ? "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200"
                          : "bg-indigo-950/70 hover:bg-indigo-900 text-indigo-300 border-indigo-700"
                      }`}
                    >
                      + Own Idea
                    </button>
                    <button
                      onClick={() => insertTemplateToNotes("6. Follow-up 1, 2, 3 Outline")}
                      className={`px-2 py-1 rounded-md text-[11px] font-medium transition border ${
                        isLight
                          ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                          : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
                      }`}
                    >
                      + Follow-ups
                    </button>
                  </div>
                </div>

                {/* Interactive Scratchpad Textarea */}
                <div className="relative">
                  <textarea
                    ref={notesAreaRef}
                    value={userNotes}
                    onChange={(e) => setUserNotes(e.target.value)}
                    placeholder="Type your speaking outline during 1-minute prep time here...&#10;&#10;Example:&#10;• Intro: Agreeing with topic statement&#10;• Idea 1: Save time (no grocery, cooking, dishes)&#10;• Idea 2: Beautiful settings (decor, soothing music)&#10;• Idea 3: More choices (international dishes)&#10;• Own Idea: Socializing with friends & zero cleanup&#10;• Follow-ups: Pho (simmered broth) | Fast food (youth convenience) | Home (hygiene & savings)"
                    className={`w-full h-48 sm:h-56 rounded-xl p-3.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none font-mono leading-relaxed border transition ${
                      isLight
                        ? "bg-slate-50 text-slate-900 placeholder:text-slate-400 border-slate-300"
                        : "bg-slate-950/90 text-slate-100 placeholder:text-slate-500 border-slate-700"
                    }`}
                  />
                  <span className={`absolute bottom-2.5 right-3 text-[10px] ${theme.textMuted}`}>
                    {userNotes.length} characters
                  </span>
                </div>

                {/* LIVE SPEECH TRANSCRIPT / AUDIO WAVEFORM (RESPONSE PHASE) */}
                {phase === "response" && (
                  <div className={`border rounded-xl p-4 space-y-2 animate-in fade-in duration-200 ${
                    isLight
                      ? "bg-rose-50/70 border-rose-200"
                      : "bg-slate-950 border-rose-500/30"
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isLight ? "text-rose-800" : "text-rose-400"}`}>
                        <Mic className="w-3.5 h-3.5 animate-pulse text-rose-600" />
                        Live Speech Transcript (Real-Time)
                      </span>
                      <span className={`text-[10px] font-mono ${theme.textMuted}`}>
                        {responseTimeLeft > 0 ? `${formatTime(responseTimeLeft)} remaining` : "Finished"}
                      </span>
                    </div>

                    <div className={`p-3 rounded-lg min-h-16 max-h-28 overflow-y-auto border text-xs sm:text-sm font-medium ${
                      isLight
                        ? "bg-white border-rose-200 text-slate-900"
                        : "bg-slate-900/90 border-slate-800 text-slate-200"
                    }`}>
                      {liveTranscript ? (
                        <p className="leading-relaxed">{liveTranscript}</p>
                      ) : (
                        <p className={`italic ${isLight ? "text-slate-500" : "text-slate-500"}`}>
                          Listening... Start speaking your topic development now. Your words will appear live.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Quick Connectors & Discourse Markers Cheat Sheet */}
                <div className={`border rounded-xl p-3 text-xs space-y-1.5 ${
                  isLight
                    ? "bg-slate-50 border-slate-200"
                    : "bg-slate-800/60 border-slate-700/60"
                }`}>
                  <span className={`text-[10px] font-bold uppercase tracking-wider block ${theme.textMuted}`}>
                    Part 3 Transition Signposts:
                  </span>
                  <p className={`text-[11px] ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                    <strong className={isLight ? "text-amber-800" : "text-amber-300"}>Topic:</strong> First and foremost... • Secondly... • Furthermore... • In addition to this, my own idea is that...
                  </p>
                  <p className={`text-[11px] ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                    <strong className={isLight ? "text-indigo-800" : "text-indigo-300"}>Follow-ups:</strong> Regarding the first question... • Moving to the second question... • Finally, concerning...
                  </p>
                </div>

              </div>

              {/* Action Buttons */}
              <div className={`pt-2 border-t flex items-center justify-between ${isLight ? "border-slate-200" : "border-slate-800"}`}>
                <span className={`text-xs ${theme.textMuted}`}>
                  {phase === "prep" ? "Prep time: 1 min" : "Response time: 4 mins"}
                </span>

                {phase === "prep" ? (
                  <button
                    onClick={startResponsePhase}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-xs shadow-sm transition flex items-center gap-1.5"
                  >
                    <span>Start Speaking Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={completeTestSession}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow-sm transition flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Complete Session</span>
                  </button>
                )}
              </div>

            </div>

          </div>

        </div>
      )}
    </div>
  );
};
