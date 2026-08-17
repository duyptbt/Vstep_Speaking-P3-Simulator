import React from "react";
import { MindMapNode, AppTheme } from "../types";
import { THEMES } from "../utils/theme";
import { Sparkles, PlusCircle, CheckCircle, Lightbulb } from "lucide-react";

interface MindMapDiagramProps {
  centralIdea: string;
  nodes: MindMapNode[];
  onSelectNode?: (node: MindMapNode) => void;
  selectedNodeId?: string | null;
  interactive?: boolean;
  currentTheme?: AppTheme;
}

export const MindMapDiagram: React.FC<MindMapDiagramProps> = ({
  centralIdea,
  nodes,
  onSelectNode,
  selectedNodeId,
  interactive = true,
  currentTheme = "light"
}) => {
  const theme = THEMES[currentTheme] || THEMES.light;
  const isLight = theme.isLight;

  const topNode = nodes.find((n) => n.position === "top") || nodes[0];
  const leftNode = nodes.find((n) => n.position === "left") || nodes[1];
  const bottomNode = nodes.find((n) => n.position === "bottom") || nodes[2];
  const rightNode = nodes.find((n) => n.position === "right" || n.isOwnIdea) || nodes[3];

  const renderNodeBox = (node?: MindMapNode, positionLabel?: string) => {
    if (!node) return null;
    const isSelected = selectedNodeId === node.id;
    const isOwnIdea = node.isOwnIdea || node.title.toLowerCase().includes("own idea");

    let nodeStyle = "";
    if (isSelected) {
      nodeStyle = isLight
        ? "bg-amber-100/90 border-amber-500 text-amber-950 ring-2 ring-amber-400 shadow-md"
        : "bg-amber-500/20 border-amber-400 text-amber-200 ring-2 ring-amber-400/50 shadow-amber-500/20";
    } else if (isOwnIdea) {
      nodeStyle = isLight
        ? "bg-indigo-50/90 border-indigo-300 text-indigo-900 hover:border-indigo-500 hover:bg-indigo-100/70 shadow-xs"
        : "bg-indigo-950/40 border-indigo-500/40 text-indigo-200 hover:border-indigo-400 hover:bg-indigo-900/50";
    } else {
      nodeStyle = isLight
        ? "bg-white border-slate-300 text-slate-800 hover:border-slate-400 hover:bg-slate-50/80 shadow-xs"
        : "bg-slate-900/90 border-slate-700 text-slate-100 hover:border-slate-500 hover:bg-slate-800 shadow-sm";
    }

    return (
      <div
        onClick={() => interactive && onSelectNode && onSelectNode(node)}
        className={`relative transition-all duration-200 rounded-xl px-4 py-3 border text-center font-medium ${
          interactive ? "cursor-pointer hover:scale-[1.02] active:scale-[0.98]" : ""
        } ${nodeStyle}`}
      >
        <div className="flex items-center justify-center gap-1.5 mb-0.5">
          {isOwnIdea ? (
            <Sparkles className={`w-3.5 h-3.5 flex-shrink-0 ${isLight ? "text-indigo-600" : "text-indigo-400"}`} />
          ) : (
            <span className={`w-2 h-2 rounded-full flex-shrink-0 ${isLight ? "bg-amber-500" : "bg-amber-400"}`} />
          )}
          <span className="text-xs sm:text-sm font-bold tracking-wide">
            {node.title}
          </span>
        </div>

        {node.subPoints && node.subPoints.length > 0 && (
          <div className={`hidden sm:block mt-1 pt-1 border-t text-[10px] space-y-0.5 ${
            isLight ? "border-slate-200 text-slate-600" : "border-slate-700/50 text-slate-400"
          }`}>
            {node.subPoints.slice(0, 2).map((sp, idx) => (
              <p key={idx} className="truncate">• {sp}</p>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`w-full border rounded-2xl p-4 sm:p-6 select-none relative overflow-hidden transition-colors duration-200 ${
      isLight
        ? "bg-slate-50/90 border-slate-200 shadow-xs"
        : "bg-slate-950/70 border-slate-800 shadow-inner"
    }`}>
      {/* Background Subtle Grid Texture */}
      <div className={`absolute inset-0 [background-size:16px_16px] pointer-events-none ${
        isLight
          ? "bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] opacity-60"
          : "bg-[radial-gradient(#334155_1px,transparent_1px)] opacity-20"
      }`} />

      {/* Mind Map Layout Container */}
      <div className="relative max-w-lg mx-auto py-2">
        
        {/* TOP NODE */}
        <div className="flex justify-center mb-6">
          <div className="w-64 max-w-full">
            {renderNodeBox(topNode, "Top Idea")}
          </div>
        </div>

        {/* MIDDLE ROW: LEFT NODE <--- CENTRAL IDEA ---> RIGHT NODE */}
        <div className="flex items-center justify-between gap-2 sm:gap-4 my-2">
          
          {/* LEFT NODE */}
          <div className="w-44 sm:w-52 flex-1">
            {renderNodeBox(leftNode, "Left Idea")}
          </div>

          {/* SVG Connector Left */}
          <div className={`hidden sm:flex items-center justify-center w-8 ${isLight ? "text-slate-400" : "text-slate-600"}`}>
            <svg className="w-full h-4" viewBox="0 0 40 10">
              <line x1="0" y1="5" x2="40" y2="5" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
            </svg>
          </div>

          {/* CENTER BOX (EATING OUT / CENTRAL TOPIC) */}
          <div className="w-48 sm:w-56 flex-shrink-0 z-10">
            <div className={`rounded-xl p-3 sm:p-4 text-center transform transition hover:scale-105 ${
              isLight
                ? "bg-slate-900 text-white border-2 border-slate-900 shadow-md"
                : "bg-white text-slate-900 border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,0.9)]"
            }`}>
              <span className={`text-[10px] font-extrabold uppercase tracking-widest block mb-0.5 ${
                isLight ? "text-amber-400" : "text-slate-500"
              }`}>
                Central Theme
              </span>
              <h4 className={`text-sm sm:text-base font-black tracking-wider uppercase ${
                isLight ? "text-white" : "text-slate-950"
              }`}>
                {centralIdea}
              </h4>
            </div>
          </div>

          {/* SVG Connector Right */}
          <div className={`hidden sm:flex items-center justify-center w-8 ${isLight ? "text-slate-400" : "text-slate-600"}`}>
            <svg className="w-full h-4" viewBox="0 0 40 10">
              <line x1="0" y1="5" x2="40" y2="5" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
            </svg>
          </div>

          {/* RIGHT NODE [YOUR OWN IDEAS] */}
          <div className="w-44 sm:w-52 flex-1">
            {renderNodeBox(rightNode, "Right Idea")}
          </div>

        </div>

        {/* BOTTOM NODE */}
        <div className="flex justify-center mt-6">
          <div className="w-64 max-w-full">
            {renderNodeBox(bottomNode, "Bottom Idea")}
          </div>
        </div>

        {/* Visual Connector Notice */}
        <div className="text-center mt-4">
          <span className={`text-[11px] italic font-medium ${isLight ? "text-slate-500" : "text-slate-400"}`}>
            💡 Tip: Develop all 3 suggested ideas + 1 of your own ideas in your 4-minute response.
          </span>
        </div>

      </div>
    </div>
  );
};
