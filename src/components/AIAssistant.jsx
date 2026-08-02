import React, { useState, useRef, useEffect } from "react";
import { Bot, Send, X, MessageSquare, Sparkles } from "lucide-react";

export default function AIAssistant({
  selectedAlgorithmKey,
  currentStep,
  currentStepIdx,
  steps,
  activeAlgorithm
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Greetings! I am your AlgoVisualizer Mentor. Ask me any question about the current step, comparisons, swaps, complexity, or sorting theory, and I'll explain it in detail!"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  if (!activeAlgorithm) return null;

  const { stats, variables, comparing, swapping } = currentStep;

  // Process standard educational queries based on state
  const handleQuery = (queryText) => {
    const userMessage = { sender: "user", text: queryText };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    let responseText = "";
    const query = queryText.toLowerCase();

    // 1. "why did it swap" or "why swap"
    if (query.includes("why did it swap") || query.includes("why swap") || query.includes("was this swap necessary")) {
      if (activeAlgorithm.category !== "Sorting" || activeAlgorithm.inPlace === false && selectedAlgorithmKey === "mergeSort") {
        responseText = "For non-in-place algorithms like Merge Sort, elements are copied into target positions rather than swapped. If you are referencing standard sorting, elements are swapped only when they are detected to be out of sorted order.";
      } else {
        if (swapping && swapping.length > 0) {
          const val1 = currentStep.array[swapping[0]].value;
          const val2 = currentStep.array[swapping[1]].value;
          responseText = `In this step, we swapped elements at index ${swapping[0]} (${val1}) and index ${swapping[1]} (${val2}). This was necessary because ${val1} is greater than ${val2}, meaning they are out of ascending sorted order.`;
        } else {
          responseText = "In the current visualization step, there is no active swap happening. Swaps occur when two compared elements are out of order, and the bars will turn RED to denote the swap.";
        }
      }
    } 
    // 2. "why didn't it swap" or "why no swap"
    else if (query.includes("why didn't it swap") || query.includes("why no swap")) {
      if (comparing && comparing.length > 0) {
        const val1 = currentStep.array[comparing[0]].value;
        const val2 = currentStep.array[comparing[1]].value;
        if (val1 <= val2) {
          responseText = `We compared index ${comparing[0]} (${val1}) and index ${comparing[1]} (${val2}). No swap occurred because ${val1} is less than or equal to ${val2}, which is the correct order for ascending sorting.`;
        } else {
          responseText = `We are preparing or analyzing elements. Swap might happen in the next frame.`;
        }
      } else {
        responseText = "No elements are currently being compared, so no swap decision is active. Look for YELLOW highlighted bars to find active comparisons.";
      }
    }
    // 3. "explain this step" or "what is happening"
    else if (query.includes("explain this step") || query.includes("what is happening") || query.includes("explain current")) {
      responseText = `We are executing ${activeAlgorithm.name}.
Current step: Step ${currentStepIdx + 1} of ${steps.length}.
${currentStep.description}
State variables: ${JSON.stringify(variables)}.
Comparisons: ${stats.comparisons}, Swaps: ${stats.swaps}.`;
    }
    // 4. "explain recursion"
    else if (query.includes("recursion") || query.includes("recursive")) {
      const isRecursive = ["Merge Sort", "Quick Sort"].includes(activeAlgorithm.name);
      if (isRecursive) {
        responseText = `Yes! ${activeAlgorithm.name} uses recursive divide-and-conquer logic. It breaks the array into subproblems of size 1 (which are sorted by definition), and then builds up the final sorted array. The current recursion stack depth is ${stats.recursionDepth}.`;
      } else {
        responseText = `${activeAlgorithm.name} is an iterative algorithm that runs in loops (O(1) auxiliary space), rather than recursion. Recursive algorithms include Quick Sort and Merge Sort.`;
      }
    }
    // 5. "what happens next"
    else if (query.includes("next") || query.includes("what happens next")) {
      const nextIdx = currentStepIdx + 1;
      if (nextIdx < steps.length) {
        responseText = `In the next step, the algorithm will: ${steps[nextIdx].description}`;
      } else {
        responseText = "The algorithm is complete. No further steps are available.";
      }
    }
    // 6. "explain bubble sort" or selected algorithm
    else if (query.includes("explain " + activeAlgorithm.name.toLowerCase()) || query.includes(`explain ${selectedAlgorithmKey.toLowerCase()}`)) {
      responseText = `**${activeAlgorithm.name}** is a ${activeAlgorithm.stable ? "stable" : "unstable"} sorting method.
- Worst Case: ${activeAlgorithm.timeComplexity.worst}
- Average Case: ${activeAlgorithm.timeComplexity.average}
- Best Case: ${activeAlgorithm.timeComplexity.best}
- Space: ${activeAlgorithm.spaceComplexity}
Advantages: ${activeAlgorithm.advantages.join(", ")}.`;
    }
    // 7. complexity theories
    else if (query.includes("complexity") || query.includes("time complexity") || query.includes("o(n")) {
      responseText = `For **${activeAlgorithm.name}**, the complexities are:
- Best case: ${activeAlgorithm.timeComplexity.best} (when input is already sorted)
- Average case: ${activeAlgorithm.timeComplexity.average}
- Worst case: ${activeAlgorithm.timeComplexity.worst}
- Auxiliary Space: ${activeAlgorithm.spaceComplexity}.`;
    }
    // 8. "pivot"
    else if (query.includes("pivot")) {
      if (selectedAlgorithmKey === "quickSort") {
        responseText = "In Quick Sort, the pivot is the element around which we partition the array. Elements smaller than pivot go left; larger elements go right. In this run, Lomuto partitioning picks the last element as the active pivot.";
      } else {
        responseText = "Pivots are specifically used in partitioning algorithms like Quick Sort. The current algorithm does not use pivots.";
      }
    }
    // 9. "stable sorting"
    else if (query.includes("stable")) {
      responseText = "A sorting algorithm is **stable** if it preserves the relative order of duplicate elements. For example, if two items both have value 42, a stable sort guarantees the one that appeared first originally will still appear first in the sorted output.";
    }
    // 10. hello
    else if (query.includes("hello") || query.includes("hi ") || query.includes("hey")) {
      responseText = `Hello! I am your AlgoVisualizer Mentor. Ask me any question about the current step, comparisons, swaps, complexity, or sorting theory!`;
    }
    // Fallback
    else {
      responseText = `I see you are interested in ${activeAlgorithm.name}. Currently (Step ${currentStepIdx + 1}), we've completed ${stats.comparisons} comparisons and ${stats.swaps} swaps. Let me know if you want to know "Why did it swap?" or "Explain this step".`;
    }

    setTimeout(() => {
      setMessages((prev) => [...prev, { sender: "bot", text: responseText }]);
    }, 300);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && inputValue.trim()) {
      handleQuery(inputValue.trim());
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans select-none">
      
      {/* Floating Chat Bubble Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-2xl chatbot-glow transition-all duration-300 transform hover:scale-105"
        >
          <Bot className="w-6 h-6 animate-pulse" />
        </button>
      )}

      {/* Expanded Chat Overlay Panel */}
      {isOpen && (
        <div className="w-80 h-96 bg-editor-panel border border-editor-border rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          
          {/* Chat Header */}
          <div className="p-3 bg-editor-sidebar border-b border-editor-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-semibold text-white flex items-center gap-1">
                  AlgoVisualizer AI Mentor <Sparkles className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                </h3>
                <span className="text-[8px] text-green-400 font-semibold uppercase">Online • Active Context</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-editor-muted hover:text-white p-1 rounded transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Screen messages log */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-editor-bg/30">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-2.5 py-1.5 text-[11px] leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-editor-highlight text-editor-text border border-editor-border/50"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Predefined prompt chips */}
          <div className="p-2 border-t border-editor-border bg-editor-bg/20 flex flex-wrap gap-1">
            <button
              onClick={() => handleQuery("Explain this step.")}
              className="text-[9px] bg-editor-highlight hover:bg-editor-border text-editor-text px-2 py-0.5 rounded-full border border-editor-border/60 transition-all"
            >
              Explain step
            </button>
            <button
              onClick={() => handleQuery("Why did it swap?")}
              className="text-[9px] bg-editor-highlight hover:bg-editor-border text-editor-text px-2 py-0.5 rounded-full border border-editor-border/60 transition-all"
            >
              Why swap?
            </button>
            <button
              onClick={() => handleQuery("What happens next?")}
              className="text-[9px] bg-editor-highlight hover:bg-editor-border text-editor-text px-2 py-0.5 rounded-full border border-editor-border/60 transition-all"
            >
              What's next?
            </button>
          </div>

          {/* Chat Input Deck */}
          <div className="p-2 border-t border-editor-border bg-editor-sidebar flex gap-1.5">
            <input
              type="text"
              placeholder="Ask a question..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1 bg-editor-bg border border-editor-border rounded px-2.5 py-1 text-xs text-white focus:outline-none focus:border-blue-500 placeholder-editor-muted"
            />
            <button
              onClick={() => {
                if (inputValue.trim()) handleQuery(inputValue.trim());
              }}
              className="p-1 bg-blue-600 hover:bg-blue-500 text-white rounded transition-all"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
