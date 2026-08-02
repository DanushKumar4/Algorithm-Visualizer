import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Info, HelpCircle, Trophy, Award, BookOpen, CheckCircle, AlertTriangle } from "lucide-react";

export default function CenterPanel({
  mode,
  array,
  currentStep,
  activeAlgorithm,
  isEditingArray,
  editBarValue,
  manualState,
  challengeState,
  showQuizPrompt,
  startQuiz,
  skipQuiz,
  quizState,
  currentStepIdx,
  stepsLength,
  handleBarClick,
  checkAnswer,
  revealAnswer,
  revealNextHint,
  submitQuizAnswer,
  nextQuizQuestion,
  resetQuiz
}) {
  const [editingIndex, setEditingIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  const { array: stepArray, comparing, swapping, sorted, variables } = currentStep;

  // Visual helper to check bar color category
  const getBarColorClass = (index) => {
    if (manualState?.selectedIndices?.includes(index)) {
      return "bg-purple-600 border-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.75)]";
    }
    if (swapping.includes(index)) {
      return "bg-algo-swapping border-red-400 shadow-[0_0_12px_rgba(239,68,68,0.55)]";
    }
    if (comparing.includes(index)) {
      return "bg-algo-comparing border-yellow-400 shadow-[0_0_12px_rgba(234,179,8,0.55)]";
    }
    if (sorted.includes(index)) {
      return "bg-algo-sorted border-green-400 shadow-[0_0_12px_rgba(34,197,94,0.55)]";
    }
    return "bg-algo-unsorted/80 border-blue-500/20";
  };

  // Build variable pointer tags for indices
  const getPointersForIndex = (index) => {
    const ptrs = [];
    if (variables) {
      if (variables.low === index) ptrs.push({ label: "low", color: "bg-orange-500 text-white" });
      if (variables.high === index) ptrs.push({ label: "high", color: "bg-red-500 text-white" });
      if (variables.mid === index || variables.m === index) ptrs.push({ label: "mid", color: "bg-purple-500 text-white" });
      if (variables.i === index) ptrs.push({ label: "i", color: "bg-teal-500 text-white" });
      if (variables.j === index) ptrs.push({ label: "j", color: "bg-indigo-500 text-white" });
      if (variables.minIdx === index) ptrs.push({ label: "min", color: "bg-amber-600 text-white" });
      if (variables.pi === index) ptrs.push({ label: "pi", color: "bg-pink-500 text-white" });
      if (variables.k === index) ptrs.push({ label: "k", color: "bg-emerald-500 text-white" });
    }
    return ptrs;
  };

  const handleEditClick = (idx, currentVal) => {
    if (!isEditingArray) return;
    setEditingIndex(idx);
    setEditValue(String(currentVal));
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const val = parseInt(editValue);
    if (!isNaN(val) && val >= 5 && val <= 99) {
      editBarValue(editingIndex, val);
    }
    setEditingIndex(null);
  };

  const progressPct = stepsLength > 0 ? ((currentStepIdx + 1) / stepsLength) * 100 : 0;

  return (
    <div className="flex-1 bg-editor-bg flex flex-col overflow-hidden relative select-none p-4 min-h-[350px]">
      
      {/* Sleek Completion Progress Bar */}
      <div className="absolute top-0 inset-x-0 h-1 bg-editor-border/40">
        <div 
          className="h-full bg-blue-500 transition-all duration-300 shadow-[0_0_8px_rgba(59,130,246,0.8)]"
          style={{ width: `${progressPct}%` }}
        ></div>
      </div>

      {/* 1. Header with Legends / Stats Summary */}
      <div className="flex flex-wrap justify-between items-center mb-3 mt-1.5 z-10 gap-2">
        <div>
          <h2 className="text-xs font-semibold text-white flex items-center gap-1.5">
            <span className="text-blue-500">•</span> Simulation Canvas
            <span className="text-[10px] bg-editor-highlight border border-editor-border text-editor-muted font-normal px-2 py-0.5 rounded capitalize">
              {mode === "tutor" ? "Interactive Tutor" : mode === "challenge" ? "Challenge mode" : `${mode} Mode`}
            </span>
          </h2>
        </div>

        {/* Dynamic Legend */}
        <div className="flex gap-3 items-center bg-editor-panel/50 border border-editor-border/40 px-2.5 py-1 rounded-md text-[9px]">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded bg-algo-unsorted"></div>
            <span className="text-editor-muted">Unsorted</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded bg-algo-comparing"></div>
            <span className="text-editor-muted">Comparing</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded bg-algo-swapping"></div>
            <span className="text-editor-muted">Swapping/Writing</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded bg-algo-sorted"></div>
            <span className="text-editor-muted">Sorted</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN CANVAS VIEWPORT LAYOUT */}
      <div className="flex-1 flex flex-col items-center justify-center relative bg-editor-bg border border-editor-border/40 rounded-xl overflow-hidden shadow-inner p-4 mb-2">
        
        {/* BACKGROUND MEASUREMENT GRID LINES */}
        <div className="absolute inset-0 flex flex-col justify-between opacity-[0.02] pointer-events-none border-y border-dashed border-editor-text py-12">
          <div className="border-b border-dashed border-editor-text w-full"></div>
          <div className="border-b border-dashed border-editor-text w-full"></div>
          <div className="border-b border-dashed border-editor-text w-full"></div>
        </div>

        {/* DYNAMIC INTERACTIVES OVERLAYS */}
        
        {/* QUIZ PROMPT OVERLAY */}
        {showQuizPrompt && (
          <div className="absolute inset-0 bg-editor-sidebar/90 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-6 text-center select-text">
            <div className="max-w-md w-full bg-editor-bg border border-editor-border p-6 rounded-xl shadow-2xl space-y-4 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-2">
                <HelpCircle className="w-7 h-7" />
              </div>
              <h3 className="text-sm font-semibold text-white">Sorting Completed!</h3>
              <p className="text-xs text-editor-muted leading-relaxed">
                You've successfully completed the visualizer for <strong>{activeAlgorithm?.name}</strong>. Would you like to take a quick quiz to test your understanding?
              </p>
              <div className="flex gap-2 w-full pt-2">
                <button
                  onClick={skipQuiz}
                  className="flex-1 py-2 bg-editor-highlight hover:bg-editor-border border border-editor-border/60 text-editor-text hover:text-white text-xs font-semibold rounded-md transition-all"
                >
                  Skip Quiz
                </button>
                <button
                  onClick={startQuiz}
                  className="flex-1 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-md shadow-md transition-all"
                >
                  Take Quiz
                </button>
              </div>
            </div>
          </div>
        )}

        {/* A. QUIZ OVERLAY PANEL */}
        {quizState.isActive && (
          <div className="absolute inset-0 bg-editor-sidebar/95 backdrop-blur-md z-30 flex flex-col items-center justify-center p-6 text-center select-text">
            {!quizState.completed ? (
              <div className="max-w-md w-full bg-editor-bg border border-editor-border p-5 rounded-xl shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-editor-border/60 pb-2">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                    Quick Quiz • Question {quizState.currentIdx + 1} of {quizState.questions.length}
                  </span>
                  <span className="text-[10px] text-editor-muted font-mono">
                    Score: {quizState.score}/{quizState.questions.length}
                  </span>
                </div>

                <h3 className="text-xs font-semibold text-white leading-relaxed">
                  {quizState.questions[quizState.currentIdx]?.question}
                </h3>

                <div className="space-y-2 text-left">
                  {quizState.questions[quizState.currentIdx]?.options.map((opt, oIdx) => {
                    const isSelected = quizState.selectedOptionIdx === oIdx;
                    const isCorrect = oIdx === quizState.questions[quizState.currentIdx]?.correctOptionIdx;
                    
                    let btnStyle = "border-editor-border hover:bg-editor-highlight/40 text-editor-text";
                    if (quizState.isAnswered) {
                      if (isCorrect) {
                        btnStyle = "bg-green-950/40 border-green-500 text-green-400 font-semibold";
                      } else if (isSelected) {
                        btnStyle = "bg-red-950/40 border-red-500 text-red-400";
                      } else {
                        btnStyle = "opacity-40 border-editor-border/40 text-editor-muted";
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        disabled={quizState.isAnswered}
                        onClick={() => submitQuizAnswer(oIdx)}
                        className={`w-full text-xs text-left px-3 py-2 rounded-md border transition-all duration-150 flex items-center justify-between ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        {quizState.isAnswered && isCorrect && <span className="text-green-500">✓</span>}
                        {quizState.isAnswered && isSelected && !isCorrect && <span className="text-red-500">✗</span>}
                      </button>
                    );
                  })}
                </div>

                {/* Instant feedback explain text */}
                {quizState.isAnswered && (
                  <div className="bg-editor-highlight/30 border border-editor-border/40 p-2.5 rounded-lg text-[10px] text-left text-editor-muted animate-in fade-in duration-200">
                    {quizState.feedback}
                  </div>
                )}

                <div className="flex justify-end pt-2 border-t border-editor-border/60">
                  {quizState.isAnswered && (
                    <button
                      onClick={nextQuizQuestion}
                      className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-md shadow transition-all"
                    >
                      {quizState.currentIdx === quizState.questions.length - 1 ? "Finish Quiz" : "Next Question"}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              // Quiz Completed screen
              <div className="max-w-md w-full bg-editor-bg border border-editor-border p-6 rounded-xl shadow-2xl space-y-4 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 mb-2">
                  <Award className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-semibold text-white">Quiz Completed!</h3>
                <p className="text-xs text-editor-muted">
                  Excellent effort! You scored <strong className="text-white font-mono">{quizState.score} out of {quizState.questions.length}</strong> correct answers.
                </p>
                <button
                  onClick={resetQuiz}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-md shadow-md transition-all mt-4"
                >
                  Back to Visualizer
                </button>
              </div>
            )}
          </div>
        )}

        {/* B. CHALLENGE METRICS CORNER BOX */}
        {challengeState.isActive && !quizState.isActive && (
          <div className="absolute top-4 left-4 z-20 bg-editor-sidebar border border-editor-border p-3 rounded-xl shadow-lg flex flex-col space-y-1.5 text-[10px] w-48 font-mono select-none">
            <div className="flex items-center gap-1.5 border-b border-editor-border pb-1 mb-1">
              <Trophy className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
              <span className="font-bold text-white uppercase tracking-wider">Challenge Info</span>
            </div>
            <div className="flex justify-between">
              <span className="text-editor-muted">Mistakes:</span>
              <span className="text-red-500 font-bold">{challengeState.mistakes}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-editor-muted">Hints Used:</span>
              <span className="text-yellow-500">{challengeState.hintsUsed}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-editor-muted">Accuracy:</span>
              <span className="text-blue-400 font-bold">
                {challengeState.totalDecisions > 0 
                  ? `${Math.round((challengeState.correctDecisions / challengeState.totalDecisions) * 100)}%`
                  : "0%"
                }
              </span>
            </div>
            <div className="flex justify-between border-t border-editor-border pt-1 mt-1 font-sans">
              <span className="font-semibold text-white">Current Grade:</span>
              <span className={`font-bold px-1.5 py-0.2 rounded text-[11px] ${
                challengeState.grade.startsWith("A") 
                  ? "bg-green-600/20 text-green-400" 
                  : challengeState.grade === "B" 
                  ? "bg-yellow-600/20 text-yellow-400" 
                  : "bg-red-600/20 text-red-500"
              }`}>
                {challengeState.grade}
              </span>
            </div>
          </div>
        )}

        {/* C. CHALLENGE COMPLETED OVERLAY */}
        {challengeState.completed && (
          <div className="absolute inset-0 bg-editor-sidebar/95 backdrop-blur-md z-30 flex flex-col items-center justify-center p-6 text-center select-text">
            <div className="max-w-md w-full bg-editor-bg border border-editor-border p-6 rounded-xl shadow-2xl space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-400 mb-2">
                <Trophy className="w-8 h-8" />
              </div>
              <h3 className="text-sm font-semibold text-white">Challenge Completed Successfully!</h3>
              
              <div className="w-full bg-editor-sidebar border border-editor-border/60 rounded-xl p-4 grid grid-cols-2 gap-3 text-left font-mono mt-2 text-xs">
                <div>
                  <span className="text-editor-muted text-[10px] block">FINAL GRADE</span>
                  <span className="text-xl font-bold text-green-400">{challengeState.grade}</span>
                </div>
                <div>
                  <span className="text-editor-muted text-[10px] block">TOTAL DECISIONS</span>
                  <span className="text-xl font-bold text-white">{challengeState.totalDecisions}</span>
                </div>
                <div>
                  <span className="text-editor-muted text-[10px] block">MISTAKES</span>
                  <span className="text-xl font-bold text-red-500">{challengeState.mistakes}</span>
                </div>
                <div>
                  <span className="text-editor-muted text-[10px] block">HINTS USED</span>
                  <span className="text-xl font-bold text-yellow-500">{challengeState.hintsUsed}</span>
                </div>
              </div>

              <div className="flex gap-2 w-full mt-4">
                <button
                  onClick={() => resetQuiz()}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-md shadow-md transition-all"
                >
                  Retry Challenge
                </button>
              </div>
            </div>
          </div>
        )}

        {/* D. INTERACTIVE TUTOR POPUP (At the top of simulation) */}
        {(mode === "tutor" || mode === "challenge") && !quizState.isActive && !challengeState.completed && (
          <div className="absolute top-4 inset-x-4 max-w-lg mx-auto z-20 bg-editor-sidebar/95 border border-editor-border rounded-xl shadow-2xl p-3.5 space-y-2.5 backdrop-blur-md animate-in slide-in-from-top-4 duration-200">
            <div className="flex justify-between items-start gap-3">
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
                  <BookOpen className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Tutor Active Question</h4>
                  <p className="text-xs text-white font-medium leading-snug">{manualState.question}</p>
                </div>
              </div>
              
              <button
                onClick={revealNextHint}
                className="text-[10px] px-2 py-0.8 bg-editor-highlight hover:bg-editor-border border border-editor-border/60 text-yellow-400 hover:text-yellow-300 font-semibold rounded-md transition-all shrink-0"
              >
                Hint ({manualState.hints.length - manualState.revealedHintsCount} left)
              </button>
            </div>

            {/* Revealed Hints Box */}
            {manualState.revealedHintsCount > 0 && (
              <div className="bg-yellow-950/20 border border-yellow-800/40 p-2 rounded-lg text-[10px] text-yellow-400 font-sans space-y-1">
                <span className="font-semibold">Revealed Hint:</span>
                <p className="italic">{manualState.hints[manualState.revealedHintsCount - 1]}</p>
              </div>
            )}

            {/* Binary Choices / Controls for specific questions */}
            {manualState.questionType === "yes_no" && (
              <div className="flex gap-2">
                <button
                  onClick={() => checkAnswer("yes")}
                  className="flex-1 py-1 bg-green-700/80 hover:bg-green-600 text-white text-xs font-semibold rounded shadow transition"
                >
                  Yes
                </button>
                <button
                  onClick={() => checkAnswer("no")}
                  className="flex-1 py-1 bg-red-700/80 hover:bg-red-600 text-white text-xs font-semibold rounded shadow transition"
                >
                  No
                </button>
              </div>
            )}

            {manualState.questionType === "click_subarray" && (
              <div className="flex gap-2">
                <button
                  onClick={() => checkAnswer("left")}
                  className="flex-1 py-1 bg-blue-700/80 hover:bg-blue-600 text-white text-xs font-semibold rounded shadow transition"
                >
                  Left Subarray
                </button>
                <button
                  onClick={() => checkAnswer("right")}
                  className="flex-1 py-1 bg-purple-700/80 hover:bg-purple-600 text-white text-xs font-semibold rounded shadow transition"
                >
                  Right Subarray
                </button>
              </div>
            )}

            {/* Tutor Feedback Banner */}
            {manualState.feedback.status !== "idle" && (
              <div className={`p-2 rounded-lg text-[10px] flex gap-2 items-start animate-in fade-in duration-150 ${
                manualState.feedback.status === "correct"
                  ? "bg-green-950/30 border border-green-500/40 text-green-400"
                  : "bg-red-950/30 border border-red-500/40 text-red-400"
              }`}>
                {manualState.feedback.status === "correct" ? (
                  <CheckCircle className="w-4 h-4 shrink-0 text-green-500" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0 text-red-500" />
                )}
                <div>
                  <span className="font-semibold block">{manualState.feedback.status === "correct" ? "Correct!" : "Mistake:"}</span>
                  <p>{manualState.feedback.text}</p>
                  
                  {manualState.feedback.status === "incorrect" && manualState.incorrectAttempts >= 3 && (
                    <button
                      onClick={revealAnswer}
                      className="mt-1 bg-red-600/30 hover:bg-red-600/50 border border-red-500/50 text-white font-semibold px-2 py-0.5 rounded text-[9px] transition-all"
                    >
                      Reveal Correct Answer
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* E. MANUALLY EDIT BAR VALUES WINDOW OVERLAY */}
        {editingIndex !== null && (
          <div className="absolute inset-0 bg-black/60 z-40 flex items-center justify-center p-4">
            <form onSubmit={handleEditSubmit} className="bg-editor-sidebar border border-editor-border p-4 rounded-xl shadow-2xl space-y-3 w-64 select-text">
              <h4 className="text-xs font-semibold text-white">Edit Value (Index {editingIndex})</h4>
              <input
                type="number"
                min="5"
                max="99"
                required
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                className="w-full bg-editor-bg border border-editor-border rounded px-2.5 py-1 text-xs text-white focus:outline-none focus:border-blue-500 font-mono text-center"
                autoFocus
              />
              <p className="text-[9px] text-editor-muted">Enter a number between 5 and 99.</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditingIndex(null)}
                  className="flex-1 py-1 bg-editor-highlight hover:bg-editor-border text-editor-text text-xs rounded border border-editor-border transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-1 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded shadow transition-all"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        )}

        {/* MAIN VISUAL BARS ARRAY */}
        {!quizState.isActive && !challengeState.completed && (
          <div className="flex items-end justify-center gap-1.5 px-4 mb-4 relative min-h-[220px] h-60 w-full max-w-4xl select-none pt-12">
            {(stepArray || array).map((item, idx) => {
              const ptrs = getPointersForIndex(idx);
              const isTutorExpected = (mode === "tutor" || mode === "challenge") && manualState.questionType === "click_bars";

              return (
                <div
                  key={item.id}
                  onClick={() => {
                    if (isEditingArray) {
                      handleEditClick(idx, item.value);
                    } else {
                      handleBarClick(idx);
                    }
                  }}
                  className={`flex-1 flex flex-col items-center justify-end h-full max-w-[42px] relative group ${
                    isEditingArray || isTutorExpected ? "cursor-pointer" : ""
                  }`}
                >
                  {/* Variable Pointer Tags */}
                  <div 
                    className={`absolute bottom-[104%] flex flex-col justify-end gap-1 mb-2 pointer-events-none transition-all duration-300 ${
                      ptrs.length > 0 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                    }`}
                  >
                    {ptrs.map((p, pIdx) => (
                      <span
                        key={pIdx}
                        className={`text-[8px] px-1 py-0.5 rounded shadow font-semibold block text-center uppercase tracking-wide font-mono ${p.color}`}
                      >
                        {p.label}
                      </span>
                    ))}
                    {ptrs.length > 0 && (
                      <div className="w-0 h-0 border-l-[3px] border-r-[3px] border-t-[3.5px] border-t-blue-500/80 mx-auto"></div>
                    )}
                  </div>

                  {/* Visual Bar Column */}
                  <motion.div
                    layout
                    transition={{ type: "spring", stiffness: 350, damping: 26 }}
                    style={{ height: `${Math.max(10, item.value)}%` }}
                    className={`w-full rounded-t border-t ${getBarColorClass(idx)} flex items-end justify-center pb-2 relative transition-colors duration-200 group-hover:brightness-110 ${
                      isEditingArray ? "border-dashed border-yellow-500/80 shadow-[0_0_8px_rgba(234,179,8,0.3)]" : ""
                    }`}
                  >
                    {/* Hover outline for tutor clicks */}
                    {isTutorExpected && (
                      <div className="absolute inset-0 border border-purple-400/50 rounded-t group-hover:border-purple-400 group-hover:shadow-[0_0_8px_rgba(168,85,247,0.4)] transition"></div>
                    )}

                    {/* Value Inside Bar */}
                    <span className="text-[10px] font-semibold text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] font-mono hidden sm:block">
                      {item.value}
                    </span>
                  </motion.div>

                  {/* Index under bar */}
                  <div className="mt-1.5 text-[9px] font-mono text-editor-muted">
                    {idx}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Small Help instructions at bottom */}
      <div className="flex items-center gap-2 bg-editor-panel border border-editor-border p-2 rounded-lg text-[10px] text-editor-muted shadow-sm select-none shrink-0">
        <Info className="w-3.5 h-3.5 text-blue-400 shrink-0" />
        <div className="leading-relaxed">
          {mode === "tutor" || mode === "challenge" ? (
            <span>Read the question bubble at the top of the canvas, consult hints, and click on the bars or answer buttons to progress the algorithm manually.</span>
          ) : isEditingArray ? (
            <span>Edit mode active. Click on any bar to modify its value (5 - 99). Visuals update instantly. Click "Done Editing" to finish.</span>
          ) : (
            <span>Simulation controls are active. Press "Start" to play automatically, or click "Next Step" arrow to step manually.</span>
          )}
        </div>
      </div>

    </div>
  );
}
