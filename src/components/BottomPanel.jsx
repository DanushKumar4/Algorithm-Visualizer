import React from "react";
import { BookOpen, BarChart2 } from "lucide-react";

export default function BottomPanel({
  description,
  comparisons,
  swaps,
  passNumber,
  currentStepIdx,
  totalSteps,
  elapsedTime
}) {
  // Format elapsed time (ms) to s.ms format
  const formatTime = (ms) => {
    return (ms / 1000).toFixed(1) + "s";
  };

  return (
    <footer className="bg-editor-panel border-t border-editor-border h-32 flex divide-x divide-editor-border select-none shrink-0">
      
      {/* Narrative Explanation Block */}
      <div className="flex-1 p-4 flex gap-3 overflow-hidden">
        <div className="w-8 h-8 rounded bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
          <BookOpen className="w-4.5 h-4.5" />
        </div>
        
        <div className="overflow-y-auto flex-1 pr-2">
          <h3 className="text-[10px] font-bold text-white tracking-wide uppercase mb-1">
            Narrative Explanation Engine
          </h3>
          <p className="text-xs text-editor-text leading-relaxed font-sans font-normal">
            {description || "No execution details. Press Start to initialize visualization."}
          </p>
        </div>
      </div>

      {/* Execution Stats Block */}
      <div className="w-96 p-4 bg-editor-sidebar flex flex-col justify-between shrink-0">
        <h3 className="text-[10px] font-bold text-white tracking-wide uppercase mb-2 flex items-center gap-1.5">
          <BarChart2 className="w-4 h-4 text-blue-400" />
          Real-Time Statistics
        </h3>
        
        <div className="grid grid-cols-4 gap-2 flex-1">
          {/* Comparisons */}
          <div className="bg-editor-bg border border-editor-border/40 rounded p-1 flex flex-col justify-center items-center">
            <span className="text-[8px] text-editor-muted uppercase font-semibold">Comparisons</span>
            <span className="text-sm font-mono font-bold text-yellow-500">{comparisons}</span>
          </div>

          {/* Swaps/Shifts */}
          <div className="bg-editor-bg border border-editor-border/40 rounded p-1 flex flex-col justify-center items-center">
            <span className="text-[8px] text-editor-muted uppercase font-semibold">Swaps/Shifts</span>
            <span className="text-sm font-mono font-bold text-red-500">{swaps}</span>
          </div>

          {/* Time Elapsed */}
          <div className="bg-editor-bg border border-editor-border/40 rounded p-1 flex flex-col justify-center items-center">
            <span className="text-[8px] text-editor-muted uppercase font-semibold">Elapsed</span>
            <span className="text-sm font-mono font-bold text-green-500">{formatTime(elapsedTime)}</span>
          </div>

          {/* Operations count */}
          <div className="bg-editor-bg border border-editor-border/40 rounded p-1 flex flex-col justify-center items-center">
            <span className="text-[8px] text-editor-muted uppercase font-semibold">Total Ops</span>
            <span className="text-sm font-mono font-bold text-blue-400">{comparisons + swaps}</span>
          </div>
        </div>

        {/* Footer pass count */}
        <div className="flex justify-between items-center text-[10px] text-editor-muted mt-2 border-t border-editor-border/40 pt-1.5">
          <span>Current Pass: <strong className="text-white font-mono">{passNumber}</strong></span>
          <span>Timeline step: <strong className="text-white font-mono">{totalSteps > 0 ? currentStepIdx + 1 : 0} / {totalSteps}</strong></span>
        </div>
      </div>

    </footer>
  );
}
