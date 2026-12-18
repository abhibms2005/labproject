import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Copy, 
  Check, 
  ShieldCheck, 
  Clock, 
  Camera, 
  Mic, 
  HelpCircle,
  CheckCircle2,
  XCircle,
  Lock,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Problem, EvaluationResult } from '../types';

interface ProblemStatementProps {
  problem: Problem;
  onPrevProblem: () => void;
  onNextProblem: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  remainingSubmissions: number;
  evaluation: EvaluationResult | null;
  activeLeftTab: 'description' | 'result';
  onSelectLeftTab: (tab: 'description' | 'result') => void;
}

export const ProblemStatement: React.FC<ProblemStatementProps> = ({
  problem,
  onPrevProblem,
  onNextProblem,
  hasPrev,
  hasNext,
  remainingSubmissions,
  evaluation,
  activeLeftTab,
  onSelectLeftTab
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedTestIndex, setExpandedTestIndex] = useState<number | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const toggleTestExpand = (idx: number) => {
    setExpandedTestIndex((prev) => (prev === idx ? null : idx));
  };

  // Only show Result tab if a submission has been made on this problem
  const hasResult = evaluation !== null;

  // Render inline backticked code tokens cleanly
  const renderInlineCode = (text: string) => {
    const parts = text.split(/(`[^`]+`)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
        return (
          <code
            key={idx}
            className="bg-slate-100 border border-slate-200 text-slate-800 dark:bg-[#0e1422] dark:border-[#1c2536] dark:text-slate-200 px-1.5 py-0.5 rounded font-mono text-[13px]"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    });
  };

  return (
    <div className="relative flex flex-col h-full bg-white dark:bg-[#090d16] border-r border-[#e2e8f0] dark:border-[#1c2536] select-text">
      {/* Top Tab Bar: Clean text-only tabs (h-11 flush with editor action bar) */}
      <div className="h-11 bg-white dark:bg-[#090d16] border-b border-[#e2e8f0] dark:border-[#1c2536] px-4 flex items-center shrink-0">
        <div className="flex items-center gap-4 h-full">
          {/* Tab 1: Description */}
          <button
            onClick={() => onSelectLeftTab('description')}
            className={`h-full text-sm flex items-center transition-colors ${
              hasResult
                ? activeLeftTab === 'description'
                  ? 'text-slate-900 dark:text-slate-100 font-semibold border-b-2 border-slate-900 dark:border-blue-500'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 font-medium border-b-2 border-transparent'
                : 'text-slate-900 dark:text-slate-200 font-semibold cursor-default border-b-2 border-transparent'
            }`}
          >
            Description
          </button>

          {/* Tab 2: Result (Only visible when user has submitted on this problem) */}
          {hasResult && (
            <button
              onClick={() => onSelectLeftTab('result')}
              className={`h-full text-sm font-medium transition-colors flex items-center gap-1.5 ${
                activeLeftTab === 'result'
                  ? 'text-slate-900 dark:text-slate-100 font-semibold border-b-2 border-slate-900 dark:border-blue-500'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 border-b-2 border-transparent'
              }`}
            >
              <span>Result</span>
              <span
                className={`w-2 h-2 rounded-full ${
                  evaluation.verdict === 'Accepted' ? 'bg-emerald-500' : 'bg-red-500'
                }`}
              />
            </button>
          )}
        </div>
      </div>

      {/* Main Tab Area */}
      {activeLeftTab === 'description' ? (
        /* ================= DESCRIPTION VIEW ================= */
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 text-slate-700 dark:text-slate-200">
          {/* Header Section: Title & Inline Metadata sitting directly together */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h1 className="text-[20px] font-bold text-slate-900 dark:text-slate-100 font-sans tracking-tight">
                {problem.title}
              </h1>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={onPrevProblem}
                  disabled={!hasPrev}
                  className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-[#111827] disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  title="Previous Problem (Ctrl+[)"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={onNextProblem}
                  disabled={!hasNext}
                  className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-[#111827] disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  title="Next Problem (Ctrl+])"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Metadata Row */}
            <div className="flex items-center gap-3 text-[13px]">
              <span className="bg-emerald-100 text-emerald-700 dark:bg-transparent dark:text-emerald-400 px-2.5 py-0.5 dark:px-0 dark:py-0 rounded-full font-medium">
                {problem.difficulty}
              </span>
              <span className="bg-slate-100 text-slate-700 dark:bg-transparent dark:text-slate-200 px-2.5 py-0.5 dark:px-0 dark:py-0 rounded-full font-medium">
                {problem.points} pts
              </span>
              <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1 font-mono text-[12px]">
                <Clock className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span>{problem.timeLimit}</span>
              </span>
              <span className="text-slate-500 dark:text-slate-400 font-mono text-[12px]">
                {problem.memoryLimit}
              </span>
            </div>
          </div>

          {/* Intro Paragraph */}
          <p className="text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">
            {renderInlineCode(problem.intro)}
          </p>

          {/* Sample Walkthrough: Conditionally rendered only when defined and non-empty */}
          {problem.walkthrough && problem.walkthrough.traceText?.trim() && (
            <div className="space-y-2">
              <h3 className="text-[17px] font-bold text-slate-900 dark:text-slate-100 font-sans">
                {problem.walkthrough.title}
              </h3>
              <pre className="bg-[#f1f5f9] border border-[#e2e8f0] text-[#1e293b] dark:bg-[#0e1422] dark:border-[#1c2536] dark:text-slate-200 rounded p-4 font-mono text-[13.5px] whitespace-pre overflow-x-auto leading-relaxed shadow-sm">
                {problem.walkthrough.traceText}
              </pre>
            </div>
          )}

          {/* Description & Task Section */}
          <div className="space-y-2">
            <h3 className="text-[14px] font-semibold text-slate-900 dark:text-slate-200">
              Description
            </h3>
            <p className="text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">
              {renderInlineCode(problem.description)}
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-[14px] font-semibold text-slate-900 dark:text-slate-200">
              Task
            </h3>
            <p className="text-[14px] leading-relaxed text-slate-700 dark:text-slate-300">
              {renderInlineCode(problem.task)}
            </p>
          </div>

          {/* Input Format */}
          <div className="space-y-1.5">
            <h3 className="text-[14px] font-semibold text-slate-900 dark:text-slate-200">
              Input Format
            </h3>
            <div className="bg-[#f1f5f9] border border-[#e2e8f0] text-[#1e293b] dark:bg-[#0e1422] dark:border-[#1c2536] dark:text-slate-200 rounded p-3.5 text-[13.5px] font-mono whitespace-pre-wrap leading-relaxed">
              {problem.inputFormat}
            </div>
          </div>

          {/* Output Format */}
          <div className="space-y-1.5">
            <h3 className="text-[14px] font-semibold text-slate-900 dark:text-slate-200">
              Output Format
            </h3>
            <div className="bg-[#f1f5f9] border border-[#e2e8f0] text-[#1e293b] dark:bg-[#0e1422] dark:border-[#1c2536] dark:text-slate-200 rounded p-3.5 text-[13.5px] font-mono whitespace-pre-wrap leading-relaxed">
              {problem.outputFormat}
            </div>
          </div>

          {/* Constraints */}
          <div className="space-y-1.5">
            <h3 className="text-[14px] font-semibold text-slate-900 dark:text-slate-200">
              Constraints
            </h3>
            <div className="bg-[#f1f5f9] border border-[#e2e8f0] text-[#1e293b] dark:bg-[#0e1422] dark:border-[#1c2536] dark:text-slate-300 rounded p-3.5 text-[13.5px] font-mono space-y-1.5">
              {problem.constraints.map((c, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></span>
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Examples */}
          <div className="space-y-3">
            <h3 className="text-[14px] font-semibold text-slate-900 dark:text-slate-200">
              Examples
            </h3>
            {problem.examples.map((ex) => (
              <div key={ex.id} className="border border-[#e2e8f0] dark:border-[#1c2536] rounded-md overflow-hidden bg-white dark:bg-[#0c111d]">
                <div className="bg-[#f1f5f9] dark:bg-[#0e1422] px-3.5 py-2 text-[13px] font-semibold text-slate-700 dark:text-slate-300 border-b border-[#e2e8f0] dark:border-[#1c2536] flex items-center justify-between">
                  <span>Example {ex.id}</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-[#e2e8f0] dark:divide-[#1c2536]">
                  <div className="p-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        INPUT
                      </span>
                      <button
                        onClick={() => handleCopy(ex.input, `in-${ex.id}`)}
                        className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white p-0.5 rounded transition-colors"
                        title="Copy Input"
                      >
                        {copiedId === `in-${ex.id}` ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                    <pre className="font-mono text-[13.5px] text-[#1e293b] dark:text-slate-200 bg-[#f1f5f9] dark:bg-[#090d16] p-3 rounded border border-[#e2e8f0] dark:border-[#1c2536] overflow-x-auto whitespace-pre-wrap">
                      {ex.input}
                    </pre>
                  </div>

                  <div className="p-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        OUTPUT
                      </span>
                      <button
                        onClick={() => handleCopy(ex.output, `out-${ex.id}`)}
                        className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white p-0.5 rounded transition-colors"
                        title="Copy Output"
                      >
                        {copiedId === `out-${ex.id}` ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                    <pre className="font-mono text-[13.5px] text-emerald-700 dark:text-emerald-400 bg-[#f1f5f9] dark:bg-[#090d16] p-3 rounded border border-[#e2e8f0] dark:border-[#1c2536] overflow-x-auto whitespace-pre-wrap">
                      {ex.output}
                    </pre>
                  </div>
                </div>

                {ex.explanation && (
                  <div className="px-3.5 py-2 bg-[#f8fafc] dark:bg-[#090d16] border-t border-[#e2e8f0] dark:border-[#1c2536] text-[12px] text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-slate-800 dark:text-slate-300">Explanation: </span>
                    {ex.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Explanation Callout Card */}
          {problem.explanationCallout && (
            <div className="bg-blue-50/70 dark:bg-[#121a2b] border-l-4 border-l-blue-500 border border-blue-200 dark:border-[#1e3a5f] rounded p-3.5 text-[13.5px] text-slate-700 dark:text-slate-300 flex items-start gap-2.5">
              <HelpCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <span className="font-semibold text-blue-700 dark:text-blue-300 block mb-0.5">Explanation:</span>
                {renderInlineCode(problem.explanationCallout)}
              </div>
            </div>
          )}

          {/* Unpinned Footer Info inside scrollable content */}
          <div className="border-t border-[#e2e8f0] dark:border-[#1c2536] pt-4 pb-12 flex flex-col gap-1.5 select-none">
            {/* Line 1: Scoring: ICPC */}
            <div className="text-slate-700 dark:text-slate-300 font-medium text-[13px]">
              Scoring: ICPC
            </div>

            {/* Line 2: Max submissions: 5 */}
            <div className="text-slate-500 dark:text-slate-400 text-[13px]">
              Max submissions: 5
            </div>

            {/* Line 3: Keyboard Shortcut Badges */}
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-mono pt-1">
              <span className="bg-slate-100 dark:bg-[#0e1422] px-1.5 py-0.5 rounded border border-slate-200 dark:border-[#1c2536] text-slate-700 dark:text-slate-300 text-[10px]">
                Ctrl+Shift+Enter
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-sans">Submit</span>
              <span className="text-slate-400 dark:text-slate-600">·</span>
              <span className="bg-slate-100 dark:bg-[#0e1422] px-1.5 py-0.5 rounded border border-slate-200 dark:border-[#1c2536] text-slate-700 dark:text-slate-300 text-[10px]">
                Ctrl+[/]
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-sans">Navigate</span>
            </div>
          </div>
        </div>
      ) : (
        /* ================= RESULT TAB (SUBMISSION VIEW) ================= */
        <div className="flex-1 overflow-y-auto px-5 py-5 pb-14 space-y-5 text-slate-800 dark:text-slate-200">
          {evaluation && (
            <>
              {/* Verdict Header */}
              <div className="flex items-start gap-3.5">
                {evaluation.verdict === 'Accepted' ? (
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-8 h-8 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <h2
                    className={`text-xl font-bold font-sans tracking-tight ${
                      evaluation.verdict === 'Accepted' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {evaluation.verdict}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed font-sans">
                    {evaluation.subtitle}
                  </p>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-4 gap-2 bg-[#f8fafc] dark:bg-[#0e1422] border border-[#e2e8f0] dark:border-[#1c2536] p-3 rounded-lg text-center font-mono">
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {evaluation.passedCount} / {evaluation.totalCount}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase mt-0.5">tests passed</div>
                </div>
                <div>
                  <div className={`text-sm font-bold ${evaluation.passedCount === evaluation.totalCount ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                    {evaluation.pointsAwarded} / 100
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase mt-0.5">pts</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {evaluation.totalTimeMs} ms
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase mt-0.5">runtime</div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {evaluation.memoryMb} MB
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase mt-0.5">memory</div>
                </div>
              </div>

              {/* Segmented Progress Bar (10 segments) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  <span>Execution Breakdown</span>
                  <span>{Math.round((evaluation.passedCount / evaluation.totalCount) * 100)}%</span>
                </div>
                <div className="grid grid-cols-10 gap-1.5 h-2">
                  {evaluation.results.map((res, i) => (
                    <div
                      key={i}
                      className={`h-full rounded-sm transition-all ${
                        res.passed ? 'bg-emerald-500' : 'bg-red-500'
                      }`}
                      title={`Test ${i + 1}: ${res.passed ? 'Passed' : res.errorType || 'Failed'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Test Case List (Test 1 to Test 10) */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center justify-between">
                  <span>Test Cases ({evaluation.results.length})</span>
                </div>

                <div className="space-y-1.5">
                  {evaluation.results.map((res) => {
                    const isExpanded = expandedTestIndex === res.testIndex;
                    return (
                      <div
                        key={res.testIndex}
                        className="border border-[#e2e8f0] dark:border-[#1c2536] rounded bg-white dark:bg-[#0e1422] overflow-hidden transition-colors"
                      >
                        <div
                          onClick={() => toggleTestExpand(res.testIndex)}
                          className="px-3 py-2 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-[#111827] text-xs select-none"
                        >
                          {/* Left: Icon, Label, Badge, Error Pill */}
                          <div className="flex items-center gap-2.5">
                            {res.passed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                            )}

                            <span className="font-semibold text-slate-800 dark:text-slate-200 font-mono">
                              Test {res.testIndex}
                            </span>

                            {res.isSample ? (
                              <span className="bg-slate-100 dark:bg-[#1c2536] text-slate-700 dark:text-slate-300 text-[10px] px-1.5 py-0.2 rounded font-mono font-medium">
                                sample
                              </span>
                            ) : (
                              <span className="bg-slate-50 dark:bg-[#0c111d] border border-slate-200 dark:border-[#1c2536] text-slate-500 dark:text-slate-400 text-[10px] px-1.5 py-0.2 rounded font-mono flex items-center gap-1">
                                <Lock className="w-2.5 h-2.5" />
                                hidden
                              </span>
                            )}

                            {!res.passed && (
                              <span className="bg-red-50 dark:bg-red-950/80 border border-red-200 dark:border-red-800/80 text-red-700 dark:text-red-400 text-[10px] px-1.5 py-0.2 rounded font-semibold">
                                {res.errorType || 'Wrong Answer'}
                              </span>
                            )}
                          </div>

                          {/* Right: Runtime & Chevron */}
                          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                            <span>{res.executionTimeMs} ms</span>
                            {isExpanded ? (
                              <ChevronUp className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                            )}
                          </div>
                        </div>

                        {/* Expanded details */}
                        {isExpanded && (
                          <div className="p-3 bg-[#f8fafc] dark:bg-[#090d16] border-t border-[#e2e8f0] dark:border-[#1c2536] text-xs font-mono space-y-2">
                            {!res.isSample ? (
                              <div className="p-2.5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/70 rounded text-[11px] text-red-700 dark:text-red-300 space-y-1 font-sans">
                                <div className="font-semibold text-red-800 dark:text-red-200">
                                  {res.passed ? 'Hidden Test Passed' : `${res.errorType || 'Evaluation Failure'} on Hidden Test`}
                                </div>
                                <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                                  The full error text is withheld on hidden test cases because it can contain the test's data &mdash; reproduce it with your own edge-case inputs.
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <div>
                                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block mb-0.5">Input</span>
                                  <pre className="p-2 bg-white dark:bg-[#0e1422] border border-[#e2e8f0] dark:border-[#1c2536] rounded text-slate-800 dark:text-slate-200 whitespace-pre-wrap">{res.input}</pre>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block mb-0.5">Expected Output</span>
                                    <pre className="p-2 bg-white dark:bg-[#0e1422] border border-[#e2e8f0] dark:border-[#1c2536] rounded text-emerald-700 dark:text-emerald-400 whitespace-pre-wrap">{res.expectedOutput}</pre>
                                  </div>
                                  <div>
                                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block mb-0.5">Your Output</span>
                                    <pre className={`p-2 rounded whitespace-pre-wrap border ${res.passed ? 'bg-white dark:bg-[#0e1422] border-[#e2e8f0] dark:border-[#1c2536] text-emerald-700 dark:text-emerald-400' : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-300'}`}>{res.actualOutput || (res.error ? '[Execution Error]' : '[Empty]')}</pre>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Floating Proctor Status Pill & Hover-Only Lockdown Popover */}
      <div className="group absolute bottom-3 left-4 z-30 select-none">
        {/* Hover Popover Card: Strictly rendered above pill on hover */}
        <div className="hidden group-hover:block pointer-events-none absolute bottom-full left-0 mb-2 w-[260px] bg-white dark:bg-[#0b111e] border border-slate-200 dark:border-[#1e293b] rounded-lg px-4 py-3 shadow-xl dark:shadow-2xl z-40">
          <div className="text-[13.5px] font-bold text-slate-900 dark:text-white mb-2.5 whitespace-nowrap font-sans">
            Proctoring Active — LOCKDOWN
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[13px] leading-snug">
              <span className="text-slate-500 dark:text-slate-400 font-sans">Tab Switches</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-white">0</span>
            </div>
            <div className="flex items-center justify-between text-[13px] leading-snug">
              <span className="text-slate-500 dark:text-slate-400 font-sans">Window Blurs</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-white">0</span>
            </div>
            <div className="flex items-center justify-between text-[13px] leading-snug">
              <span className="text-slate-500 dark:text-slate-400 font-sans">Copy Events</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-white">0</span>
            </div>
            <div className="flex items-center justify-between text-[13px] leading-snug">
              <span className="text-slate-500 dark:text-slate-400 font-sans">Paste Events</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-white">0</span>
            </div>
            <div className="flex items-center justify-between text-[13px] leading-snug">
              <span className="text-slate-500 dark:text-slate-400 font-sans">Right Clicks</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-white">0</span>
            </div>
            <div className="flex items-center justify-between text-[13px] leading-snug">
              <span className="text-slate-500 dark:text-slate-400 font-sans">Fullscreen Exits</span>
              <span className="font-mono font-semibold text-slate-900 dark:text-white">0</span>
            </div>
          </div>
        </div>

        {/* Floating Pill */}
        <div className="rounded-full bg-white/95 dark:bg-[#0e1422] px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2 border border-slate-200 dark:border-[#1c2536] shadow-sm dark:shadow-lg cursor-pointer">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="text-emerald-600 dark:text-emerald-400 font-medium">100%</span>
          <Camera className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
          <Mic className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
        </div>
      </div>
    </div>
  );
};
