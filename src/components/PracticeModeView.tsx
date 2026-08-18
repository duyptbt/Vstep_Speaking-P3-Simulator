import React, { useState, useRef } from "react";
import { QuestionSet, RecordingChunk, TestResult, AppTheme, MindMapNode } from "../types";
import { speakText, stopSpeaking } from "../utils/tts";
import { SpeechToTextEngine } from "../utils/audio";
import { THEMES } from "../utils/theme";
import { TtsSpeedControl } from "./TtsSpeedControl";
import { MindMapDiagram } from "./MindMapDiagram";
import {
  Volume2,
  Mic,
  Square,
  Play,
  RotateCcw,
  Sparkles,
  BookOpen,
  Lightbulb,
  Globe,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Edit3,
  Trash2,
  FileText,
  Compass,
  HelpCircle,
  Check
} from "lucide-react";

interface PracticeModeViewProps {
  questionSet: QuestionSet;
  onFinishPractice: (result: TestResult) => void;
  currentTheme?: AppTheme;
  onOpenVoiceSelector?: () => void;
}

export const PracticeModeView: React.FC<PracticeModeViewProps> = ({
  questionSet,
  onFinishPractice,
  currentTheme = "light",
  onOpenVoiceSelector
}) => {
  const theme = THEMES[currentTheme] || THEMES.light;
  const isLight = theme.isLight;

  const [recordingState, setRecordingState] = useState<"idle" | "recording" | "recorded">("idle");
  const [practiceTranscript, setPracticeTranscript] = useState<string>("");
  const [recordedChunk, setRecordedChunk] = useState<RecordingChunk | null>(null);
  const [practiceNotes, setPracticeNotes] = useState<string>("");
  const [isPronunciationOpen, setIsPronunciationOpen] = useState<boolean>(true);
  const [selectedBand, setSelectedBand] = useState<"B1" | "B2">("B2");
  const [expandedFollowUp, setExpandedFollowUp] = useState<string | null>("fu-1");
  const [selectedNode, setSelectedNode] = useState<MindMapNode | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const currentChunksRef = useRef<Blob[]>([]);
  const speechEngineRef = useRef<SpeechToTextEngine | null>(null);

  const { question } = questionSet;
  const currentLanguageKit = selectedBand === "B1" ? question.languageInputB1 : question.languageInputB2;

  // Start recording answer
  const startPracticeRecording = async () => {
    stopSpeaking();
    currentChunksRef.current = [];

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          currentChunksRef.current.push(e.data);
        }
      };

      mediaRecorder.start(200);

      // Start speech to text
      const engine = new SpeechToTextEngine((transcript) => {
        setPracticeTranscript(transcript);
      });
      speechEngineRef.current = engine;
      engine.start();

      setRecordingState("recording");
    } catch (err) {
      console.error("Mic access error in practice:", err);
      alert("Microphone permission required to practice recording.");
    }
  };

  // Stop recording answer
  const stopPracticeRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
    }

    let finalTranscript = "";
    if (speechEngineRef.current) {
      finalTranscript = speechEngineRef.current.stop();
    }

    const mimeType = mediaRecorderRef.current?.mimeType || "audio/webm";
    const blob = new Blob(currentChunksRef.current, { type: mimeType });
    const url = URL.createObjectURL(blob);

    const chunk: RecordingChunk = {
      questionId: question.id,
      blob,
      url,
      durationMs: 240000,
      timestamp: Date.now(),
      transcript: finalTranscript || practiceTranscript || "Practice topic development answer recorded."
    };

    setRecordedChunk(chunk);
    setRecordingState("recorded");
  };

  // Play candidate's recorded audio
  const playRecordedAudio = () => {
    if (!recordedChunk) return;
    const audio = new Audio(recordedChunk.url);
    audio.play();
  };

  // Finish practice session
  const submitPracticeSession = () => {
    const audioChunks = recordedChunk ? [recordedChunk] : [];
    const combinedBlob = recordedChunk?.blob;
    const combinedUrl = recordedChunk?.url;

    const result: TestResult = {
      setId: questionSet.id,
      setTitle: questionSet.title,
      mode: "practice",
      prepDurationSeconds: 60,
      responseDurationSeconds: 240,
      totalDurationSeconds: 300,
      recordedAt: new Date().toLocaleString("vi-VN"),
      notesTaken: practiceNotes || "(No notes taken in practice mode)",
      combinedAudioBlob: combinedBlob,
      combinedAudioUrl: combinedUrl,
      userTranscripts: {
        [question.id]: practiceTranscript || "Practice topic development response recorded."
      },
      audioChunks
    };

    onFinishPractice(result);
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 space-y-6">
      
      {/* Banner */}
      <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-6 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-colors duration-200`}>
        <div>
          <div className={`flex items-center space-x-2 text-xs font-bold uppercase tracking-wider mb-1 ${isLight ? "text-indigo-700" : "text-indigo-400"}`}>
            <BookOpen className="w-4 h-4" />
            <span>Practice & Guided Study Mode (Part 3)</span>
          </div>
          <h2 className={`text-xl sm:text-2xl font-bold ${theme.textPrimary}`}>{questionSet.title}</h2>
          <p className={`text-xs sm:text-sm ${theme.textMuted} mt-1`}>
            Explore the mind map, master Band B1 & B2 language toolkits, review follow-up questions, and listen to British TTS model answers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <TtsSpeedControl isLight={isLight} onOpenVoiceSelector={onOpenVoiceSelector} />
          <div className={`p-1 rounded-xl border flex items-center ${isLight ? "bg-slate-100 border-slate-200" : "bg-slate-800 border-slate-700"}`}>
            <button
              onClick={() => setSelectedBand("B1")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                selectedBand === "B1" ? "bg-amber-600 text-white shadow-xs" : isLight ? "text-slate-600 hover:text-slate-900" : "text-slate-400 hover:text-white"
              }`}
            >
              Band B1 (4.0-5.5)
            </button>
            <button
              onClick={() => setSelectedBand("B2")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                selectedBand === "B2" ? "bg-indigo-600 text-white shadow-xs" : isLight ? "text-slate-600 hover:text-slate-900" : "text-slate-400 hover:text-white"
              }`}
            >
              Band B2 (6.0-8.0)
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Left = Mind Map & Topic | Right = Language Kit & Model Answers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN (5 COLS): TOPIC STATEMENT & MIND MAP */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Topic Box */}
          <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-5 shadow-md space-y-3 transition-colors duration-200`}>
            <div className={`flex items-center justify-between border-b pb-2 ${isLight ? "border-slate-200" : "border-slate-800"}`}>
              <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isLight ? "text-amber-800" : "text-amber-400"}`}>
                <Compass className="w-4 h-4" />
                {question.partTitle}
              </span>
              <button
                onClick={() => speakText(`Topic: ${question.topic}`)}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 border ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                    : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
                }`}
                title="Read Topic"
              >
                <Volume2 className="w-3.5 h-3.5 text-indigo-600" />
                <span>Listen</span>
              </button>
            </div>

            <p className={`text-sm font-semibold leading-relaxed ${theme.textPrimary}`}>
              "{question.topic}"
            </p>
          </div>

          {/* Interactive Mind Map Diagram */}
          <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-5 shadow-md space-y-3 transition-colors duration-200`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                Interactive Mind Map
              </span>
              <span className={`text-[10px] ${theme.textMuted}`}>Click node to inspect</span>
            </div>

            <MindMapDiagram
              centralIdea={question.centralIdea}
              nodes={question.mindMapNodes}
              selectedNodeId={selectedNode?.id}
              onSelectNode={(node) => setSelectedNode(node)}
              interactive={true}
              currentTheme={currentTheme}
            />

            {/* Selected Node Details Box */}
            {selectedNode && (
              <div className={`p-4 rounded-xl space-y-2 animate-in fade-in border ${
                isLight
                  ? "bg-indigo-50/80 border-indigo-200 text-slate-900"
                  : "bg-slate-950 border-indigo-500/40 text-white"
              }`}>
                <div className="flex items-center justify-between">
                  <h4 className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-indigo-900" : "text-indigo-300"}`}>
                    {selectedNode.title}
                  </h4>
                  <button
                    onClick={() => setSelectedNode(null)}
                    className={`text-[10px] ${isLight ? "text-slate-500 hover:text-slate-900" : "text-slate-400 hover:text-white"}`}
                  >
                    Close
                  </button>
                </div>
                {selectedNode.explanationVi && (
                  <p className={`text-xs font-medium ${isLight ? "text-amber-800" : "text-amber-300/90"}`}>
                    🇻🇳 {selectedNode.explanationVi}
                  </p>
                )}
                {selectedNode.subPoints && selectedNode.subPoints.length > 0 && (
                  <ul className={`text-xs space-y-1 pl-3 list-disc ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                    {selectedNode.subPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Follow-up Questions Drill Section */}
          <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-5 shadow-md space-y-3 transition-colors duration-200`}>
            <div className={`flex items-center justify-between border-b pb-2 ${isLight ? "border-slate-200" : "border-slate-800"}`}>
              <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isLight ? "text-indigo-800" : "text-indigo-300"}`}>
                <HelpCircle className="w-4 h-4 text-indigo-600" />
                Follow-up Questions (3 Questions)
              </span>
            </div>

            <div className="space-y-3">
              {question.followUpQuestions.map((fu) => {
                const isOpen = expandedFollowUp === fu.id;
                const sampleAnswer = selectedBand === "B1" ? fu.sampleAnswerB1 : fu.sampleAnswerB2;

                return (
                  <div
                    key={fu.id}
                    className={`border rounded-xl overflow-hidden ${
                      isLight ? "bg-slate-50 border-slate-200" : "bg-slate-950/80 border-slate-800"
                    }`}
                  >
                    <div
                      onClick={() => setExpandedFollowUp(isOpen ? null : fu.id)}
                      className={`p-3.5 flex items-start justify-between gap-2 cursor-pointer transition ${
                        isLight ? "hover:bg-slate-100" : "hover:bg-slate-900/60"
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className={`w-5 h-5 rounded text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5 border ${
                          isLight
                            ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                            : "bg-indigo-500/20 text-indigo-300 border-indigo-500/30"
                        }`}>
                          {fu.questionNumber}
                        </span>
                        <p className={`text-xs sm:text-sm font-medium ${isLight ? "text-slate-800" : "text-slate-200"}`}>
                          {fu.question}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            speakText(fu.question);
                          }}
                          className={`p-1 ${isLight ? "text-slate-500 hover:text-slate-900" : "text-slate-400 hover:text-white"}`}
                          title="Listen"
                        >
                          <Volume2 className="w-3 h-3" />
                        </button>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </div>
                    </div>

                    {isOpen && (
                      <div className={`px-3.5 pb-3.5 pt-1 border-t space-y-2 text-xs ${
                        isLight ? "border-slate-200 bg-white" : "border-slate-800/80 bg-slate-900/40"
                      }`}>
                        {fu.guideTips && (
                          <p className={`text-[11px] italic ${isLight ? "text-amber-800" : "text-amber-300/90"}`}>
                            💡 Strategy: {fu.guideTips}
                          </p>
                        )}
                        <div className={`p-3 rounded-lg border space-y-1.5 ${
                          isLight ? "bg-slate-50 border-slate-200" : "bg-slate-950 border-slate-800"
                        }`}>
                          <div className="flex items-center justify-between">
                            <span className={`text-[10px] font-bold uppercase tracking-wider ${isLight ? "text-indigo-800" : "text-indigo-400"}`}>
                              Band {selectedBand} Sample Answer:
                            </span>
                            <button
                              onClick={() => speakText(sampleAnswer || "")}
                              className={`text-[10px] flex items-center gap-1 px-2 py-0.5 rounded border ${
                                isLight
                                  ? "bg-white hover:bg-slate-100 text-slate-700 border-slate-200"
                                  : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
                              }`}
                            >
                              <Volume2 className="w-3 h-3 text-indigo-600" />
                              <span>Listen</span>
                            </button>
                          </div>
                          <p className={`text-[11px] leading-relaxed ${isLight ? "text-slate-800" : "text-slate-300"}`}>
                            "{sampleAnswer}"
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN (7 COLS): LANGUAGE KIT, MODEL ANSWERS & PRACTICE RECORDER */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Complete 4-Minute Model Answer Card with British Female TTS */}
          <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-5 sm:p-6 shadow-md space-y-4 transition-colors duration-200`}>
            <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3 ${isLight ? "border-slate-200" : "border-slate-800"}`}>
              <div>
                <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                  <Award className="w-4 h-4" />
                  Band {selectedBand} Full 4-Minute Model Answer
                </span>
                <p className={`text-[11px] ${theme.textMuted} mt-0.5`}>
                  Complete Topic Development + 3 Follow-up Questions transcript
                </p>
              </div>

              {/* TTS Audio Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => speakText(selectedBand === "B1" ? question.modelAnswerB1 : question.modelAnswerB2)}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Listen Full Answer</span>
                </button>
                <button
                  onClick={stopSpeaking}
                  className={`p-1.5 rounded-xl text-xs border ${
                    isLight
                      ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                      : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
                  }`}
                  title="Stop Audio"
                >
                  <Square className="w-3.5 h-3.5 fill-current text-rose-600" />
                </button>
              </div>
            </div>

            {/* Model Answer Text Box */}
            <div className={`rounded-xl p-4 sm:p-5 max-h-72 overflow-y-auto text-xs sm:text-sm leading-relaxed space-y-3 font-serif border ${
              isLight
                ? "bg-slate-50 border-slate-200 text-slate-900"
                : "bg-slate-950/90 border-slate-800 text-slate-200"
            }`}>
              {(selectedBand === "B1" ? question.modelAnswerB1 : question.modelAnswerB2)
                .split("\n\n")
                .map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
            </div>

            {/* Section Audio Selector */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className={`font-medium ${theme.textMuted}`}>Listen by section:</span>
              <button
                onClick={() => {
                  const full = selectedBand === "B1" ? question.modelAnswerB1 : question.modelAnswerB2;
                  const topicPart = full.split("Now, let me answer the three follow-up questions")[0] || full;
                  speakText(topicPart);
                }}
                className={`px-2.5 py-1 rounded-lg transition border ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                    : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
                }`}
              >
                Topic Dev Only
              </button>
              {question.followUpQuestions.map((fu, idx) => (
                <button
                  key={fu.id}
                  onClick={() => speakText(selectedBand === "B1" ? fu.sampleAnswerB1 || "" : fu.sampleAnswerB2 || "")}
                  className={`px-2.5 py-1 rounded-lg transition border ${
                    isLight
                      ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                      : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
                  }`}
                >
                  Follow-up {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Band B1 vs B2 Language Toolkit */}
          <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-5 sm:p-6 shadow-md space-y-5 transition-colors duration-200`}>
            <div className={`border-b pb-3 ${isLight ? "border-slate-200" : "border-slate-800"}`}>
              <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isLight ? "text-amber-800" : "text-amber-400"}`}>
                <Sparkles className="w-4 h-4" />
                {currentLanguageKit.levelName} Language Input Kit
              </span>
              <p className={`text-xs ${theme.textMuted} mt-1`}>
                Goal: {currentLanguageKit.levelGoal}
              </p>
            </div>

            {/* Vocabulary & Topic Collocations */}
            <div className="space-y-2">
              <h4 className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                Topic Collocations & Lexical Resource:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentLanguageKit.vocabulary.map((v, i) => (
                  <div
                    key={i}
                    className={`p-2.5 rounded-xl space-y-0.5 border transition ${
                      isLight
                        ? "bg-slate-50 border-slate-200 hover:border-slate-300"
                        : "bg-slate-950/80 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold ${isLight ? "text-indigo-800" : "text-indigo-300"}`}>{v.phrase}</span>
                      {v.type && (
                        <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                          isLight ? "bg-slate-200 text-slate-700" : "bg-slate-800 text-slate-400"
                        }`}>
                          {v.type}
                        </span>
                      )}
                    </div>
                    <p className={`text-[11px] ${isLight ? "text-amber-800" : "text-amber-200/80"}`}>🇻🇳 {v.meaningVi}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Transition Connectors */}
            <div className="space-y-2">
              <h4 className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                Discourse Markers & Transition Phrases:
              </h4>
              <div className="space-y-1.5">
                {currentLanguageKit.transitionPhrases.map((phrase, i) => (
                  <div
                    key={i}
                    className={`p-2 rounded-lg text-xs flex items-start gap-2 border ${
                      isLight
                        ? "bg-slate-50 border-slate-200 text-slate-800"
                        : "bg-slate-950/60 border-slate-800 text-slate-300"
                    }`}
                  >
                    <span className={`font-bold ${isLight ? "text-amber-700" : "text-amber-400"}`}>•</span>
                    <span>{phrase}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Level-Calibrated Sentence Frames */}
            {currentLanguageKit.sentenceFrames && currentLanguageKit.sentenceFrames.length > 0 && (
              <div className="space-y-2.5">
                <h4 className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                  Step-by-Step Sentence Frames:
                </h4>
                <div className="space-y-2">
                  {currentLanguageKit.sentenceFrames.map((sf, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border space-y-1.5 ${
                        isLight ? "bg-indigo-50/40 border-indigo-100" : "bg-indigo-950/20 border-indigo-900/40"
                      }`}
                    >
                      <span className={`text-[11px] font-bold uppercase tracking-wider ${isLight ? "text-indigo-800" : "text-indigo-300"}`}>
                        {sf.stage}
                      </span>
                      <ul className="space-y-1 pl-1">
                        {sf.templates.map((tpl, tIdx) => (
                          <li key={tIdx} className={`text-xs leading-relaxed ${isLight ? "text-slate-800" : "text-slate-300"}`}>
                            • "{tpl}"
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4-Minute Response Timing Formula */}
            {currentLanguageKit.responseFormula && currentLanguageKit.responseFormula.length > 0 && (
              <div className="space-y-2">
                <h4 className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                  ⏱️ 4-Minute Timing Strategy & Execution Formula:
                </h4>
                <div className="space-y-1.5">
                  {currentLanguageKit.responseFormula.map((formula, fIdx) => (
                    <div
                      key={fIdx}
                      className={`p-2.5 rounded-xl text-xs flex items-start gap-2 border font-mono ${
                        isLight
                          ? "bg-amber-50/60 border-amber-200 text-amber-900"
                          : "bg-amber-950/20 border-amber-500/30 text-amber-300"
                      }`}
                    >
                      <span>{formula}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bilingual Pronunciation Guide */}
          <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-5 shadow-md space-y-3 transition-colors duration-200`}>
            <div
              onClick={() => setIsPronunciationOpen(!isPronunciationOpen)}
              className="flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-emerald-600" />
                <h3 className={`text-xs font-bold uppercase tracking-wider ${theme.textPrimary}`}>
                  Bilingual Pronunciation & Intonation Guide (EN / VI)
                </h3>
              </div>
              {isPronunciationOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </div>

            {isPronunciationOpen && (
              <div className={`pt-3 border-t space-y-3 text-xs animate-in fade-in ${isLight ? "border-slate-200" : "border-slate-800"}`}>
                <div className={`p-3 rounded-xl border space-y-1 ${
                  isLight ? "bg-slate-50 border-slate-200" : "bg-slate-950 border-slate-800"
                }`}>
                  <span className={`text-[10px] font-bold uppercase tracking-wider block ${theme.textMuted}`}>
                    Phonetic Transcription (IPA):
                  </span>
                  <p className={`font-mono text-xs ${isLight ? "text-amber-800 font-semibold" : "text-amber-300"}`}>
                    {question.pronunciationGuide.english.phonetic}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className={`p-3 rounded-xl border space-y-1 ${
                    isLight ? "bg-slate-50 border-slate-200" : "bg-slate-950/60 border-slate-800"
                  }`}>
                    <span className={`text-[10px] font-bold uppercase block ${isLight ? "text-indigo-800" : "text-indigo-400"}`}>Intonation:</span>
                    <p className={`text-[11px] leading-relaxed ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                      {question.pronunciationGuide.english.intonation}
                    </p>
                  </div>

                  <div className={`p-3 rounded-xl border space-y-1 ${
                    isLight ? "bg-slate-50 border-slate-200" : "bg-slate-950/60 border-slate-800"
                  }`}>
                    <span className={`text-[10px] font-bold uppercase block ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>Stress & Linking:</span>
                    <p className={`text-[11px] leading-relaxed ${isLight ? "text-slate-700" : "text-slate-300"}`}>
                      {question.pronunciationGuide.english.stressAndLinking}
                    </p>
                  </div>
                </div>

                <div className={`p-3 rounded-xl border text-[11px] space-y-1 ${
                  isLight
                    ? "bg-indigo-50/50 border-indigo-200 text-slate-800"
                    : "bg-indigo-950/30 border-indigo-500/20 text-slate-300"
                }`}>
                  <span className={`text-[10px] font-bold uppercase block ${isLight ? "text-indigo-800" : "text-indigo-300"}`}>Hướng Dẫn Tiếng Việt:</span>
                  <p>{question.pronunciationGuide.vietnamese.huongDanPhatAm}</p>
                  <p>{question.pronunciationGuide.vietnamese.nguDieuVaNhanGiong}</p>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Practice Voice Recorder */}
          <div className={`${theme.cardBg} border ${theme.cardBorder} rounded-2xl p-5 sm:p-6 shadow-md space-y-4 transition-colors duration-200`}>
            <div className={`flex items-center justify-between border-b pb-3 ${isLight ? "border-slate-200" : "border-slate-800"}`}>
              <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${isLight ? "text-rose-700" : "text-rose-400"}`}>
                <Mic className="w-4 h-4" />
                Practice Voice Recording & Speech-to-Text
              </span>
              <span className={`text-[10px] ${theme.textMuted}`}>Record 4-min response</span>
            </div>

            {/* Recorder Controls */}
            <div className="flex flex-wrap items-center gap-3">
              {recordingState === "idle" && (
                <button
                  onClick={startPracticeRecording}
                  className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-xs shadow-sm transition flex items-center gap-2"
                >
                  <Mic className="w-4 h-4" />
                  <span>Start Practice Recording</span>
                </button>
              )}

              {recordingState === "recording" && (
                <button
                  onClick={stopPracticeRecording}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs shadow-sm transition flex items-center gap-2 animate-pulse border ${
                    isLight
                      ? "bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-300"
                      : "bg-slate-800 hover:bg-slate-700 text-rose-400 border-rose-500/40"
                  }`}
                >
                  <Square className="w-4 h-4 fill-current" />
                  <span>Stop Recording</span>
                </button>
              )}

              {recordingState === "recorded" && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={playRecordedAudio}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow-sm transition flex items-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play My Voice</span>
                  </button>

                  <button
                    onClick={startPracticeRecording}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 border ${
                      isLight
                        ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                        : "bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700"
                    }`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Re-record</span>
                  </button>

                  <button
                    onClick={submitPracticeSession}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-xs shadow-sm transition flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Finish Practice</span>
                  </button>
                </div>
              )}
            </div>

            {/* Practice Live Transcript */}
            {practiceTranscript && (
              <div className={`p-4 rounded-xl border space-y-1.5 ${
                isLight ? "bg-slate-50 border-slate-200" : "bg-slate-950 border-slate-800"
              }`}>
                <span className={`text-[10px] font-bold uppercase tracking-wider block ${theme.textMuted}`}>
                  Captured Practice Speech Transcript:
                </span>
                <p className={`text-xs sm:text-sm leading-relaxed font-medium ${theme.textPrimary}`}>
                  {practiceTranscript}
                </p>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
