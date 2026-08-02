import { useState, useEffect, useRef, useCallback } from "react";
import { algorithmsRegistry } from "../algorithms";

// Helper to generate random array
const generateRandomArray = (size = 15, min = 10, max = 99) => {
  return Array.from({ length: size }, (_, idx) => ({
    id: `bar-${idx}-${Date.now()}-${Math.random()}`,
    value: Math.floor(Math.random() * (max - min + 1)) + min
  }));
};

export const useAlgorithmRunner = () => {
  // Config
  const [selectedAlgorithmKey, setSelectedAlgorithmKey] = useState("bubbleSort");
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [arraySize, setArraySize] = useState(15);
  const [speed, setSpeed] = useState(300); // delay in ms
  const [mode, setMode] = useState("automatic"); // automatic, step, tutor, challenge

  // State
  const [array, setArray] = useState([]);
  const [steps, setSteps] = useState([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isEditingArray, setIsEditingArray] = useState(false);

  // Time Tracker
  const [elapsedTime, setElapsedTime] = useState(0);
  const timerRef = useRef(null);

  // Interactive Tutor State
  const [manualState, setManualState] = useState({
    question: "",
    questionType: "continue", // click_bars, yes_no, click_subarray, continue
    expectedAnswer: null, // "yes", "no", "left", "right"
    expectedIndices: [], // correct bar indices
    selectedIndices: [], // user clicked indices
    incorrectAttempts: 0,
    revealedHintsCount: 0,
    hints: [],
    feedback: { text: "", status: "idle" } // idle, correct, incorrect
  });

  // Challenge Mode State
  const [challengeState, setChallengeState] = useState({
    isActive: false,
    mistakes: 0,
    hintsUsed: 0,
    totalDecisions: 0,
    correctDecisions: 0,
    grade: "A",
    completed: false
  });

  // Quiz State
  const [showQuizPrompt, setShowQuizPrompt] = useState(false);
  const [quizState, setQuizState] = useState({
    isActive: false,
    questions: [],
    currentIdx: 0,
    selectedOptionIdx: null,
    isAnswered: false,
    score: 0,
    completed: false,
    feedback: ""
  });

  const activeAlgorithm = algorithmsRegistry[selectedAlgorithmKey];

  // Helper to generate array
  const generateNewArray = useCallback((size = arraySize) => {
    const newArr = generateRandomArray(size);
    setArray(newArr);
    setCurrentStepIdx(0);
    setIsRunning(false);
    setElapsedTime(0);
    setChallengeState({
      isActive: mode === "challenge",
      mistakes: 0,
      hintsUsed: 0,
      totalDecisions: 0,
      correctDecisions: 0,
      grade: "A",
      completed: false
    });
    setShowQuizPrompt(false);
    setQuizState({
      isActive: false,
      questions: [],
      currentIdx: 0,
      selectedOptionIdx: null,
      isAnswered: false,
      score: 0,
      completed: false,
      feedback: ""
    });
  }, [arraySize, mode]);

  // Set initial array
  useEffect(() => {
    generateNewArray();
  }, [selectedAlgorithmKey]); // Regenerate when selected algorithm changes

  // Generate steps whenever array changes
  useEffect(() => {
    if (array.length === 0) return;
    if (activeAlgorithm && activeAlgorithm.generateSteps) {
      const generated = activeAlgorithm.generateSteps(array);
      setSteps(generated);
      setCurrentStepIdx(0);
    }
  }, [array, selectedAlgorithmKey]);

  // Reset or initialize challenge mode when mode changes
  useEffect(() => {
    setChallengeState(prev => ({
      ...prev,
      isActive: mode === "challenge",
      mistakes: 0,
      hintsUsed: 0,
      totalDecisions: 0,
      correctDecisions: 0,
      grade: "A",
      completed: false
    }));
    setIsRunning(false);
    setCurrentStepIdx(0);
    setElapsedTime(0);
    setQuizState({
      isActive: false,
      questions: [],
      currentIdx: 0,
      selectedOptionIdx: null,
      isAnswered: false,
      score: 0,
      completed: false,
      feedback: ""
    });
  }, [mode]);

  // Helper to get minimum index in range for Selection Sort
  const getMinIndexInRange = (arr, startIdx) => {
    let minIdx = startIdx;
    for (let idx = startIdx + 1; idx < arr.length; idx++) {
      if (arr[idx].value < arr[minIdx].value) {
        minIdx = idx;
      }
    }
    return minIdx;
  };

  // Tutor Question Generator based on transition from step to nextStep
  const generateQuestionForNextStep = useCallback((stepIdx) => {
    if (stepIdx >= steps.length - 1) {
      return {
        question: "Algorithm has completed sorting. Press 'Reset' to start again.",
        questionType: "continue",
        expectedAnswer: "continue",
        expectedIndices: [],
        hints: ["No more steps. Reset array."],
        feedback: { text: "Sorting is completed!", status: "correct" }
      };
    }

    const currentStep = steps[stepIdx];
    const nextStep = steps[stepIdx + 1];

    let question = "Predict the next phase of the algorithm. Click 'Next Step' to continue.";
    let questionType = "continue";
    let expectedAnswer = "continue";
    let expectedIndices = [];
    let hints = ["Observe the highlighted source code or description."];

    switch (selectedAlgorithmKey) {
      case "bubbleSort":
        if (nextStep.comparing.length > 0 && currentStep.comparing.join(",") !== nextStep.comparing.join(",")) {
          question = "Which two elements should be compared next?";
          questionType = "click_bars";
          expectedIndices = [...nextStep.comparing];
          hints = [
            "Bubble Sort compares adjacent elements from left to right.",
            "Compare elements index by index: j and j + 1.",
            `Click the elements at index ${nextStep.comparing[0]} and ${nextStep.comparing[1]}.`
          ];
        } else if (nextStep.swapping.length > 0) {
          const val1 = currentStep.array[nextStep.swapping[0]].value;
          const val2 = currentStep.array[nextStep.swapping[1]].value;
          question = `Should these two elements (${val1} and ${val2}) be swapped?`;
          questionType = "yes_no";
          expectedAnswer = "yes";
          hints = [
            "We swap elements if they are out of order for ascending sequence.",
            `Is ${val1} larger than ${val2}?`,
            "Yes, they are out of order. Swapping is necessary."
          ];
        } else if (currentStep.comparing.length > 0 && nextStep.swapping.length === 0) {
          const val1 = currentStep.array[currentStep.comparing[0]].value;
          const val2 = currentStep.array[currentStep.comparing[1]].value;
          question = `Should these two elements (${val1} and ${val2}) be swapped?`;
          questionType = "yes_no";
          expectedAnswer = "no";
          hints = [
            "Compare the two values in the active highlighted comparing state.",
            `Is ${val1} greater than ${val2}?`,
            `No, since ${val1} <= ${val2}, they are already sorted correctly.`
          ];
        }
        break;

      case "selectionSort":
        if (nextStep.highlightedLine === 2 || nextStep.description.includes("Start scan")) {
          const startScanIdx = nextStep.variables.i;
          const correctMinIdx = getMinIndexInRange(currentStep.array, startScanIdx);
          question = `Find the smallest element in the unsorted portion of the array (indices ${startScanIdx} to ${currentStep.array.length - 1}).`;
          questionType = "click_bars";
          expectedIndices = [correctMinIdx];
          hints = [
            `Scan all heights from index ${startScanIdx} onwards.`,
            "Look for the shortest bar in the unsorted section.",
            `The minimum value is ${currentStep.array[correctMinIdx].value} at index ${correctMinIdx}.`
          ];
        } else if (nextStep.swapping.length > 0) {
          question = `Which element should be swapped with the element at index ${nextStep.variables.i} (${currentStep.array[nextStep.variables.i].value})?`;
          questionType = "click_bars";
          expectedIndices = [nextStep.variables.minIdx];
          hints = [
            "We swap the minimum element identified during this scan pass.",
            `The minimum element was found at minIdx = ${nextStep.variables.minIdx}.`,
            `Click the bar at index ${nextStep.variables.minIdx}.`
          ];
        }
        break;

      case "insertionSort":
        if (nextStep.highlightedLine === 2 || nextStep.description.includes("Pick element")) {
          question = "Which element is the next key to be inserted?";
          questionType = "click_bars";
          expectedIndices = [nextStep.variables.i];
          hints = [
            "We pick the first element of the unsorted sub-array.",
            `The sorted prefix is length ${nextStep.variables.i}.`,
            `Click the bar at index ${nextStep.variables.i}.`
          ];
        } else if (nextStep.highlightedLine === 9 || nextStep.description.includes("Insert key")) {
          question = `Which position should the key element (value: ${nextStep.variables.key}) be inserted into?`;
          questionType = "click_bars";
          expectedIndices = [nextStep.variables.j + 1];
          hints = [
            "Find the correct spot where all elements to its left are smaller/equal.",
            "Compare the key with elements backward. It inserts right after index j.",
            `Click index ${nextStep.variables.j + 1}.`
          ];
        } else if (nextStep.highlightedLine === 6 || nextStep.description.includes("shift")) {
          const jVal = currentStep.array[nextStep.variables.j].value;
          question = `Should the element at index ${nextStep.variables.j} (${jVal}) be shifted right to make space?`;
          questionType = "yes_no";
          expectedAnswer = "yes";
          hints = [
            `Compare the sorted element ${jVal} with key ${nextStep.variables.key}.`,
            `If ${jVal} > key, it must shift right.`,
            `Yes, since ${jVal} is greater than ${nextStep.variables.key}, select Yes.`
          ];
        }
        break;

      case "mergeSort":
        if (nextStep.highlightedLine === 2 || nextStep.description.includes("Split range")) {
          question = `We are about to divide range [${nextStep.variables.l}, ${nextStep.variables.r}]. Which partition gets sorted first?`;
          questionType = "click_subarray";
          expectedAnswer = "left";
          hints = [
            "Divide-and-conquer resolves left recursive calls first.",
            "Click 'Left Subarray'."
          ];
        } else if (nextStep.highlightedLine === 8 && nextStep.comparing.length === 2) {
          const valL = currentStep.array[nextStep.comparing[0]].value;
          const valR = currentStep.array[nextStep.comparing[1]].value;
          question = `Which element should be merged first? (${valL} vs ${valR})`;
          questionType = "click_bars";
          expectedIndices = [valL <= valR ? nextStep.comparing[0] : nextStep.comparing[1]];
          hints = [
            "Compare L[i] and R[j]. Merge the smaller one first.",
            `Which value is smaller between L (${valL}) and R (${valR})?`,
            `Click index ${valL <= valR ? nextStep.comparing[0] : nextStep.comparing[1]}.`
          ];
        }
        break;

      case "quickSort":
        if (nextStep.highlightedLine === 7 || nextStep.description.includes("Select pivot")) {
          question = `Select the pivot element for partition range [${nextStep.variables.low}, ${nextStep.variables.high}].`;
          questionType = "click_bars";
          expectedIndices = [nextStep.variables.high];
          hints = [
            "We are implementing Lomuto partition scheme.",
            "Lomuto picks the rightmost element as pivot.",
            `Click index ${nextStep.variables.high}.`
          ];
        } else if (nextStep.highlightedLine === 9 && nextStep.description.includes("Swap pivot")) {
          question = `Where should the pivot element (${nextStep.variables.pivotVal}) be swapped after partitioning?`;
          questionType = "click_bars";
          expectedIndices = [nextStep.variables.pi];
          hints = [
            "The pivot swaps with index i + 1.",
            `Pointer i is currently ${nextStep.variables.i}.`,
            `Click index ${nextStep.variables.pi}.`
          ];
        } else if (nextStep.highlightedLine === 8 && nextStep.comparing.length === 2) {
          const valJ = currentStep.array[nextStep.variables.j].value;
          question = `Should the element at index ${nextStep.variables.j} (${valJ}) move to the left partition (is it < pivot ${nextStep.variables.pivotVal})?`;
          questionType = "yes_no";
          expectedAnswer = valJ < nextStep.variables.pivotVal ? "yes" : "no";
          hints = [
            `Compare elements: is ${valJ} < pivot ${nextStep.variables.pivotVal}?`,
            `If yes, it moves to the left partition.`,
            `Select ${valJ < nextStep.variables.pivotVal ? "Yes" : "No"}.`
          ];
        }
        break;

      case "heapSort":
        if (nextStep.highlightedLine === 11 || nextStep.description.includes("Swap with parent")) {
          question = `Subtree root needs heapifying. Swap parent with its largest child. Which node?`;
          questionType = "click_bars";
          expectedIndices = [nextStep.variables.largest];
          hints = [
            `Compare parent index ${nextStep.variables.rootIdx} with children.`,
            `The largest child index is ${nextStep.variables.largest}.`,
            `Click index ${nextStep.variables.largest}.`
          ];
        } else if (nextStep.highlightedLine === 6 || nextStep.description.includes("Extract maximum")) {
          question = "To extract the maximum, we swap root index 0 with which index?";
          questionType = "click_bars";
          expectedIndices = [nextStep.variables.i];
          hints = [
            "Extract root and swap it with the last leaf of the unsorted heap.",
            `Unsorted heap limit is at index i = ${nextStep.variables.i}.`,
            `Click index ${nextStep.variables.i}.`
          ];
        }
        break;

      case "countingSort":
        if (nextStep.highlightedLine === 4 || nextStep.description.includes("Count element")) {
          question = "Which bar's frequency count are we updating?";
          questionType = "click_bars";
          expectedIndices = [nextStep.variables.i];
          hints = [
            "Scan array sequentially left to right.",
            `Active loop index is i = ${nextStep.variables.i}.`,
            `Click index ${nextStep.variables.i}.`
          ];
        } else if (nextStep.highlightedLine === 10 || nextStep.description.includes("Copy value")) {
          question = `Which index in the main array are we copying the sorted value ${nextStep.variables.i} into?`;
          questionType = "click_bars";
          expectedIndices = [nextStep.variables.k];
          hints = [
            "Write the elements back sequentially to the main array.",
            `Write cursor is at k = ${nextStep.variables.k}.`,
            `Click index ${nextStep.variables.k}.`
          ];
        }
        break;

      case "radixSort":
        if (nextStep.highlightedLine === 7 && nextStep.description.includes("Place element")) {
          question = `Where in output buffer is element ${nextStep.variables.val} placed based on digit ${nextStep.variables.digit}?`;
          questionType = "click_bars";
          expectedIndices = [nextStep.variables.targetIdx];
          hints = [
            "Compare digit and consult target position.",
            `Target index is calculated as ${nextStep.variables.targetIdx}.`,
            `Click index ${nextStep.variables.targetIdx}.`
          ];
        }
        break;

      default:
        break;
    }

    return {
      question,
      questionType,
      expectedAnswer,
      expectedIndices,
      selectedIndices: [],
      incorrectAttempts: 0,
      revealedHintsCount: 0,
      hints,
      feedback: { text: "Solve this step to proceed!", status: "idle" }
    };
  }, [selectedAlgorithmKey, steps]);

  // Update tutor state whenever index changes
  useEffect(() => {
    if (steps.length === 0) return;
    if (mode === "tutor" || mode === "challenge") {
      const q = generateQuestionForNextStep(currentStepIdx);
      setManualState(q);
    }
  }, [currentStepIdx, mode, steps, generateQuestionForNextStep]);

  // Timer Effect
  useEffect(() => {
    if (isRunning) {
      const startT = Date.now() - elapsedTime;
      timerRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startT);
      }, 100);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  // Automatic runner loop
  useEffect(() => {
    if (!isRunning || mode === "tutor" || mode === "challenge") return;

    const tick = () => {
      setCurrentStepIdx(prev => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          setIsRunning(false);
          // Show quiz
          triggerQuiz();
          return prev;
        }
      });
    };

    const timer = setInterval(tick, speed);
    return () => clearInterval(timer);
  }, [isRunning, steps, speed, mode]);

  // Trigger Dynamic Quiz
  const triggerQuiz = () => {
    setShowQuizPrompt(true);
  };

  const skipQuiz = () => {
    setShowQuizPrompt(false);
  };

  const startQuiz = () => {
    setShowQuizPrompt(false);
    const totalComparisons = steps[steps.length - 1]?.stats?.comparisons || 0;
    const totalSwaps = steps[steps.length - 1]?.stats?.swaps || 0;

    const questions = [
      {
        question: `What is ${activeAlgorithm?.name || "this algorithm"}'s worst-case time complexity?`,
        options: [
          activeAlgorithm?.timeComplexity?.worst || "O(n²)",
          "O(n log n)",
          "O(n)",
          "O(1)"
        ],
        correctOptionIdx: 0,
        explanation: `Worst-case complexity for ${activeAlgorithm?.name} is ${activeAlgorithm?.timeComplexity?.worst}.`
      },
      {
        question: `Is ${activeAlgorithm?.name} a stable sorting algorithm?`,
        options: [
          activeAlgorithm?.stable ? "Yes" : "No",
          activeAlgorithm?.stable ? "No" : "Yes"
        ],
        correctOptionIdx: 0,
        explanation: `${activeAlgorithm?.name} is ${activeAlgorithm?.stable ? "stable because it preserves the relative order of duplicate elements." : "unstable because elements with equal values may swap their relative order."}`
      },
      {
        question: `How many comparisons were made to sort the array in this run?`,
        options: [
          `${totalComparisons}`,
          `${totalComparisons + 5}`,
          `${Math.max(0, totalComparisons - 3)}`,
          `${Math.floor(totalComparisons / 2)}`
        ].filter((value, index, self) => self.indexOf(value) === index), // Deduplicate options
        correctOptionIdx: 0,
        explanation: `This run made exactly ${totalComparisons} comparisons as recorded by the counters.`
      }
    ];

    // Shuffle options a bit or keep correct at 0 but map it
    const formatted = questions.map(q => {
      const options = [...q.options];
      // Shuffle options and find new correct index
      const originalCorrect = options[0];
      for (let i = options.length - 1; i > 0; i--) {
        const rIdx = Math.floor(Math.random() * (i + 1));
        const temp = options[i];
        options[i] = options[rIdx];
        options[rIdx] = temp;
      }
      return {
        ...q,
        options,
        correctOptionIdx: options.indexOf(originalCorrect)
      };
    });

    setQuizState({
      isActive: true,
      questions: formatted,
      currentIdx: 0,
      selectedOptionIdx: null,
      isAnswered: false,
      score: 0,
      completed: false,
      feedback: ""
    });
  };

  // Grade calculation for Challenge Mode
  const calculateGrade = (mistakes, hintsUsed) => {
    const penalty = mistakes * 15 + hintsUsed * 5;
    if (penalty === 0) return "A+";
    if (penalty <= 15) return "A";
    if (penalty <= 30) return "B";
    if (penalty <= 50) return "C";
    return "F";
  };

  // Check interactive user answer
  const checkAnswer = (userAnswer) => {
    const isTutor = mode === "tutor";
    const isChallenge = mode === "challenge";
    if (!isTutor && !isChallenge) return;

    let isCorrect = false;

    if (manualState.questionType === "yes_no" || manualState.questionType === "click_subarray") {
      isCorrect = userAnswer === manualState.expectedAnswer;
    } else if (manualState.questionType === "click_bars") {
      // User must click all expected indices (order doesn't matter)
      const clicked = [...manualState.selectedIndices, userAnswer].sort();
      const expected = [...manualState.expectedIndices].sort();

      if (clicked.length < expected.length) {
        // Not enough clicks yet, just update selections
        setManualState(prev => ({
          ...prev,
          selectedIndices: [...prev.selectedIndices, userAnswer]
        }));
        return;
      }

      isCorrect = clicked.join(",") === expected.join(",");
    }

    if (isCorrect) {
      setManualState(prev => ({
        ...prev,
        feedback: {
          text: `Correct! ${steps[currentStepIdx + 1]?.description || ""}`,
          status: "correct"
        }
      }));

      if (isChallenge) {
        setChallengeState(prev => {
          const total = prev.totalDecisions + 1;
          const correct = prev.correctDecisions + 1;
          return {
            ...prev,
            totalDecisions: total,
            correctDecisions: correct,
            grade: calculateGrade(prev.mistakes, prev.hintsUsed)
          };
        });
      }

      // Automatically advance to next step after a short delay
      setTimeout(() => {
        setCurrentStepIdx(prev => {
          if (prev < steps.length - 1) {
            return prev + 1;
          } else {
            // Completed
            if (isChallenge) {
              setChallengeState(prevC => ({ ...prevC, completed: true }));
            } else {
              triggerQuiz();
            }
            return prev;
          }
        });
      }, 1500);

    } else {
      // Incorrect
      const text = getExplanationOfMistake();
      setManualState(prev => ({
        ...prev,
        incorrectAttempts: prev.incorrectAttempts + 1,
        selectedIndices: [],
        feedback: { text, status: "incorrect" }
      }));

      if (isChallenge) {
        setChallengeState(prev => {
          const mistakes = prev.mistakes + 1;
          const total = prev.totalDecisions + 1;
          return {
            ...prev,
            mistakes,
            totalDecisions: total,
            grade: calculateGrade(mistakes, prev.hintsUsed)
          };
        });
      }
    }
  };

  // Detail why it was wrong
  const getExplanationOfMistake = () => {
    switch (selectedAlgorithmKey) {
      case "bubbleSort":
        if (manualState.questionType === "click_bars") {
          return "Incorrect adjacent elements. In Bubble Sort, we always scan indices j and j + 1 next.";
        }
        return "Incorrect swap decision. Check if left value is strictly greater than right value.";
      case "selectionSort":
        if (manualState.questionType === "click_bars" && manualState.question.includes("smallest")) {
          return "That is not the smallest element in the unsorted portion. Check values starting from index i.";
        }
        return "You must click the minimum element index found during the pass.";
      case "insertionSort":
        if (manualState.questionType === "click_bars" && manualState.question.includes("key")) {
          return "The key element is always the first element of the unsorted segment (index i).";
        }
        return "Check elements backwards. The key inserts right after the first element smaller or equal.";
      case "mergeSort":
        return "Incorrect split or merge choice. Ensure you follow standard recursive order (left first) and pick the smaller merge element.";
      case "quickSort":
        return "Partition error. In this Lomuto partition, we compare arr[j] with pivot at high index, and swap pivot to index i + 1.";
      case "heapSort":
        return "Heap structure error. Swap the parent with its largest child, or swap heap root with unsorted leaf.";
      case "countingSort":
        return "Frequency index incorrect. We read array from 0 to n-1, and copy values sequentially starting at k = 0.";
      case "radixSort":
        return "Radix placement error. Place the element according to its units/tens digit target index.";
      default:
        return "Incorrect attempt. Analyze the code line or current scope variables.";
    }
  };

  const handleBarClick = (index) => {
    if (isEditingArray) {
      // Handled separately in UI via dialog prompt
      return;
    }
    if (mode === "tutor" || mode === "challenge") {
      if (manualState.questionType === "click_bars") {
        checkAnswer(index);
      }
    }
  };

  // Reveal correct answer if user struggles (after 3 attempts)
  const revealAnswer = () => {
    if (manualState.questionType === "click_bars" && manualState.expectedIndices.length > 0) {
      setManualState(prev => ({
        ...prev,
        selectedIndices: [...prev.expectedIndices],
        feedback: {
          text: `Correct answer revealed: index ${prev.expectedIndices.join(", ")}.`,
          status: "correct"
        }
      }));
      setTimeout(() => {
        setCurrentStepIdx(prev => {
          if (prev < steps.length - 1) return prev + 1;
          return prev;
        });
      }, 1500);
    } else if (manualState.questionType === "yes_no" || manualState.questionType === "click_subarray") {
      setManualState(prev => ({
        ...prev,
        feedback: {
          text: `Correct answer revealed: "${prev.expectedAnswer.toUpperCase()}".`,
          status: "correct"
        }
      }));
      setTimeout(() => {
        setCurrentStepIdx(prev => {
          if (prev < steps.length - 1) return prev + 1;
          return prev;
        });
      }, 1500);
    }
  };

  const revealNextHint = () => {
    setManualState(prev => ({
      ...prev,
      revealedHintsCount: Math.min(prev.hints.length, prev.revealedHintsCount + 1)
    }));
    if (mode === "challenge") {
      setChallengeState(prev => ({
        ...prev,
        hintsUsed: prev.hintsUsed + 1,
        grade: calculateGrade(prev.mistakes, prev.hintsUsed + 1)
      }));
    }
  };

  // Custom Edit Array action
  const editBarValue = (idx, val) => {
    if (val < 5 || val > 150 || isNaN(val)) return;
    setArray(prev => {
      const next = [...prev];
      next[idx] = { ...next[idx], value: val };
      return next;
    });
  };

  // Controls
  const start = () => {
    if (currentStepIdx >= steps.length - 1) {
      setCurrentStepIdx(0);
    }
    setIsRunning(true);
  };

  const pause = () => setIsRunning(false);
  const reset = () => {
    setCurrentStepIdx(0);
    setIsRunning(false);
    setElapsedTime(0);
    if (mode === "challenge") {
      setChallengeState(prev => ({
        ...prev,
        mistakes: 0,
        hintsUsed: 0,
        totalDecisions: 0,
        correctDecisions: 0,
        grade: "A",
        completed: false
      }));
    }
    setQuizState({
      isActive: false,
      questions: [],
      currentIdx: 0,
      selectedOptionIdx: null,
      isAnswered: false,
      score: 0,
      completed: false,
      feedback: ""
    });
  };

  const stepForward = () => {
    setIsRunning(false);
    if (currentStepIdx < steps.length - 1) {
      setCurrentStepIdx(prev => prev + 1);
    } else {
      triggerQuiz();
    }
  };

  const stepBackward = () => {
    setIsRunning(false);
    if (currentStepIdx > 0) {
      setCurrentStepIdx(prev => prev - 1);
    }
  };

  // Quiz submission
  const submitQuizAnswer = (optionIdx) => {
    if (quizState.isAnswered) return;
    const currentQ = quizState.questions[quizState.currentIdx];
    const isCorrect = optionIdx === currentQ.correctOptionIdx;
    
    setQuizState(prev => ({
      ...prev,
      isAnswered: true,
      selectedOptionIdx: optionIdx,
      score: isCorrect ? prev.score + 1 : prev.score,
      feedback: isCorrect 
        ? `Correct! ${currentQ.explanation}` 
        : `Incorrect. ${currentQ.explanation}`
    }));
  };

  const nextQuizQuestion = () => {
    setQuizState(prev => {
      const nextIdx = prev.currentIdx + 1;
      const completed = nextIdx >= prev.questions.length;
      return {
        ...prev,
        currentIdx: nextIdx,
        isAnswered: false,
        selectedOptionIdx: null,
        completed,
        feedback: ""
      };
    });
  };

  const resetQuiz = () => {
    setQuizState(prev => ({
      ...prev,
      isActive: false,
      questions: [],
      completed: false
    }));
    reset();
  };

  const currentStep = steps[currentStepIdx] || {
    array: array,
    highlightedLine: -1,
    comparing: [],
    swapping: [],
    sorted: [],
    description: "Initialize sorting execution.",
    stats: { comparisons: 0, swaps: 0, passNumber: 0, iteration: 0, recursionDepth: 0 },
    variables: {}
  };

  return {
    selectedAlgorithmKey,
    selectedLanguage,
    arraySize,
    speed,
    mode,
    array,
    steps,
    currentStepIdx,
    isRunning,
    isEditingArray,
    elapsedTime,
    manualState,
    challengeState,
    showQuizPrompt,
    startQuiz,
    skipQuiz,
    quizState,
    currentStep,
    activeAlgorithm,
    setSelectedAlgorithmKey,
    setSelectedLanguage,
    setArraySize,
    setSpeed,
    setMode,
    setIsEditingArray,
    generateNewArray,
    editBarValue,
    start,
    pause,
    reset,
    stepForward,
    stepBackward,
    handleBarClick,
    checkAnswer,
    revealAnswer,
    revealNextHint,
    submitQuizAnswer,
    nextQuizQuestion,
    resetQuiz
  };
};
