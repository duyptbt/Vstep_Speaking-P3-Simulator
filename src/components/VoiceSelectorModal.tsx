import React, { useState, useEffect } from "react";
import {
  VoiceOption,
  getAvailableVoiceOptions,
  getSelectedTTSVoice,
  setSelectedTTSVoice,
  getTTSPlaybackRate,
  setTTSPlaybackRate,
  TTS_SPEED_OPTIONS,
  previewVoice,
  stopSpeaking,
  isSpeaking
} from "../utils/tts";
import { THEMES } from "../utils/theme";
import { AppTheme } from "../types";
import {
  X,
  Volume2,
  Square,
  Check,
  Sparkles,
  Gauge,
  User,
  Globe,
  Radio,
  Music,
  Headphones
} from "lucide-react";

interface VoiceSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme?: AppTheme;
}

export const VoiceSelectorModal: React.FC<VoiceSelectorModalProps> = ({
  isOpen,
  onClose,
  currentTheme = "light"
}) => {
  const theme = THEMES[currentTheme] || THEMES.light;
  const isLight = theme.isLight;

  const [voices, setVoices] = useState<VoiceOption[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>("");
  const [currentSpeed, setCurrentSpeed] = useState<number>(() => getTTSPlaybackRate());
  const [previewingVoiceUri, setPreviewingVoiceUri] = useState<string | null>(null);
  const [filterRegion, setFilterRegion] = useState<string>("all");

  useEffect(() => {
    if (!isOpen) return;

    const load = () => {
      const available = getAvailableVoiceOptions();
      setVoices(available);
      const current = getSelectedTTSVoice();
      if (current) {
        setSelectedVoiceName(current.name);
      }
    };

    load();

    const handleVoiceChange = () => {
      load();
    };

    window.addEventListener("vstep_tts_voice_changed", handleVoiceChange);
    return () => {
      window.removeEventListener("vstep_tts_voice_changed", handleVoiceChange);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelectVoice = (opt: VoiceOption) => {
    setSelectedVoiceName(opt.voice.name);
    setSelectedTTSVoice(opt.voice);
  };

  const handlePreview = (opt: VoiceOption, e: React.MouseEvent) => {
    e.stopPropagation();
    if (previewingVoiceUri === opt.voice.voiceURI) {
      stopSpeaking();
      setPreviewingVoiceUri(null);
    } else {
      setPreviewingVoiceUri(opt.voice.voiceURI);
      previewVoice(opt.voice, currentSpeed);
    }
  };

  const handleSpeedChange = (newRate: number) => {
    setCurrentSpeed(newRate);
    setTTSPlaybackRate(newRate);
  };

  // Filter voices
  const filteredVoices = voices.filter((v) => {
    if (filterRegion === "all") return true;
    if (filterRegion === "uk") return v.regionLabel.includes("British");
    if (filterRegion === "us") return v.regionLabel.includes("American");
    if (filterRegion === "au") return v.regionLabel.includes("Australian");
    if (filterRegion === "female") return v.gender === "female";
    if (filterRegion === "male") return v.gender === "male";
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className={`border rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl relative overflow-hidden transition-colors ${
        isLight ? "bg-white border-slate-200 text-slate-900" : "bg-slate-900 border-slate-800 text-white"
      }`}>
        
        {/* Modal Top Header */}
        <div className={`p-5 sm:p-6 border-b flex items-center justify-between ${isLight ? "border-slate-200" : "border-slate-800"}`}>
          <div className="flex items-center space-x-3">
            <div className={`p-2.5 rounded-2xl flex items-center justify-center border ${
              isLight ? "bg-amber-50 border-amber-200 text-amber-600" : "bg-amber-500/10 border-amber-500/30 text-amber-400"
            }`}>
              <Headphones className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base sm:text-xl font-extrabold tracking-tight">
                  Text-to-Speech Voice Library
                </h2>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                  isLight ? "bg-amber-100 text-amber-800 border-amber-300" : "bg-amber-500/20 text-amber-300 border-amber-500/30"
                }`}>
                  {voices.length} Voices Found
                </span>
              </div>
              <p className={`text-xs ${isLight ? "text-slate-500" : "text-slate-400"} mt-0.5`}>
                Select your preferred English accent and examiner voice for questions & model answers.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            className={`p-2 rounded-xl transition ${
              isLight ? "text-slate-400 hover:text-slate-700 hover:bg-slate-100" : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Speech Speed Controller inside modal */}
        <div className={`px-5 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
          isLight ? "bg-slate-50 border-slate-200" : "bg-slate-950/60 border-slate-800"
        }`}>
          <div className="flex items-center space-x-2">
            <Gauge className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Playback Speed:
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TTS_SPEED_OPTIONS.map((opt) => {
              const isSelected = Math.abs(currentSpeed - opt.value) < 0.01;
              return (
                <button
                  key={opt.value}
                  onClick={() => handleSpeedChange(opt.value)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg transition border ${
                    isSelected
                      ? "bg-amber-600 border-amber-600 text-white shadow-xs"
                      : isLight
                      ? "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"
                      : "bg-slate-800 border-slate-700 text-slate-300 hover:text-white"
                  }`}
                >
                  {opt.value}x
                </button>
              );
            })}
          </div>
        </div>

        {/* Region & Accent Filter Bar */}
        <div className={`px-5 py-2.5 border-b flex flex-wrap gap-1.5 text-xs ${
          isLight ? "border-slate-100 bg-white" : "border-slate-800 bg-slate-900"
        }`}>
          <span className={`text-[11px] font-semibold flex items-center mr-1 ${isLight ? "text-slate-500" : "text-slate-400"}`}>
            Filter:
          </span>
          <button
            onClick={() => setFilterRegion("all")}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
              filterRegion === "all"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : isLight ? "bg-slate-100 text-slate-600 hover:bg-slate-200" : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            All Voices ({voices.length})
          </button>
          <button
            onClick={() => setFilterRegion("uk")}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
              filterRegion === "uk"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : isLight ? "bg-slate-100 text-slate-600 hover:bg-slate-200" : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            🇬🇧 British (UK)
          </button>
          <button
            onClick={() => setFilterRegion("us")}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
              filterRegion === "us"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : isLight ? "bg-slate-100 text-slate-600 hover:bg-slate-200" : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            🇺🇸 American (US)
          </button>
          <button
            onClick={() => setFilterRegion("female")}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
              filterRegion === "female"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : isLight ? "bg-slate-100 text-slate-600 hover:bg-slate-200" : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            👩 Female
          </button>
          <button
            onClick={() => setFilterRegion("male")}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
              filterRegion === "male"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : isLight ? "bg-slate-100 text-slate-600 hover:bg-slate-200" : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            👨 Male
          </button>
        </div>

        {/* Scrollable Voice Cards List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-2.5 min-h-[300px] max-h-[460px]">
          {filteredVoices.map((opt) => {
            const isSelected = selectedVoiceName === opt.voice.name;
            const isPreviewing = previewingVoiceUri === opt.voice.voiceURI;

            return (
              <div
                key={opt.voice.voiceURI || opt.voice.name}
                onClick={() => handleSelectVoice(opt)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  isSelected
                    ? isLight
                      ? "bg-amber-50/90 border-amber-400 shadow-sm ring-1 ring-amber-400"
                      : "bg-amber-500/15 border-amber-500/40 shadow-sm ring-1 ring-amber-500/40"
                    : isLight
                    ? "bg-slate-50/80 border-slate-200 hover:border-slate-300 hover:bg-slate-100/70"
                    : "bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60"
                }`}
              >
                {/* Voice Info */}
                <div className="flex items-center space-x-3">
                  <div className="text-xl flex-shrink-0">
                    {opt.flag}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className={`text-xs sm:text-sm font-bold ${
                        isSelected ? (isLight ? "text-amber-900" : "text-amber-300") : ""
                      }`}>
                        {opt.name}
                      </h4>

                      {opt.isRecommended && (
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase flex items-center gap-1 ${
                          isLight ? "bg-emerald-100 text-emerald-800 border border-emerald-300" : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        }`}>
                          <Sparkles className="w-2.5 h-2.5" />
                          Recommended for VSTEP
                        </span>
                      )}

                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                        isLight ? "bg-slate-200 text-slate-700" : "bg-slate-800 text-slate-400"
                      }`}>
                        {opt.gender === "female" ? "👩 Female" : opt.gender === "male" ? "👨 Male" : "🗣️ Standard"}
                      </span>
                    </div>

                    <p className={`text-[11px] ${isLight ? "text-slate-500" : "text-slate-400"} mt-0.5`}>
                      {opt.regionLabel} • <span className="font-mono text-[10px]">{opt.lang}</span>
                    </p>
                  </div>
                </div>

                {/* Right Actions: Test Sample & Select Indicator */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={(e) => handlePreview(opt, e)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
                      isPreviewing
                        ? "bg-rose-600 text-white border-rose-600 animate-pulse"
                        : isLight
                        ? "bg-white hover:bg-slate-100 text-slate-700 border-slate-200"
                        : "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700"
                    }`}
                    title="Preview Voice"
                  >
                    {isPreviewing ? (
                      <>
                        <Square className="w-3 h-3 fill-current" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span>Test</span>
                      </>
                    )}
                  </button>

                  <div className={`w-7 h-7 rounded-xl flex items-center justify-center border transition ${
                    isSelected
                      ? "bg-amber-500 text-white border-amber-500 shadow-xs"
                      : isLight
                      ? "border-slate-300 text-transparent"
                      : "border-slate-700 text-transparent"
                  }`}>
                    <Check className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}

          {filteredVoices.length === 0 && (
            <div className="text-center py-12 text-slate-500">
              <p className="text-sm">No voices match your filter.</p>
            </div>
          )}
        </div>

        {/* Bottom Bar */}
        <div className={`p-4 border-t flex items-center justify-between ${
          isLight ? "bg-slate-50 border-slate-200" : "bg-slate-950 border-slate-800"
        }`}>
          <div className="text-xs text-slate-500">
            Active: <strong className={isLight ? "text-amber-800" : "text-amber-400"}>{selectedVoiceName || "Default Voice"}</strong> ({currentSpeed}x)
          </div>

          <button
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-bold text-xs shadow-md shadow-amber-600/30 transition"
          >
            Apply & Done
          </button>
        </div>

      </div>
    </div>
  );
};
