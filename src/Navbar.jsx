import React, { useState } from "react";
import { GitBranch, Info, HelpCircle, Code } from "lucide-react";
import { algorithmsRegistry } from "./algorithms";

export default function Navbar({
  selectedAlgorithmKey,
  setSelectedAlgorithmKey,
  generateNewArray
}) {
  const [showAbout, setShowAbout] = useState(false);

  const handleAlgoSelect = (key) => {
    setSelectedAlgorithmKey(key);
  };

  return (
    <>
      <header className="bg-editor-sidebar border-b border-editor-border text-editor-text h-14 flex items-center justify-between px-4 sticky top-0 z-50 select-none backdrop-blur-md bg-opacity-95">
        
        {/* Left Side: Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg chatbot-glow shadow-md">
            AV
          </div>
          <div>
            <h1 className="font-semibold text-white tracking-wide text-sm flex items-center gap-2">
              AlgoVisualizer
              <span className="text-[10px] bg-editor-highlight border border-editor-border text-editor-muted font-normal px-2 py-0.5 rounded">
                v1.2.0
              </span>
            </h1>
          </div>
        </div>

        {/* Center: Selected Algorithm Tab Bar */}
        <div className="hidden lg:flex items-center gap-1 overflow-x-auto max-w-2xl px-2">
          {Object.entries(algorithmsRegistry).map(([key, algo]) => {
            const isActive = selectedAlgorithmKey === key;
            return (
              <button
                key={key}
                onClick={() => handleAlgoSelect(key)}
                className={`px-3 py-1 text-xs font-medium rounded-md whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? "bg-blue-600/15 border border-blue-500/35 text-blue-400 font-semibold"
                    : "border border-transparent hover:bg-editor-highlight hover:text-white"
                }`}
              >
                {algo.name}
              </button>
            );
          })}
        </div>

        {/* Right Side: Options & Actions */}
        <div className="flex items-center gap-3">
          {/* GitHub Placeholder */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-editor-highlight text-editor-muted hover:text-white transition-all duration-150"
            title="GitHub Repository"
          >
            <GitBranch className="w-4 h-4" />
          </a>

          {/* About Button */}
          <button
            onClick={() => setShowAbout(true)}
            className="p-2 rounded-lg hover:bg-editor-highlight text-editor-muted hover:text-white transition-all duration-150 flex items-center gap-1 text-xs"
            title="About AlgoVisualizer"
          >
            <Info className="w-4 h-4" />
            <span className="hidden sm:inline">About</span>
          </button>
        </div>
      </header>

      {/* About Modal Dialog */}
      {showAbout && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-editor-sidebar border border-editor-border max-w-lg w-full rounded-xl overflow-hidden shadow-2xl animate-in fade-in duration-200">
            <div className="p-4 border-b border-editor-border flex items-center justify-between">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-blue-400" />
                About AlgoVisualizer
              </h3>
              <button
                onClick={() => setShowAbout(false)}
                className="text-editor-muted hover:text-white transition-all text-sm font-semibold"
              >
                ✕
              </button>
            </div>
            
            <div className="p-5 space-y-4 text-xs leading-relaxed text-editor-text">
              <p>
                <strong>AlgoVisualizer</strong> is an interactive educational platform designed to teach the inner mechanics of sorting algorithms. Unlike standard visualizers that only show animations, this app works like an interactive tutor.
              </p>
              <div className="bg-editor-bg border border-editor-border p-3 rounded-lg space-y-2">
                <h4 className="font-semibold text-white flex items-center gap-1.5">
                  <Code className="w-3.5 h-3.5 text-yellow-400" /> Key Features
                </h4>
                <ul className="list-disc pl-4 space-y-1">
                  <li><strong>Automatic & Step Modes:</strong> Standard visualizer control.</li>
                  <li><strong>Manual Learning Mode:</strong> Step-by-step interactive questions that prompt you on what the algorithm does next.</li>
                  <li><strong>Challenge Mode:</strong> Complete the sort manually to receive an educational letter grade based on mistakes, hints, and time.</li>
                  <li><strong>Contextual Quiz:</strong> A dynamic test after every completed algorithm.</li>
                  <li><strong>AI Mentor:</strong> A state-aware conversational assistant to resolve doubts.</li>
                </ul>
              </div>
              <p className="text-editor-muted text-[10px]">
                Built using React, Tailwind CSS v4, Framer Motion, and Lucide Icons. Designed for engineering students and interview preparation.
              </p>
            </div>

            <div className="p-4 bg-editor-bg border-t border-editor-border flex justify-end">
              <button
                onClick={() => setShowAbout(false)}
                className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-md shadow transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}