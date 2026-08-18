import React from "react";
import { AppMode, QuestionSet, AppTheme, AppLayout } from "../types";
import { QUESTION_SETS } from "../data/questionSets";
import { THEMES } from "../utils/theme";
import { TtsSpeedControl } from "./TtsSpeedControl";
import {
  Clock,
  Sparkles,
  HelpCircle,
  FolderDown,
  Layers,
  ChevronDown,
  Compass,
  Bus,
  Utensils,
  Laptop,
  BookOpen,
  Split,
  Palette,
  RotateCcw,
  Sun,
  Moon,
  Columns,
  Rows,
  Headphones
} from "lucide-react";

interface HeaderProps {
  currentMode: AppMode;
  onSelectMode: (mode: AppMode) => void;
  selectedSet: QuestionSet;
  onSelectSet: (set: QuestionSet) => void;
  onOpenInstructions: () => void;
  onOpenAudioTool: () => void;
  onOpenVoiceSelector: () => void;
  currentTheme: AppTheme;
  onSelectTheme: (theme: AppTheme) => void;
  currentLayout?: AppLayout;
  onSelectLayout?: (layout: AppLayout) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentMode,
  onSelectMode,
  selectedSet,
  onSelectSet,
  onOpenInstructions,
  onOpenAudioTool,
  onOpenVoiceSelector,
  currentTheme,
  onSelectTheme,
  currentLayout = "split",
  onSelectLayout
}) => {
  const theme = THEMES[currentTheme] || THEMES.light;
  const isLight = theme.isLight;

  const getSetIcon = (iconName: string) => {
    switch (iconName) {
      case "Utensils":
        return <Utensils className="w-4 h-4 text-amber-500" />;
      case "Laptop":
        return <Laptop className="w-4 h-4 text-amber-500" />;
      case "Bus":
        return <Bus className="w-4 h-4 text-amber-500" />;
      default:
        return <Compass className="w-4 h-4 text-amber-500" />;
    }
  };

  const toggleQuickTheme = () => {
    if (isLight) {
      onSelectTheme("midnight");
    } else {
      onSelectTheme("light");
    }
  };

  return (
    <header className={`${theme.headerBg} border-b ${theme.headerBorder} sticky top-0 z-40 shadow-xs transition-colors duration-200`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        
        {/* Logo & App Branding */}
        <div className="flex items-center space-x-3">
          <div className={`p-2.5 rounded-2xl flex items-center justify-center shadow-xs border ${
            isLight
              ? "bg-amber-50 border-amber-200 text-amber-600"
              : "bg-amber-500/10 border-amber-500/30 text-amber-400"
          }`}>
            <Compass className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className={`text-base sm:text-lg font-extrabold ${theme.textPrimary} tracking-tight`}>
                VSTEP Speaking Part 3 Simulator
              </h1>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                isLight
                  ? "bg-amber-100 text-amber-800 border-amber-300"
                  : "bg-amber-500/20 text-amber-300 border-amber-500/30"
              }`}>
                Topic Development (5')
              </span>
            </div>
            <p className={`text-[11px] ${theme.textMuted}`}>
              1-Min Prep Timer + 4-Min Response Timer • Multi-Voice TTS & Themes
            </p>
          </div>
        </div>

        {/* Question Set Selection, Themes, Voices & Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          
          {/* Question Set Selector */}
          <div className="relative">
            <select
              value={selectedSet.id}
              onChange={(e) => {
                const found = QUESTION_SETS.find((s) => s.id === e.target.value);
                if (found) onSelectSet(found);
              }}
              className={`appearance-none pl-8 pr-7 py-1.5 border rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer transition shadow-xs ${
                isLight
                  ? "bg-white text-slate-800 border-slate-300 hover:border-slate-400"
                  : "bg-slate-800 text-slate-100 border-slate-700 hover:bg-slate-750"
              }`}
            >
              {QUESTION_SETS.map((set) => (
                <option key={set.id} value={set.id} className={isLight ? "bg-white text-slate-900" : "bg-slate-900 text-slate-100"}>
                  {set.title}
                </option>
              ))}
            </select>
            <div className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
              {getSetIcon(selectedSet.iconName)}
            </div>
            <ChevronDown className={`w-3.5 h-3.5 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none ${isLight ? "text-slate-500" : "text-slate-400"}`} />
          </div>

          {/* Mode Switcher Buttons */}
          <div className={`p-1 border rounded-xl flex items-center space-x-1 ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-slate-800/80 border-slate-700/80"
          }`}>
            <button
              onClick={() => onSelectMode("test")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                currentMode === "test"
                  ? "bg-amber-600 text-white shadow-xs"
                  : isLight ? "text-slate-600 hover:text-slate-900" : "text-slate-300 hover:text-white"
              }`}
            >
              <Split className="w-3.5 h-3.5" />
              <span>Test Mode</span>
            </button>

            <button
              onClick={() => onSelectMode("practice")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                currentMode === "practice"
                  ? "bg-indigo-600 text-white shadow-xs"
                  : isLight ? "text-slate-600 hover:text-slate-900" : "text-slate-300 hover:text-white"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Practice</span>
            </button>
          </div>

          {/* Layout Mode Switcher */}
          {onSelectLayout && (
            <div className={`p-1 border rounded-xl flex items-center space-x-1 ${
              isLight ? "bg-slate-100 border-slate-200" : "bg-slate-800/80 border-slate-700/80"
            }`} title="Switch layout">
              <button
                onClick={() => onSelectLayout("split")}
                className={`p-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                  currentLayout === "split"
                    ? "bg-amber-600 text-white shadow-xs"
                    : isLight ? "text-slate-600 hover:text-slate-900" : "text-slate-300 hover:text-white"
                }`}
                title="Split View"
              >
                <Columns className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onSelectLayout("stacked")}
                className={`p-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                  currentLayout === "stacked"
                    ? "bg-amber-600 text-white shadow-xs"
                    : isLight ? "text-slate-600 hover:text-slate-900" : "text-slate-300 hover:text-white"
                }`}
                title="Stacked View"
              >
                <Rows className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Quick Light / Dark Toggle Button */}
          <button
            onClick={toggleQuickTheme}
            className={`p-2 border rounded-xl transition flex items-center justify-center ${
              isLight
                ? "bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200"
                : "bg-slate-800 hover:bg-slate-700 text-amber-400 border-slate-700"
            }`}
            title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
          >
            {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          {/* Theme Dropdown Selector */}
          <div className="relative">
            <select
              value={currentTheme}
              onChange={(e) => onSelectTheme(e.target.value as AppTheme)}
              className={`appearance-none pl-7 pr-6 py-1.5 border rounded-xl text-xs font-semibold focus:outline-none cursor-pointer transition shadow-xs ${
                isLight
                  ? "bg-white text-slate-800 border-slate-300 hover:border-slate-400"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"
              }`}
            >
              <option value="light">☀️ Academic Light (White)</option>
              <option value="warm">📜 Warm Ivory (Paper)</option>
              <option value="slate">🔘 Modern Cool Gray</option>
              <option value="midnight">🌙 Midnight Dark</option>
              <option value="sunset">🌇 Sunset Twilight</option>
              <option value="emerald">🌲 Emerald Zen</option>
            </select>
            <Palette className={`w-3.5 h-3.5 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none ${isLight ? "text-slate-500" : "text-slate-400"}`} />
          </div>

          {/* TTS Voice Library & Speed Controller */}
          <TtsSpeedControl isLight={isLight} onOpenVoiceSelector={onOpenVoiceSelector} />

          {/* Audio Merger & Downloader Tool Modal Button */}
          <button
            onClick={onOpenAudioTool}
            className={`p-2 border rounded-xl transition flex items-center gap-1 text-xs font-bold ${
              isLight
                ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200"
                : "bg-slate-800/80 hover:bg-slate-700 text-emerald-400 border-slate-700/80"
            }`}
            title="Questions & Audio Downloader"
          >
            <Layers className="w-4 h-4" />
          </button>

          {/* Instructions Modal Button */}
          <button
            onClick={onOpenInstructions}
            className={`p-2 border rounded-xl transition ${
              isLight
                ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                : "bg-slate-800/80 hover:bg-slate-700 text-amber-300 border-slate-700/80"
            }`}
            title="Format Instructions"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

        </div>

      </div>
    </header>
  );
};
