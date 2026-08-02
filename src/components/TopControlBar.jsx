import React from "react";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft, 
  RefreshCw, 
  Edit3, 
  Sliders,
  CheckCircle
} from "lucide-react";

export default function TopControlBar({
  mode,
  setMode,
  arraySize,
  setArraySize,
  speed,
  setSpeed,
  isRunning,
  currentStepIdx,
  stepsLength,
  isEditingArray,
  setIsEditingArray,
  generateNewArray,
  start,
  pause,
  reset,
  stepForward,
  stepBackward
}) {
  // Convert delay speed (ms) to percentage (1-100)
  // 10ms -> 100% (fast), 1010ms -> 1% (slow)
  const speedPercentage = Math.round((1010 - speed) / 10);

  const handleSpeedChange = (e) => {
    const pct = parseInt(e.target.value);
    const delay = 1010 - pct * 10;
    setSpeed(delay);
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
  };

  return (
    <div className="bg-editor-panel border-b border-editor-border p-3 flex flex-wrap gap-4 items-center justify-between z-10 select-none">
      
      {/* 1. Mode Switcher (Segmented Control) */}
      <div className="flex bg-editor-bg p-1 rounded-lg border border-editor-border/80 text-[11px] font-medium shrink-0">
        <button
          onClick={() => handleModeChange("automatic")}
          className={`px-3 py-1.5 rounded-md transition-all duration-150 ${
            mode === "automatic"
              ? "bg-blue-600 text-white font-semibold shadow"
              : "text-editor-muted hover:text-white"
          }`}
        >
          Automatic
        </button>
        <button
          onClick={() => handleModeChange("step")}
          className={`px-3 py-1.5 rounded-md transition-all duration-150 ${
            mode === "step"
              ? "bg-blue-600 text-white font-semibold shadow"
              : "text-editor-muted hover:text-white"
          }`}
        >
          Step-by-Step
        </button>
        <button
          onClick={() => handleModeChange("tutor")}
          className={`px-3 py-1.5 rounded-md transition-all duration-150 ${
            mode === "tutor"
              ? "bg-purple-600 text-white font-semibold shadow"
              : "text-editor-muted hover:text-white"
          }`}
        >
          Interactive Tutor
        </button>
        <button
          onClick={() => handleModeChange("challenge")}
          className={`px-3 py-1.5 rounded-md transition-all duration-150 ${
            mode === "challenge"
              ? "bg-red-600 text-white font-semibold shadow"
              : "text-editor-muted hover:text-white"
          }`}
        >
          Challenge
        </button>
      </div>

      {/* 2. Playback & Step Controls */}
      <div className="flex items-center gap-2 bg-editor-bg p-1 rounded-lg border border-editor-border/60">
        <button
          onClick={stepBackward}
          disabled={currentStepIdx === 0 || mode === "tutor" || mode === "challenge"}
          className="p-1.5 rounded hover:bg-editor-highlight text-editor-text disabled:opacity-30 disabled:hover:bg-transparent transition-all"
          title="Step Backward (Left Arrow)"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {mode === "automatic" && (
          isRunning ? (
            <button
              onClick={pause}
              className="px-3 py-1.5 bg-yellow-600/80 hover:bg-yellow-600 text-white rounded font-medium text-xs flex items-center gap-1 transition-all"
              title="Pause (Spacebar)"
            >
              <Pause className="w-3.5 h-3.5 fill-current" />
              <span>Pause</span>
            </button>
          ) : (
            <button
              onClick={start}
              className="px-3 py-1.5 bg-green-600 hover:bg-green-500 text-white rounded font-medium text-xs flex items-center gap-1 transition-all"
              title="Start / Resume (Spacebar)"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{currentStepIdx > 0 ? "Resume" : "Start"}</span>
            </button>
          )
        )}

        <button
          onClick={stepForward}
          disabled={stepsLength === 0 || currentStepIdx === stepsLength - 1 || mode === "tutor" || mode === "challenge"}
          className="p-1.5 rounded hover:bg-editor-highlight text-editor-text disabled:opacity-30 disabled:hover:bg-transparent transition-all"
          title="Step Forward (Right Arrow)"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          onClick={reset}
          className="p-1.5 rounded hover:bg-editor-highlight text-editor-text transition-all"
          title="Reset Visualization"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* 3. Array Configurations Slider Deck */}
      <div className="flex items-center gap-4 bg-editor-bg/40 px-3 py-1.5 rounded-lg border border-editor-border/40 flex-wrap">
        
        {/* Generate Array Button */}
        <button
          onClick={() => generateNewArray()}
          disabled={mode === "tutor" || mode === "challenge" || isRunning}
          className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-600/90 hover:bg-blue-600 text-white text-xs font-semibold rounded shadow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <RefreshCw className="w-3 h-3" />
          <span>New Data</span>
        </button>

        {/* Array Size Slider */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-editor-muted">Size:</span>
          <input
            type="range"
            min="5"
            max="30"
            disabled={mode === "tutor" || mode === "challenge" || isRunning}
            value={arraySize}
            onChange={(e) => setArraySize(parseInt(e.target.value))}
            className="w-16 sm:w-20 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          />
          <span className="text-xs font-mono text-blue-400 w-4 block text-center">
            {arraySize}
          </span>
        </div>

        {/* Speed Slider (only active in automatic mode) */}
        <div className="flex items-center gap-2 border-l border-editor-border/80 pl-4">
          <span className="text-[10px] text-editor-muted">Speed:</span>
          <input
            type="range"
            min="1"
            max="100"
            disabled={mode !== "automatic"}
            value={speedPercentage}
            onChange={handleSpeedChange}
            className="w-16 sm:w-20 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          />
          <span className="text-xs font-mono text-blue-400 w-8 block text-center">
            {speedPercentage}%
          </span>
        </div>

        {/* Edit Array Toggle Button */}
        <button
          onClick={() => setIsEditingArray(!isEditingArray)}
          disabled={mode === "tutor" || mode === "challenge" || isRunning}
          className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded border transition-all ${
            isEditingArray 
              ? "bg-yellow-600 border-yellow-500 text-white" 
              : "border-editor-border text-editor-muted hover:text-white"
          } disabled:opacity-40 disabled:cursor-not-allowed`}
          title="Toggle Manual Value Editing"
        >
          {isEditingArray ? (
            <>
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Done Editing</span>
            </>
          ) : (
            <>
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Array</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
}
