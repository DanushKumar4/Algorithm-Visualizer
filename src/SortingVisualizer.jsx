import React from "react";
import LeftSidebar from "./components/LeftSidebar";
import TopControlBar from "./components/TopControlBar";
import CenterPanel from "./components/CenterPanel";
import RightPanel from "./components/RightPanel";
import BottomPanel from "./components/BottomPanel";
import AIAssistant from "./components/AIAssistant";

export default function SortingVisualizer({ runner }) {
  return (
    <>
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT SIDEBAR (8 Sorting Algorithms selector list) */}
        <LeftSidebar
          selectedAlgorithmKey={runner.selectedAlgorithmKey}
          setSelectedAlgorithmKey={runner.setSelectedAlgorithmKey}
        />

        {/* CENTER COLUMN: Top controls, Visualizer canvas, Narrative details */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          
          {/* Top playback settings deck */}
          <TopControlBar
            mode={runner.mode}
            setMode={runner.setMode}
            arraySize={runner.arraySize}
            setArraySize={runner.setArraySize}
            speed={runner.speed}
            setSpeed={runner.setSpeed}
            isRunning={runner.isRunning}
            currentStepIdx={runner.currentStepIdx}
            stepsLength={runner.steps.length}
            isEditingArray={runner.isEditingArray}
            setIsEditingArray={runner.setIsEditingArray}
            generateNewArray={runner.generateNewArray}
            start={runner.start}
            pause={runner.pause}
            reset={runner.reset}
            stepForward={runner.stepForward}
            stepBackward={runner.stepBackward}
          />

          {/* Console layout divided into Visualization Canvas + Code panel */}
          <div className="flex-1 flex overflow-hidden">
            
            {/* Center Visualizer */}
            <CenterPanel
              mode={runner.mode}
              array={runner.array}
              currentStep={runner.currentStep}
              activeAlgorithm={runner.activeAlgorithm}
              isEditingArray={runner.isEditingArray}
              editBarValue={runner.editBarValue}
              manualState={runner.manualState}
              challengeState={runner.challengeState}
              showQuizPrompt={runner.showQuizPrompt}
              startQuiz={runner.startQuiz}
              skipQuiz={runner.skipQuiz}
              quizState={runner.quizState}
              currentStepIdx={runner.currentStepIdx}
              stepsLength={runner.steps.length}
              handleBarClick={runner.handleBarClick}
              checkAnswer={runner.checkAnswer}
              revealAnswer={runner.revealAnswer}
              revealNextHint={runner.revealNextHint}
              submitQuizAnswer={runner.submitQuizAnswer}
              nextQuizQuestion={runner.nextQuizQuestion}
              resetQuiz={runner.resetQuiz}
            />

            {/* Right Panel Workspace (Moving Line Source Code & Info details) */}
            <RightPanel
              selectedLanguage={runner.selectedLanguage}
              setSelectedLanguage={runner.setSelectedLanguage}
              currentStep={runner.currentStep}
              activeAlgorithm={runner.activeAlgorithm}
            />
          </div>

          {/* Bottom Panel Explanations and Stats */}
          <BottomPanel
            description={runner.currentStep.description}
            comparisons={runner.currentStep.stats.comparisons}
            swaps={runner.currentStep.stats.swaps}
            passNumber={runner.currentStep.stats.passNumber}
            currentStepIdx={runner.currentStepIdx}
            totalSteps={runner.steps.length}
            elapsedTime={runner.elapsedTime}
          />

        </div>
      </div>

      {/* FLOATING AI MENTOR CHATBOX */}
      <AIAssistant
        selectedAlgorithmKey={runner.selectedAlgorithmKey}
        currentStep={runner.currentStep}
        currentStepIdx={runner.currentStepIdx}
        steps={runner.steps}
        activeAlgorithm={runner.activeAlgorithm}
      />
    </>
  );
}
