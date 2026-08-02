import React, { useEffect } from "react";
import { useAlgorithmRunner } from "./hooks/useAlgorithmRunner";
import Navbar from "./Navbar";
import SortingVisualizer from "./SortingVisualizer";

function App() {
  const runner = useAlgorithmRunner();

  // Listen to global hotkeys
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore keys if user is typing in dialog inputs
      if (
        document.activeElement.tagName === "INPUT" ||
        document.activeElement.tagName === "SELECT" ||
        document.activeElement.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (runner.mode === "tutor" || runner.mode === "challenge") {
        // Block simulation shortcuts during manual tutor or challenge modes
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        if (runner.isRunning) {
          runner.pause();
        } else {
          runner.start();
        }
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        runner.stepForward();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        runner.stepBackward();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [runner.isRunning, runner.mode]);

  return (
    <div className="flex flex-col h-screen w-screen bg-editor-bg text-editor-text overflow-hidden font-sans">
      
      {/* 1. TOP HEADER NAVIGATION BAR */}
      <Navbar
        selectedAlgorithmKey={runner.selectedAlgorithmKey}
        setSelectedAlgorithmKey={runner.setSelectedAlgorithmKey}
        generateNewArray={runner.generateNewArray}
      />

      {/* 2. LAYOUT BOUND TO RUNNER */}
      <SortingVisualizer runner={runner} />

    </div>
  );
}

export default App;