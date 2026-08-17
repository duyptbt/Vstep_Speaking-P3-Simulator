import { AppTheme } from "../types";

export interface ThemeConfig {
  id: AppTheme;
  name: string;
  isLight: boolean;
  canvasBg: string;
  headerBg: string;
  headerBorder: string;
  cardBg: string;
  cardBorder: string;
  subCardBg: string;
  subCardBorder: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  inputBg: string;
  inputBorder: string;
  inputText: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  btnPrimary: string;
  mindMapBg: string;
  mindMapNodeBg: string;
  mindMapNodeBorder: string;
  mindMapNodeText: string;
}

export const THEMES: Record<AppTheme, ThemeConfig> = {
  light: {
    id: "light",
    name: "Academic Light (Crisp White)",
    isLight: true,
    canvasBg: "bg-slate-100 text-slate-900",
    headerBg: "bg-white/95 backdrop-blur-md",
    headerBorder: "border-slate-200",
    cardBg: "bg-white border-slate-200 text-slate-900 shadow-sm",
    cardBorder: "border-slate-200",
    subCardBg: "bg-slate-50 border-slate-200 text-slate-800",
    subCardBorder: "border-slate-200",
    textPrimary: "text-slate-900",
    textSecondary: "text-slate-700",
    textMuted: "text-slate-500",
    inputBg: "bg-white text-slate-900 placeholder:text-slate-400",
    inputBorder: "border-slate-300 focus:border-amber-500 focus:ring-amber-500/20",
    inputText: "text-slate-900",
    accentText: "text-amber-600",
    accentBg: "bg-amber-50",
    accentBorder: "border-amber-200",
    btnPrimary: "bg-amber-600 hover:bg-amber-500 text-white shadow-sm",
    mindMapBg: "bg-slate-50/90 border-slate-200",
    mindMapNodeBg: "bg-white border-slate-300 text-slate-800 hover:border-slate-400 hover:bg-slate-50 shadow-xs",
    mindMapNodeBorder: "border-slate-300",
    mindMapNodeText: "text-slate-800"
  },
  warm: {
    id: "warm",
    name: "Warm Ivory (Paper Tone)",
    isLight: true,
    canvasBg: "bg-[#FBF9F5] text-stone-900",
    headerBg: "bg-[#F5F2EB]/95 backdrop-blur-md",
    headerBorder: "border-[#E7E2D6]",
    cardBg: "bg-white border-[#E8E3D8] text-stone-900 shadow-sm",
    cardBorder: "border-[#E8E3D8]",
    subCardBg: "bg-[#FAF7F0] border-[#E8E3D8] text-stone-800",
    subCardBorder: "border-[#E8E3D8]",
    textPrimary: "text-stone-900",
    textSecondary: "text-stone-700",
    textMuted: "text-stone-500",
    inputBg: "bg-[#FFFDF9] text-stone-900 placeholder:text-stone-400",
    inputBorder: "border-[#DFD9CB] focus:border-amber-600 focus:ring-amber-600/20",
    inputText: "text-stone-900",
    accentText: "text-amber-700",
    accentBg: "bg-amber-50",
    accentBorder: "border-amber-200",
    btnPrimary: "bg-amber-700 hover:bg-amber-600 text-white shadow-sm",
    mindMapBg: "bg-[#F5F1E8]/90 border-[#E5DFD2]",
    mindMapNodeBg: "bg-white border-[#DDD5C5] text-stone-800 hover:border-stone-400 hover:bg-[#FAF8F3] shadow-xs",
    mindMapNodeBorder: "border-[#DDD5C5]",
    mindMapNodeText: "text-stone-800"
  },
  slate: {
    id: "slate",
    name: "Modern Cool Gray (Soft Light)",
    isLight: true,
    canvasBg: "bg-slate-200/70 text-slate-900",
    headerBg: "bg-white/95 backdrop-blur-md",
    headerBorder: "border-slate-300",
    cardBg: "bg-white border-slate-300 text-slate-900 shadow-sm",
    cardBorder: "border-slate-300",
    subCardBg: "bg-slate-50 border-slate-200 text-slate-800",
    subCardBorder: "border-slate-200",
    textPrimary: "text-slate-900",
    textSecondary: "text-slate-700",
    textMuted: "text-slate-500",
    inputBg: "bg-slate-50 text-slate-900 placeholder:text-slate-400",
    inputBorder: "border-slate-300 focus:border-indigo-600 focus:ring-indigo-600/20",
    inputText: "text-slate-900",
    accentText: "text-indigo-600",
    accentBg: "bg-indigo-50",
    accentBorder: "border-indigo-200",
    btnPrimary: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm",
    mindMapBg: "bg-slate-100/90 border-slate-300",
    mindMapNodeBg: "bg-white border-slate-300 text-slate-800 hover:border-slate-400 hover:bg-slate-50 shadow-xs",
    mindMapNodeBorder: "border-slate-300",
    mindMapNodeText: "text-slate-800"
  },
  midnight: {
    id: "midnight",
    name: "Midnight Dark (Default Dark)",
    isLight: false,
    canvasBg: "bg-slate-950 text-slate-100",
    headerBg: "bg-slate-900/95 backdrop-blur-md",
    headerBorder: "border-slate-800",
    cardBg: "bg-slate-900 border-slate-800 text-slate-100 shadow-xl",
    cardBorder: "border-slate-800",
    subCardBg: "bg-slate-800/80 border-slate-700/80 text-slate-200",
    subCardBorder: "border-slate-700/80",
    textPrimary: "text-white",
    textSecondary: "text-slate-200",
    textMuted: "text-slate-400",
    inputBg: "bg-slate-950/90 text-slate-100 placeholder:text-slate-500",
    inputBorder: "border-slate-700 focus:border-amber-500 focus:ring-amber-500/20",
    inputText: "text-slate-100",
    accentText: "text-amber-400",
    accentBg: "bg-amber-500/20",
    accentBorder: "border-amber-500/30",
    btnPrimary: "bg-amber-600 hover:bg-amber-500 text-white shadow-amber-600/30",
    mindMapBg: "bg-slate-950/70 border-slate-800",
    mindMapNodeBg: "bg-slate-900/90 border-slate-700 text-slate-100 hover:border-slate-500 hover:bg-slate-800 shadow-sm",
    mindMapNodeBorder: "border-slate-700",
    mindMapNodeText: "text-slate-100"
  },
  sunset: {
    id: "sunset",
    name: "Sunset Twilight (Warm Dark)",
    isLight: false,
    canvasBg: "bg-stone-950 text-stone-100",
    headerBg: "bg-stone-900/95 backdrop-blur-md",
    headerBorder: "border-stone-800",
    cardBg: "bg-stone-900 border-stone-800 text-stone-100 shadow-xl",
    cardBorder: "border-stone-800",
    subCardBg: "bg-stone-800/80 border-stone-700/80 text-stone-200",
    subCardBorder: "border-stone-700/80",
    textPrimary: "text-white",
    textSecondary: "text-stone-200",
    textMuted: "text-stone-400",
    inputBg: "bg-stone-950/90 text-stone-100 placeholder:text-stone-500",
    inputBorder: "border-stone-700 focus:border-amber-500 focus:ring-amber-500/20",
    inputText: "text-stone-100",
    accentText: "text-amber-400",
    accentBg: "bg-amber-500/20",
    accentBorder: "border-amber-500/30",
    btnPrimary: "bg-amber-600 hover:bg-amber-500 text-white shadow-amber-600/30",
    mindMapBg: "bg-stone-950/70 border-stone-800",
    mindMapNodeBg: "bg-stone-900/90 border-stone-700 text-stone-100 hover:border-stone-500 hover:bg-stone-800 shadow-sm",
    mindMapNodeBorder: "border-stone-700",
    mindMapNodeText: "text-stone-100"
  },
  emerald: {
    id: "emerald",
    name: "Emerald Zen (Deep Green Dark)",
    isLight: false,
    canvasBg: "bg-zinc-950 text-zinc-100",
    headerBg: "bg-zinc-900/95 backdrop-blur-md",
    headerBorder: "border-zinc-800",
    cardBg: "bg-zinc-900 border-zinc-800 text-zinc-100 shadow-xl",
    cardBorder: "border-zinc-800",
    subCardBg: "bg-zinc-800/80 border-zinc-700/80 text-zinc-200",
    subCardBorder: "border-zinc-700/80",
    textPrimary: "text-white",
    textSecondary: "text-zinc-200",
    textMuted: "text-zinc-400",
    inputBg: "bg-zinc-950/90 text-zinc-100 placeholder:text-zinc-500",
    inputBorder: "border-zinc-700 focus:border-emerald-500 focus:ring-emerald-500/20",
    inputText: "text-zinc-100",
    accentText: "text-emerald-400",
    accentBg: "bg-emerald-500/20",
    accentBorder: "border-emerald-500/30",
    btnPrimary: "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30",
    mindMapBg: "bg-zinc-950/70 border-zinc-800",
    mindMapNodeBg: "bg-zinc-900/90 border-zinc-700 text-zinc-100 hover:border-zinc-500 hover:bg-zinc-800 shadow-sm",
    mindMapNodeBorder: "border-zinc-700",
    mindMapNodeText: "text-zinc-100"
  }
};
