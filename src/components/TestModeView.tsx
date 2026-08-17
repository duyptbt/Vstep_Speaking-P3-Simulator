import React, { useState, useEffect, useRef } from "react";
import { QuestionSet, TestResult, RecordingChunk, AppTheme, MindMapNode } from "../types";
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
  Check
} from "lucide-react";

interface TestModeViewProps {
  questionSet: QuestionSet;
  onFinishTest: (result: TestResult) => void;
  currentTheme?: AppTheme;
}

export const TestModeView: React.FC<TestModeViewProps> = ({
  questionSet,
  onFinishTest,
  currentTheme = "midnight"
}) => {
  const theme = THEMES[currentTheme] || THEMES.midnight;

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
  const [showTips, setShowTips] = useState<boolean>(false);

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

    // Combine audio chunks into one Blob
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

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6">
      {/* 1. IDLE / START BANNER */}
      {phase === "idle" && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-12 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-500" />

          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto mb-6 shadow-inner">
            <Clock className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
            VSTEP Part 3 • Topic Development (Phát Triển Chủ Đề)
          </span>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight">
            VSTEP Speaking Part 3 Simulator
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            You will be given <strong>1 minute of Prep Time</strong> to read the mind map, brainstorm ideas, and take notes in the split-view scratchpad. As soon as the 1-minute prep timer ends (or when you click <strong>"Start Response Now"</strong>), the <strong>4-minute Response Timer</strong> starts automatically along with live microphone recording.
          </p>

          {errorMessage && (
            <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-xs sm:text-sm flex items-center gap-2 max-w-lg mx-auto">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Test Structure Cards */}
          <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 max-w-2xl mx-auto mb-8 text-left space-y-4 shadow-sm">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              Official VSTEP Part 3 Timing & Rules
            </div>
            <div className="text-xs sm:text-sm text-slate-300 space-y-3">
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                  1
                </span>
                <p>
                  <strong>Timer 1 - Prep Time (1 Minute):</strong> Read the topic statement, explore the interactive mind map diagram, review the 3 follow-up questions, and type your response outline in the split-view scratchpad.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                  2
                </span>
                <p>
                  <strong>Timer 2 - Response Time (4 Minutes):</strong> Activates automatically as soon as prep time ends. Live microphone recording begins. You speak your Topic Development (~2.5 mins) and answer all 3 Follow-up Questions (~1.5 mins).
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                  3
                </span>
                <p>
                  <strong>Split View Layout:</strong> Keep your eyes on the mind map and questions on the left while monitoring your typed notes and live speech transcripts on the right.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={startPrepPhase}
            className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white rounded-2xl font-bold text-base sm:text-lg shadow-xl shadow-amber-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3 mx-auto"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Start 1-Min Prep & Test Simulator</span>
          </button>
        </div>
      )}

      {/* 2. ACTIVE TEST SCREEN (PREP OR RESPONSE PHASE) */}
      {(phase === "prep" || phase === "response") && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* TOP CONTROL BAR: DUAL TIMERS & MIC METER */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Timer Display */}
            <div className="flex items-center space-x-4">
              {phase === "prep" ? (
                <div className="flex items-center space-x-3">
                  <div className={`px-4 py-2 rounded-xl border font-mono text-2xl font-extrabold flex items-center gap-2 ${
                    prepTimeLeft <= 10
                      ? "bg-rose-500/20 border-rose-500 text-rose-300 animate-pulse"
                      : "bg-amber-500/20 border-amber-500/40 text-amber-300"
                  }`}>
                    <Clock className="w-6 h-6 text-amber-400" />
                    <span>{formatTime(prepTimeLeft)}</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                      Timer 1: Prep Time (1 Min)
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {prepTimeLeft <= 10 ? "⚠️ Response Timer starting in seconds..." : "Reading mind map & taking notes"}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <div className="px-4 py-2 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 font-mono text-2xl font-extrabold flex items-center gap-2">
                    <Clock className="w-6 h-6 text-rose-400 animate-spin" />
                    <span>{formatTime(responseTimeLeft)}</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block">
                      Timer 2: Response Time (4 Min)
                    </span>
                    <span className="text-[11px] text-slate-400">Live speech recording active</span>
                  </div>
                </div>
              )}
            </div>

            {/* Middle Status / Audio Meter */}
            <div className="flex items-center space-x-4 bg-slate-800/80 border border-slate-700/80 px-4 py-2.5 rounded-xl w-full md:w-auto justify-between md:justify-start">
              {phase === "prep" ? (
                <div className="flex items-center space-x-2 text-xs text-amber-300 font-semibold">
                  <Edit3 className="w-4 h-4 text-amber-400" />
                  <span>Prep Mode Active - Type Notes Below</span>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                    </span>
                    <span className="text-xs font-semibold text-rose-300">Recording Voice</span>
                  </div>

                  {/* Audio Meter Visualizer */}
                  <div className="flex items-end gap-1 h-5 w-20">
                    {[...Array(6)].map((_, i) => {
                      const barHeight = Math.min(100, Math.max(15, (audioLevel * (i + 1)) / 3));
                      return (
                        <div
                          key={i}
                          className="w-2 rounded-t bg-rose-500 transition-all duration-75"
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
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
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

          {/* SPLIT VIEW MODE: LEFT = MIND MAP & QUESTIONS | RIGHT = NOTES SCRATCHPAD & LIVE TRANSCRIPT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* LEFT COLUMN: TOPIC DEVELOPMENT, MIND MAP DIAGRAM & 3 FOLLOW-UP QUESTIONS */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-xl space-y-6 flex flex-col justify-between">
              <div className="space-y-5">
                
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Compass className="w-4 h-4" />
                    {question.partTitle || "PART 3: TOPIC DEVELOPMENT (5')"}
                  </span>
                  <button
                    onClick={() => speakText(`Topic: ${question.topic}. Follow up questions: ${question.followUpQuestions.map(q => q.question).join(". ")}`)}
                    className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition flex items-center gap-1"
                    title="Listen to Topic & Questions"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="hidden sm:inline">Listen</span>
                  </button>
                </div>

                {/* Topic Statement Box */}
                <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-4 sm:p-5">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block mb-1">
                    Main Topic Statement
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white leading-relaxed">
                    "{question.topic}"
                  </h3>
                </div>

                {/* Mind Map Interactive Visual Component */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Mind Map Ideas (Click any idea to add to notes):
                    </span>
                  </div>

                  <MindMapDiagram
                    centralIdea={question.centralIdea}
                    nodes={question.mindMapNodes}
                    selectedNodeId={selectedNodeId}
                    onSelectNode={handleMindMapNodeClick}
                    interactive={true}
                  />
                </div>

                {/* 3 Follow-up Questions Card */}
                <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
                      Follow-up Questions (3 Questions)
                    </span>
                    <span className="text-[10px] text-slate-400">Answer after topic dev</span>
                  </div>

                  <div className="space-y-2.5">
                    {question.followUpQuestions.map((fu) => (
                      <div
                        key={fu.id}
                        className="p-3 bg-slate-900/90 border border-slate-800 rounded-lg space-y-1 hover:border-slate-700 transition"
                      >
                        <div className="flex items-start gap-2">
                          <span className="w-5 h-5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                            {fu.questionNumber}
                          </span>
                          <div className="flex-1">
                            <p className="text-xs sm:text-sm font-medium text-slate-200">
                              {fu.question}
                            </p>
                            {fu.guideTips && (
                              <p className="text-[11px] text-slate-400 mt-1 italic">
                                💡 Tip: {fu.guideTips}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => speakText(fu.question)}
                            className="p-1 text-slate-400 hover:text-white"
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
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                  Target: 2.5m topic dev + 1.5m for 3 follow-ups
                </span>
                <span className="text-amber-400 font-semibold">VSTEP Part 3</span>
              </div>
            </div>

            {/* RIGHT COLUMN: SCRATCHPAD NOTEPAD & LIVE TRANSCRIPT PREVIEW */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-xl flex flex-col justify-between space-y-5">
              
              <div className="space-y-4">
                {/* Scratchpad Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center space-x-2">
                    <Edit3 className="w-4 h-4 text-amber-400" />
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                      Candidate Scratchpad (Ghi Chú 1 Phút)
                    </h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setUserNotes("")}
                      className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-rose-400 rounded-lg text-xs transition"
                      title="Clear Notes"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Quick Outline Insert Buttons */}
                <div className="space-y-1.5">
                  <span className="text-[11px] text-slate-400 font-medium block">
                    Quick Outline Inserters (Click to insert structure):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => insertTemplateToNotes("1. Intro: Agree with statement (rephrase topic)")}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-md text-[11px] font-medium transition"
                    >
                      + Intro
                    </button>
                    <button
                      onClick={() => insertTemplateToNotes("2. Idea 1: " + (question.mindMapNodes[0]?.title || "Save time"))}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-md text-[11px] font-medium transition"
                    >
                      + Idea 1
                    </button>
                    <button
                      onClick={() => insertTemplateToNotes("3. Idea 2: " + (question.mindMapNodes[1]?.title || "Atmosphere"))}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-md text-[11px] font-medium transition"
                    >
                      + Idea 2
                    </button>
                    <button
                      onClick={() => insertTemplateToNotes("4. Idea 3: " + (question.mindMapNodes[2]?.title || "Food choices"))}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-md text-[11px] font-medium transition"
                    >
                      + Idea 3
                    </button>
                    <button
                      onClick={() => insertTemplateToNotes("5. Own Idea: Social bonding & no cleaning")}
                      className="px-2 py-1 bg-indigo-950/70 hover:bg-indigo-900 text-indigo-300 border border-indigo-700 rounded-md text-[11px] font-medium transition"
                    >
                      + Own Idea
                    </button>
                    <button
                      onClick={() => insertTemplateToNotes("6. Follow-up 1, 2, 3 Outline")}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-md text-[11px] font-medium transition"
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
                    className="w-full h-44 sm:h-52 bg-slate-950/90 text-slate-100 placeholder:text-slate-500 border border-slate-700 rounded-xl p-3.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none font-mono leading-relaxed"
                  />
                  <span className="absolute bottom-2.5 right-3 text-[10px] text-slate-500">
                    {userNotes.length} characters
                  </span>
                </div>

                {/* LIVE SPEECH TRANSCRIPT / AUDIO WAVEFORM (RESPONSE PHASE) */}
                {phase === "response" && (
                  <div className="bg-slate-950 border border-rose-500/30 rounded-xl p-4 space-y-2 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Mic className="w-3.5 h-3.5 animate-pulse" />
                        Live Speech Transcript (Real-Time)
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {responseTimeLeft > 0 ? `${formatTime(responseTimeLeft)} remaining` : "Finished"}
                      </span>
                    </div>

                    <div className="p-3 bg-slate-900/90 rounded-lg min-h-16 max-h-28 overflow-y-auto border border-slate-800 text-xs sm:text-sm text-slate-200 font-medium">
                      {liveTranscript ? (
                        <p className="leading-relaxed">{liveTranscript}</p>
                      ) : (
                        <p className="text-slate-500 italic">
                          Listening... Start speaking your topic development now. Your words will appear live.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Quick Connectors & Discourse Markers Cheat Sheet */}
                <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3 text-xs space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Part 3 Transition Signposts:
                  </span>
                  <p className="text-slate-300 text-[11px]">
                    <strong className="text-amber-300">Topic:</strong> First and foremost... • Secondly... • Furthermore... • In addition to this, my own idea is that...
                  </p>
                  <p className="text-slate-300 text-[11px]">
                    <strong className="text-indigo-300">Follow-ups:</strong> Regarding the first question... • Moving to the second question... • Finally, concerning...
                  </p>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  {phase === "prep" ? "Prep time: 1 min" : "Response time: 4 mins"}
                </span>

                {phase === "prep" ? (
                  <button
                    onClick={startResponsePhase}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-xs shadow transition flex items-center gap-1.5"
                  >
                    <span>Start Speaking Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={completeTestSession}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow transition flex items-center gap-1.5"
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
