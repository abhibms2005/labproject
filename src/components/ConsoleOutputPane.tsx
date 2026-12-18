import React, { useState } from 'react';
import { 
  Play, 
  CheckCircle2, 
  XCircle, 
  Clock
} from 'lucide-react';
import { TestCase, EvaluationResult, SampleRunResult } from '../types';

interface ConsoleOutputPaneProps {
  sampleTestCases: TestCase[];
  sampleRunResult: SampleRunResult | null;
  evaluation: EvaluationResult | null;
  isRunning: boolean;
  onRunCustomInput: (input: string) => void;
  height: number;
  activeConsoleTab: 'sample' | 'custom' | 'output';
  onSelectConsoleTab: (tab: 'sample' | 'custom' | 'output') => void;
}

export const ConsoleOutputPane: React.FC<ConsoleOutputPaneProps> = ({
  sampleTestCases,
  sampleRunResult,
  evaluation,
  isRunning,
  onRunCustomInput,
  height,
  activeConsoleTab,
  onSelectConsoleTab
}) => {
  const [customInputText, setCustomInputText] = useState<string>('');

  return (
    <div 
      className="flex flex-col bg-white dark:bg-[#090d16] border-t border-[#e2e8f0] dark:border-[#1c2536] select-text overflow-hidden shrink-0"
      style={{ height: `${height}px` }}
    >
      {/* Console Tab Header: Clean, Iconless Tabs with Underline Indicator */}
      <div className="h-10 bg-white dark:bg-[#090d16] border-b border-[#e2e8f0] dark:border-[#1c2536] px-4 flex items-center justify-between select-none shrink-0">
        <div className="flex items-center gap-4 h-full">
          {/* Sample Tests Tab: No icon, plain 'Sample Tests' initially, 'Sample Tests 2/2' after run */}
          <button
            onClick={() => onSelectConsoleTab('sample')}
            className={`h-full text-[13.5px] flex items-center gap-1.5 transition-colors ${
              activeConsoleTab === 'sample'
                ? 'text-slate-900 dark:text-white font-semibold border-b-2 border-slate-900 dark:border-blue-500'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 font-medium border-b-2 border-transparent'
            }`}
          >
            <span>Sample Tests</span>
            {sampleRunResult && (
              <span
                className={`text-[12px] font-bold ${
                  sampleRunResult.allPassed ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                }`}
              >
                {sampleRunResult.passedCount}/{sampleRunResult.totalCount}
              </span>
            )}
          </button>

          {/* Custom Input Tab: No icon */}
          <button
            onClick={() => onSelectConsoleTab('custom')}
            className={`h-full text-[13.5px] flex items-center transition-colors ${
              activeConsoleTab === 'custom'
                ? 'text-slate-900 dark:text-white font-semibold border-b-2 border-slate-900 dark:border-blue-500'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 font-medium border-b-2 border-transparent'
            }`}
          >
            Custom Input
          </button>

          {/* Output Tab: No icon */}
          <button
            onClick={() => onSelectConsoleTab('output')}
            className={`h-full text-[13.5px] flex items-center gap-1.5 transition-colors ${
              activeConsoleTab === 'output'
                ? 'text-slate-900 dark:text-white font-semibold border-b-2 border-slate-900 dark:border-blue-500'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 font-medium border-b-2 border-transparent'
            }`}
          >
            <span>Output</span>
            {evaluation && (
              <span
                className={`w-2 h-2 rounded-full ${
                  evaluation.verdict === 'Accepted' ? 'bg-emerald-500' : 'bg-red-500'
                }`}
              />
            )}
          </button>
        </div>

        {/* Tab Right: Running indicator or runtime (Console Ready label removed) */}
        <div className="text-[12px] text-slate-500 flex items-center gap-1.5 font-mono">
          {isRunning ? (
            <span className="text-amber-400 flex items-center gap-1.5 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              Running in Python runtime...
            </span>
          ) : sampleRunResult ? (
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              {sampleRunResult.totalTimeMs} ms
            </span>
          ) : null}
        </div>
      </div>

      {/* Tab Body */}
      <div className="flex-1 overflow-y-auto p-4 text-[13px] font-sans">
        {/* ================= SAMPLE TESTS TAB ================= */}
        {activeConsoleTab === 'sample' && (
          <div className="h-full">
            {isRunning ? (
              <div className="flex flex-col items-center justify-center py-8 text-slate-400 space-y-3">
                <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-xs font-mono text-slate-300">
                  Executing sample tests against Python engine...
                </p>
              </div>
            ) : !sampleRunResult ? (
              /* Initial State: Only display exact helper text before running */
              <div className="text-left">
                <p className="text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  Click <strong className="text-slate-900 dark:text-white font-semibold">Run sample tests</strong> to check your code against the provided examples &mdash; no need to type input. For SQL, the tables and data are set up automatically; just write your SELECT.
                </p>
              </div>
            ) : (
              /* Once Run: Green/Red Summary Alert and Sample Cards */
              <div className="space-y-3">
                {/* Summary Alert */}
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded border text-xs font-medium ${
                    sampleRunResult.allPassed
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-800/60 dark:text-emerald-300'
                      : 'bg-red-50 border-red-200 text-red-700 dark:bg-red-950/40 dark:border-red-800/60 dark:text-red-300'
                  }`}
                >
                  {sampleRunResult.allPassed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                  )}
                  <span>
                    {sampleRunResult.passedCount}/{sampleRunResult.totalCount} sample tests passed
                  </span>
                </div>

                {/* Sample Cards: Sample 1, Sample 2 */}
                <div className="space-y-3">
                  {sampleTestCases.map((tc, idx) => {
                    const runRes = sampleRunResult?.results[idx];
                    const passed = runRes ? runRes.passed : undefined;

                    return (
                      <div
                        key={tc.id}
                        className="border border-[#e2e8f0] dark:border-[#1c2536] rounded-md bg-[#f8fafc] dark:bg-[#0e1422] overflow-hidden"
                      >
                        {/* Sample Card Header */}
                        <div className="bg-[#f1f5f9] dark:bg-[#111827] px-3 py-1.5 flex items-center justify-between border-b border-[#e2e8f0] dark:border-[#1c2536] text-xs font-semibold text-slate-700 dark:text-slate-300">
                          <div className="flex items-center gap-2">
                            {passed === true ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            ) : passed === false ? (
                              <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                            ) : (
                              <span className="w-2 h-2 rounded-full bg-slate-500" />
                            )}
                            <span>Sample {idx + 1}</span>
                          </div>

                          {runRes && (
                            <span className="font-mono text-[10px] text-slate-400">
                              {runRes.executionTimeMs} ms
                            </span>
                          )}
                        </div>

                        {/* Sample Card Body: INPUT and EXPECTED (plus ACTUAL if failed) */}
                        <div className="p-3 space-y-2">
                          <div
                            className={`grid gap-2 font-mono text-xs ${
                              passed === false ? 'grid-cols-3' : 'grid-cols-2'
                            }`}
                          >
                            <div>
                              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
                                INPUT
                              </span>
                              <pre className="p-2 bg-white dark:bg-[#090d16] border border-[#e2e8f0] dark:border-[#1c2536] rounded text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                                {tc.input}
                              </pre>
                            </div>

                            <div>
                              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
                                EXPECTED
                              </span>
                              <pre className="p-2 bg-white dark:bg-[#090d16] border border-[#e2e8f0] dark:border-[#1c2536] rounded text-emerald-700 dark:text-emerald-400 whitespace-pre-wrap">
                                {tc.expectedOutput}
                              </pre>
                            </div>

                            {passed === false && (
                              <div>
                                <span className="text-[10px] font-bold text-red-600 dark:text-red-400 uppercase tracking-wider block mb-1">
                                  ACTUAL
                                </span>
                                <pre className="p-2 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 rounded text-red-700 dark:text-red-300 whitespace-pre-wrap">
                                  {runRes?.actualOutput || (runRes?.error ? '[Execution Error]' : '[Empty]')}
                                </pre>
                              </div>
                            )}
                          </div>

                          {runRes?.stderr && (
                            <div className="mt-2">
                              <span className="text-[10px] font-bold text-red-600 dark:text-red-400 uppercase tracking-wider block mb-0.5">
                                Error Output:
                              </span>
                              <pre className="p-2 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/70 rounded text-red-700 dark:text-red-300 text-[11px] font-mono whitespace-pre-wrap">
                                {runRes.stderr}
                              </pre>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= CUSTOM INPUT TAB ================= */}
        {activeConsoleTab === 'custom' && (
          <div className="space-y-3 h-full flex flex-col">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Custom Standard Input (stdin):
              </span>
              <button
                onClick={() => onRunCustomInput(customInputText)}
                disabled={isRunning}
                className="px-3 py-1 bg-[#1e3a5f] hover:bg-[#172e4c] dark:bg-blue-600 dark:hover:bg-blue-700 disabled:opacity-50 text-white rounded text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <Play className="w-3 h-3 fill-white" />
                <span>Run with Custom Input</span>
              </button>
            </div>
            <textarea
              value={customInputText}
              onChange={(e) => setCustomInputText(e.target.value)}
              placeholder="Paste or type test input data here..."
              className="w-full flex-1 min-h-[100px] p-2.5 font-mono text-xs bg-white dark:bg-[#090d16] border border-[#e2e8f0] dark:border-[#1c2536] rounded text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>
        )}

        {/* ================= OUTPUT TAB ================= */}
        {activeConsoleTab === 'output' && (
          <div className="h-full">
            {isRunning ? (
              <div className="flex flex-col items-center justify-center h-full py-8 text-slate-500 dark:text-slate-400 space-y-3">
                <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-xs font-mono text-slate-700 dark:text-slate-300">
                  Executing Python test harness...
                </p>
              </div>
            ) : !evaluation ? (
              <div className="text-left">
                <p className="text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  Click <strong className="text-slate-900 dark:text-white font-semibold">Run sample tests</strong> to check your code against the provided examples &mdash; no need to type input. For SQL, the tables and data are set up automatically; just write your SELECT.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Result summary banner */}
                <div
                  className={`p-3 rounded-md border flex items-center justify-between ${
                    evaluation.verdict === 'Accepted'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-800/60 dark:text-emerald-300'
                      : 'bg-red-50 border-red-200 text-red-700 dark:bg-red-950/40 dark:border-red-800/60 dark:text-red-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {evaluation.verdict === 'Accepted' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
                    )}
                    <div>
                      <div className="font-bold text-sm">
                        {evaluation.verdict} ({evaluation.passedCount}/{evaluation.totalCount} passed)
                      </div>
                      <div className="text-[11px] opacity-80">{evaluation.subtitle}</div>
                    </div>
                  </div>
                  <div className="font-mono text-xs text-right">
                    <span className="font-bold">{evaluation.totalTimeMs} ms</span>
                  </div>
                </div>

                {/* If custom input was run */}
                {evaluation.isCustomInput && evaluation.results[0] && (
                  <div className="border border-[#e2e8f0] dark:border-[#1c2536] rounded bg-[#f8fafc] dark:bg-[#0e1422] p-3 font-mono text-xs space-y-2">
                    <div>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block mb-1">Standard Output</span>
                      <pre className="p-2 bg-white dark:bg-[#090d16] border border-[#e2e8f0] dark:border-[#1c2536] rounded text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                        {evaluation.results[0].actualOutput || '[No output produced]'}
                      </pre>
                    </div>
                    {evaluation.results[0].stderr && (
                      <div>
                        <span className="text-[10px] text-red-600 dark:text-red-400 uppercase block mb-1">Standard Error</span>
                        <pre className="p-2 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 rounded text-red-700 dark:text-red-300 whitespace-pre-wrap">
                          {evaluation.results[0].stderr}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
