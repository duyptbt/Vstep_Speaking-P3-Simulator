import React, { useState, useEffect } from "react";
import {
  TTS_SPEED_OPTIONS,
  getTTSPlaybackRate,
  setTTSPlaybackRate,
  getSelectedTTSVoice
} from "../utils/tts";
import { Gauge, Headphones, Volume2 } from "lucide-react";

interface TtsSpeedControlProps {
  variant?: "compact" | "badge" | "full";
  className?: string;
  isLight?: boolean;
  onOpenVoiceSelector?: () => void;
}

export const TtsSpeedControl: React.FC<TtsSpeedControlProps> = ({
  variant = "compact",
  className = "",
  isLight,
  onOpenVoiceSelector
}) => {
  const [currentSpeed, setCurrentSpeed] = useState<number>(() => getTTSPlaybackRate());
  const [activeVoiceName, setActiveVoiceName] = useState<string>("");

  useEffect(() => {
    const updateVoice = () => {
      const v = getSelectedTTSVoice();
      if (v) {
        setActiveVoiceName(v.name.replace(/Google\s+|Microsoft\s+|Apple\s+/gi, "").trim());
      }
    };

    updateVoice();

    const handleSpeedChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ rate: number }>;
      if (customEvent.detail && customEvent.detail.rate) {
        setCurrentSpeed(customEvent.detail.rate);
      }
    };

    const handleVoiceChange = () => {
      updateVoice();
    };

    window.addEventListener("vstep_tts_speed_changed", handleSpeedChange);
    window.addEventListener("vstep_tts_voice_changed", handleVoiceChange);
    return () => {
      window.removeEventListener("vstep_tts_speed_changed", handleSpeedChange);
      window.removeEventListener("vstep_tts_voice_changed", handleVoiceChange);
    };
  }, []);

  const handleChange = (newRate: number) => {
    setCurrentSpeed(newRate);
    setTTSPlaybackRate(newRate);
  };

  if (variant === "badge") {
    return (
      <div className={`inline-flex items-center gap-1.5 ${className}`}>
        {onOpenVoiceSelector && (
          <button
            onClick={onOpenVoiceSelector}
            className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-500/10 border border-amber-500/30 text-amber-600 hover:bg-amber-500/20 transition flex items-center gap-1"
            title="Browse all TTS Voices"
          >
            <Headphones className="w-3.5 h-3.5" />
            <span className="max-w-[120px] truncate">{activeVoiceName || "Voice Library"}</span>
          </button>
        )}
        <div className="inline-flex rounded-lg bg-slate-100 dark:bg-slate-800/80 p-0.5 border border-slate-200 dark:border-slate-700">
          {TTS_SPEED_OPTIONS.map((opt) => {
            const isSelected = Math.abs(currentSpeed - opt.value) < 0.01;
            return (
              <button
                key={opt.value}
                onClick={() => handleChange(opt.value)}
                className={`px-2 py-0.5 text-[11px] font-bold rounded transition ${
                  isSelected
                    ? "bg-amber-500 text-white dark:text-slate-950 shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
                title={`Set TTS speech rate to ${opt.value}x`}
              >
                {opt.value}x
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Compact dropdown + Voice library trigger button
  return (
    <div className={`relative inline-flex items-center gap-1.5 ${className}`}>
      {onOpenVoiceSelector && (
        <button
          onClick={onOpenVoiceSelector}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 shadow-xs ${
            isLight
              ? "bg-white hover:bg-amber-50 text-slate-800 border-slate-300 hover:border-amber-400"
              : "bg-slate-800 hover:bg-slate-750 text-amber-300 border-slate-700 hover:border-amber-500/50"
          }`}
          title="Browse All TTS Voices (British, US, AU & more)"
        >
          <Headphones className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span className="max-w-[100px] sm:max-w-[130px] truncate hidden sm:inline">
            {activeVoiceName || "Voices"}
          </span>
        </button>
      )}

      <div className="relative">
        <select
          value={currentSpeed}
          onChange={(e) => handleChange(parseFloat(e.target.value))}
          className="appearance-none pl-7 pr-6 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-amber-300 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold focus:outline-none focus:ring-1 focus:ring-amber-500 cursor-pointer transition shadow-xs"
          title="Adjust TTS Voice Playback Speed"
        >
          {TTS_SPEED_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
              Speed: {opt.label}
            </option>
          ))}
        </select>
        <Gauge className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
    </div>
  );
};
