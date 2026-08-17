import React, { useState, useEffect } from "react";
import { TestResult, QuestionSet } from "../types";
import { speakText, stopSpeaking } from "../utils/tts";
import { mergeAudioBlobs } from "../utils/audio";
import { TtsSpeedControl } from "./TtsSpeedControl";
import { MindMapDiagram } from "./MindMapDiagram";
import {
  generateQuestionsTextReport,
  triggerFileDownload,
  downloadQuestionsAndAudioPackage
} from "../utils/export";
import {
  Download,
  Volume2,
  CheckCircle2,
  FileText,
  RotateCcw,
  BookOpen,
  Sparkles,
  Globe,
  Award,
  Edit3,
  FolderDown,
  Check,
  X,
  Compass,
  HelpCircle,
  Clock
} from "lucide-react";

interface ResultsViewProps {
  testResult: TestResult;
  questionSet: QuestionSet;
  onRetake: () => void;
  onOpenAudioTool: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  testResult,
  questionSet,
  onRetake,
  onOpenAudioTool
}) => {
  const [mergedAudioUrl, setMergedAudioUrl] = useState<string | null>(
    testResult.combinedAudioUrl || null
  );
  const [selectedBand, setSelectedBand] = useState<"B1" | "B2">("B2");

  const { question } = questionSet;
  const userTranscript =
    testResult.userTranscripts[question.id] ||
    testResult.userTranscripts["part3-main"] ||
    "No speech transcript recorded.";

  // Ensure combined audio blob is available for download
  useEffect(() => {
    if (!mergedAudioUrl && testResult.audioChunks && testResult.audioChunks.length > 0) {
      const generateMergedAudio = async () => {
        try {
          const blobs = testResult.audioChunks.map((c) => c.blob);
          const mergedBlob = await mergeAudioBlobs(blobs);
          const url = URL.createObjectURL(mergedBlob);
          setMergedAudioUrl(url);
        } catch (e) {
          console.warn("Audio merge error:", e);
        }
      };
      generateMergedAudio();
    }
  }, [testResult, mergedAudioUrl]);

  // Download Both Questions, Notes & Audio Package
  const handleDownloadPackage = () => {
    downloadQuestionsAndAudioPackage(
      questionSet,
      testResult.userTranscripts,
      testResult.notesTaken,
      mergedAudioUrl
    );
  };

  // Download Audio Only (.wav)
  const downloadAudioOnly = () => {
    if (!mergedAudioUrl && testResult.combinedAudioBlob) {
      const url = URL.createObjectURL(testResult.combinedAudioBlob);
      triggerFileDownload(url, `${questionSet.title.replace(/[^a-zA-Z0-9]/g, "_")}_Answer.wav`);
    } else if (mergedAudioUrl) {
      triggerFileDownload(mergedAudioUrl, `${questionSet.title.replace(/[^a-zA-Z0-9]/g, "_")}_Answer.wav`);
    } else {
      alert("No audio recorded to download.");
    }
  };

  // Download Questions & Notes Text Report (.txt)
  const downloadTextOnly = () => {
    const reportText = generateQuestionsTextReport(
      questionSet,
      testResult.userTranscripts,
      testResult.notesTaken,
      "VSTEP Speaking Part 3 - Topic Development Report"
    );
    const textBlob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
    const sanitizedTitle = questionSet.title.replace(/[^a-zA-Z0-9]/g, "_");
    triggerFileDownload(textBlob, `${sanitizedTitle}_Part3_Report_and_Notes.txt`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header Result Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden text-slate-800">
        <div className="absolute top-0 left-0 right-0 h-2 bg-emerald-600" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="px-3.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold rounded-full inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              {testResult.mode === "test" ? "VSTEP Part 3 Test Completed" : "Practice Session Completed"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800">Part 3 Topic Development Summary</h2>
            <p className="text-xs sm:text-sm text-slate-500">
              {questionSet.title} • Prep: {testResult.prepDurationSeconds}s • Response: {testResult.responseDurationSeconds}s • Date: {testResult.recordedAt}
            </p>
          </div>

          {/* Action Download Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleDownloadPackage}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-emerald-200 transition flex items-center gap-2"
              title="Download report (.txt) and audio (.wav) together"
            >
              <FolderDown className="w-4 h-4" />
              <span>Download Notes & Audio (.txt + .wav)</span>
            </button>

            <button
              onClick={downloadTextOnly}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-blue-200 transition flex items-center gap-2"
              title="Download text file with questions, notes, and answers"
            >
              <FileText className="w-4 h-4" />
              <span>Notes & Report (.txt)</span>
            </button>

            <button
              onClick={downloadAudioOnly}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2"
              title="Download audio recording (.wav)"
            >
              <Download className="w-4 h-4 text-emerald-600" />
              <span>Audio (.wav)</span>
            </button>

            <button
              onClick={onRetake}
              className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake</span>
            </button>
          </div>
        </div>

        {/* Recorded Audio Player Bar */}
        {mergedAudioUrl && (
          <div className="mt-6 pt-5 border-t border-slate-100 bg-slate-50 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl">
                <Volume2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">Your Recorded Part 3 Speech (.wav)</p>
                <p className="text-[11px] text-slate-500">4-minute response recording</p>
              </div>
            </div>

            <audio controls src={mergedAudioUrl} className="w-full sm:w-80 h-10 rounded-lg" />
          </div>
        )}
      </div>

      {/* Grid: Candidate Prep Notes VS Live Recorded Speech Transcript */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Card 1: Scratchpad Notes (Written in 1-min Prep) */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                <Edit3 className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                Candidate Scratchpad Notes (1-Min Prep)
              </h3>
            </div>
            <span className="text-xs text-slate-400">Written in split view</span>
          </div>

          <div className="bg-amber-50/40 border border-amber-200/60 rounded-2xl p-4 min-h-48 text-xs sm:text-sm font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
            {testResult.notesTaken || "(No notes taken during prep time)"}
          </div>
        </div>

        {/* Card 2: Recorded Speech Transcript */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
                <FileText className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                Your Recorded Speech Transcript (4-Min Response)
              </h3>
            </div>
            <span className="text-xs text-slate-400">Captured voice transcript</span>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 min-h-48 text-xs sm:text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
            "{userTranscript}"
          </div>
        </div>

      </div>

      {/* Mind Map Reference Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Compass className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
              Topic Mind Map & 3 Follow-Up Questions
            </h3>
          </div>
          <span className="text-xs text-slate-400">Official prompt reference</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6">
            <MindMapDiagram
              centralIdea={question.centralIdea}
              nodes={question.mindMapNodes}
              interactive={false}
            />
          </div>

          <div className="lg:col-span-6 space-y-3">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              Follow-up Questions:
            </span>
            {question.followUpQuestions.map((fu) => (
              <div key={fu.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                <p className="text-xs font-bold text-slate-800">
                  #{fu.questionNumber}. {fu.question}
                </p>
                {fu.guideTips && (
                  <p className="text-[11px] text-slate-500 italic">
                    💡 Strategy: {fu.guideTips}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Model Answer B1 vs B2 Comparison Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800">
                Official Benchmark Model Answers & Audio Playback
              </h3>
              <p className="text-xs text-slate-500">
                Compare your spoken response against standard Band B1 and Band B2 benchmarks
              </p>
            </div>
          </div>

          {/* Level Switcher & Speed Controller */}
          <div className="flex items-center gap-3">
            <TtsSpeedControl />
            <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200">
              <button
                onClick={() => setSelectedBand("B1")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  selectedBand === "B1" ? "bg-amber-600 text-white shadow" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Band B1 (4.0-5.5)
              </button>
              <button
                onClick={() => setSelectedBand("B2")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  selectedBand === "B2" ? "bg-indigo-600 text-white shadow" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Band B2 (6.0-8.0)
              </button>
            </div>
          </div>
        </div>

        {/* Model Answer Body & Voice Playback */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Band {selectedBand} Complete Model Answer Transcript:
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => speakText(selectedBand === "B1" ? question.modelAnswerB1 : question.modelAnswerB2)}
                className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Listen Model Audio (British Female)</span>
              </button>
              <button
                onClick={stopSpeaking}
                className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs"
                title="Stop Audio"
              >
                Stop
              </button>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs sm:text-sm text-slate-800 leading-relaxed font-serif space-y-3">
            {(selectedBand === "B1" ? question.modelAnswerB1 : question.modelAnswerB2)
              .split("\n\n")
              .map((p, i) => (
                <p key={i}>{p}</p>
              ))}
          </div>
        </div>

        {/* VSTEP Part 3 Scoring Rubric Self-Checklist */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            VSTEP Part 3 Self-Evaluation Checklist:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <span className="font-bold text-indigo-600 block">1. Fluency & Coherence</span>
              <p className="text-slate-600">Maintained continuous flow without long hesitations or pauses across the full 4 minutes.</p>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <span className="font-bold text-emerald-600 block">2. Topic Development</span>
              <p className="text-slate-600">Covered all 3 mind map ideas, expanded 1 own idea, and clearly answered the 3 follow-up questions.</p>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
              <span className="font-bold text-amber-600 block">3. Lexical Resource</span>
              <p className="text-slate-600">Used natural topic collocations and academic transition signposts smoothly.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
