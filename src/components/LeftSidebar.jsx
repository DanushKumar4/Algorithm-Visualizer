import React from "react";
import { BarChart3, Layers, Zap, Sliders, PlaySquare } from "lucide-react";
import { algorithmsRegistry } from "../algorithms";

// Visual icon mapping for each algorithm
const getAlgoIcon = (key) => {
  switch (key) {
    case "bubbleSort":
    case "selectionSort":
      return BarChart3;
    case "insertionSort":
      return Sliders;
    case "mergeSort":
    case "quickSort":
      return Zap;
    case "heapSort":
      return Layers;
    default:
      return PlaySquare;
  }
};

export default function LeftSidebar({
  selectedAlgorithmKey,
  setSelectedAlgorithmKey
}) {
  return (
    <aside className="w-64 bg-editor-sidebar border-r border-editor-border flex flex-col h-full overflow-hidden select-none shrink-0">
      
      {/* Brand/Explorer Section */}
      <div className="px-4 py-3 border-b border-editor-border bg-editor-bg/40">
        <span className="text-[10px] font-bold text-editor-muted uppercase tracking-wider block">
          Algorithm Explorer
        </span>
      </div>

      {/* Sorting Algorithm List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        <div>
          <span className="text-[11px] font-bold text-editor-muted uppercase tracking-wider px-2 block mb-2">
            Sorting Algorithms
          </span>
          <nav className="space-y-1">
            {Object.entries(algorithmsRegistry).map(([key, algo]) => {
              const Icon = getAlgoIcon(key);
              const isActive = selectedAlgorithmKey === key;

              return (
                <button
                  key={key}
                  onClick={() => setSelectedAlgorithmKey(key)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left text-xs transition-all duration-150 group border ${
                    isActive
                      ? "bg-blue-600 border-blue-500 text-white font-medium shadow-md shadow-blue-900/30"
                      : "border-transparent text-editor-text hover:bg-editor-highlight hover:text-white"
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-white animate-pulse" : "text-editor-muted group-hover:text-white"
                  }`} />
                  <span className="truncate">{algo.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Sidebar Footer Details */}
      <div className="p-3 border-t border-editor-border bg-editor-bg/20 text-[10px] text-editor-muted space-y-1">
        <div className="flex justify-between">
          <span>Active Registry:</span>
          <span className="text-editor-text font-semibold">8 Algorithms</span>
        </div>
        <div className="flex justify-between">
          <span>Visual Theme:</span>
          <span className="text-editor-text">GitHub Dark IDE</span>
        </div>
      </div>
    </aside>
  );
}
