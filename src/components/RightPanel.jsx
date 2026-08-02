import React, { useEffect, useRef } from "react";
import { Terminal, Code, Clock, Layers, ShieldCheck, Cpu } from "lucide-react";

// Basic syntax highlighting tokenizer
const tokenizeCodeLine = (line) => {
  if (line.trim().startsWith("//") || line.trim().startsWith("#")) {
    return <span className="text-syntax-comment">{line}</span>;
  }

  const keywords = [
    "function", "def", "let", "const", "var", "for", "while", "if", 
    "else", "elif", "return", "void", "int", "public", "class", "bool", "vector", "swap"
  ];

  const tokens = line.split(/(\s+|\b\w+\b|[^\w\s])/g);

  return (
    <span>
      {tokens.map((token, idx) => {
        const trimmed = token.trim();
        if (keywords.includes(trimmed)) {
          return <span key={idx} className="text-syntax-keyword font-semibold">{token}</span>;
        }
        if (/^[a-zA-Z_]\w*$/.test(trimmed) && idx < tokens.length - 1 && tokens[idx + 1].trim() === "(") {
          return <span key={idx} className="text-syntax-function font-medium">{token}</span>;
        }
        if (/^\d+$/.test(trimmed)) {
          return <span key={idx} className="text-syntax-number">{token}</span>;
        }
        if (trimmed === "arr" || trimmed === "key" || trimmed === "temp" || trimmed === "pi") {
          return <span key={idx} className="text-syntax-variable">{token}</span>;
        }
        return <span key={idx}>{token}</span>;
      })}
    </span>
  );
};

export default function RightPanel({
  selectedLanguage,
  setSelectedLanguage,
  currentStep,
  activeAlgorithm
}) {
  const codeContainerRef = useRef(null);

  const { highlightedLine, stats, variables } = currentStep;
  const codeLines = activeAlgorithm?.code?.[selectedLanguage] || [];

  // Scroll active highlighted line into view
  useEffect(() => {
    if (codeContainerRef.current && highlightedLine >= 0) {
      const parent = codeContainerRef.current;
      const activeLineElem = parent.querySelector(`[data-line-idx="${highlightedLine}"]`);
      if (activeLineElem) {
        // Smooth scroll to highlighted line if out of view
        const parentRect = parent.getBoundingClientRect();
        const activeRect = activeLineElem.getBoundingClientRect();
        if (activeRect.top < parentRect.top || activeRect.bottom > parentRect.bottom) {
          activeLineElem.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    }
  }, [highlightedLine]);

  if (!activeAlgorithm) {
    return (
      <aside className="w-80 bg-editor-panel border-l border-editor-border flex flex-col h-full overflow-hidden select-none shrink-0">
        <div className="flex-1 flex items-center justify-center p-6 text-center text-editor-muted">
          <p className="text-xs">No algorithm loaded.</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-80 bg-editor-panel border-l border-editor-border flex flex-col h-full overflow-hidden select-none shrink-0">
      
      {/* SECTION 1: Code Workspace with Highlighter */}
      <div className="flex-1 border-b border-editor-border flex flex-col min-h-[220px]">
        
        {/* Code Bar Header */}
        <div className="px-4 py-2 bg-editor-sidebar border-b border-editor-border flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Code className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-[10px] font-semibold text-white tracking-wide uppercase">
              IDE Source Code
            </span>
          </div>
          
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="bg-editor-bg border border-editor-border text-[10px] font-medium text-white px-2 py-0.5 rounded focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="cpp">C++</option>
            <option value="java">Java</option>
          </select>
        </div>

        {/* Code Lines Editor Panel */}
        <div 
          ref={codeContainerRef}
          className="flex-1 overflow-y-auto bg-editor-bg p-3 font-mono text-[11px] leading-5 text-editor-text"
        >
          {codeLines.map((line, idx) => {
            const isHighlighted = highlightedLine === idx;
            return (
              <div
                key={idx}
                data-line-idx={idx}
                className={`flex w-full ${
                  isHighlighted 
                    ? "bg-blue-950/50 border-l-2 border-blue-500 pl-0.5" 
                    : "pl-1 hover:bg-editor-highlight/25"
                }`}
              >
                {/* Gutter index */}
                <span className="w-6 text-right pr-2 text-editor-gutter select-none text-[10px]">
                  {idx + 1}
                </span>
                {/* Code body */}
                <span className="flex-1 whitespace-pre">
                  {tokenizeCodeLine(line)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: Algorithm Information Card */}
      <div className="h-[280px] bg-editor-sidebar flex flex-col">
        
        {/* Header */}
        <div className="px-4 py-2 bg-editor-sidebar border-b border-editor-border flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-teal-400" />
            <span className="text-[10px] font-semibold text-white tracking-wide uppercase">
              Algorithm Specs
            </span>
          </div>
          <span className="text-[9px] text-editor-muted">
            {activeAlgorithm.name}
          </span>
        </div>

        {/* Specs Details Scroll Box */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs text-editor-text">
          
          {/* Complexity Metrics grid */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-editor-bg/75 border border-editor-border/40 p-2 rounded">
              <span className="text-[9px] text-editor-muted flex items-center gap-1">
                <Clock className="w-2.5 h-2.5 text-yellow-500" /> Time Complexity
              </span>
              <div className="text-[10px] font-mono text-white mt-1">
                <div>Worst: {activeAlgorithm.timeComplexity.worst}</div>
                <div>Avg: {activeAlgorithm.timeComplexity.average}</div>
                <div>Best: {activeAlgorithm.timeComplexity.best}</div>
              </div>
            </div>
            
            <div className="bg-editor-bg/75 border border-editor-border/40 p-2 rounded">
              <span className="text-[9px] text-editor-muted flex items-center gap-1">
                <Layers className="w-2.5 h-2.5 text-purple-500" /> Space & Properties
              </span>
              <div className="text-[10px] font-mono text-white mt-1">
                <div>Space: {activeAlgorithm.spaceComplexity}</div>
                <div>Stable: {activeAlgorithm.stable ? "Yes" : "No"}</div>
                <div>In-Place: {activeAlgorithm.inPlace ? "Yes" : "No"}</div>
              </div>
            </div>
          </div>

          {/* Scope Variables */}
          <div className="space-y-1.5">
            <span className="text-[9px] text-editor-muted uppercase tracking-wider font-semibold block">
              Active Call Stack Variables
            </span>
            <div className="grid grid-cols-2 gap-1.5 max-h-[85px] overflow-y-auto">
              {variables && Object.keys(variables).length > 0 ? (
                Object.entries(variables).map(([key, val]) => (
                  <div key={key} className="flex justify-between items-center bg-editor-bg px-2 py-0.5 rounded border border-editor-border/40 text-[9px] font-mono">
                    <span className="text-teal-400">{key}:</span>
                    <span className="text-white truncate max-w-[60px]" title={String(val)}>
                      {typeof val === "object" ? JSON.stringify(val) : String(val)}
                    </span>
                  </div>
                ))
              ) : (
                <span className="text-[9px] text-editor-muted italic col-span-2 text-center py-1">
                  Scope is clean.
                </span>
              )}
            </div>
          </div>

          {/* Advantages & Use Cases details */}
          <div className="space-y-1 bg-editor-bg/50 p-2 rounded border border-editor-border/30">
            <span className="text-[9px] text-editor-muted uppercase font-bold block">Common Use Cases</span>
            <p className="text-[10px] leading-relaxed text-editor-muted">
              {activeAlgorithm.commonUseCases?.join(", ") || "N/A"}
            </p>
          </div>

        </div>
      </div>
    </aside>
  );
}
