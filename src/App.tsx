import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SecureArenaGate } from './components/SecureArenaGate';
import { TopNavbar } from './components/TopNavbar';
import { StatusBanner } from './components/StatusBanner';
import { ProblemStatement } from './components/ProblemStatement';
import { CodeEditorPane } from './components/CodeEditorPane';
import { HistoryModal } from './components/HistoryModal';
import { LeaderboardModal } from './components/LeaderboardModal';
import { FinishExamModal } from './components/FinishExamModal';
import { PROBLEMS } from './mock/problems';
import { ProblemId, Submission, EvaluationResult, TestResult, SampleRunResult } from './types';
import { pyodideService } from './services/pyodideRunner';
import { realtimeSync } from './services/realtimeSync';
import { CheckCircle2, Lock, ArrowLeft } from 'lucide-react';

export const App: React.FC = () => {
  // Theme state ('light' | 'dark'), defaulting to 'light' and persisted in localStorage
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('exam_portal_theme');
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('exam_portal_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        toggleTheme();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleTheme]);

  // Pre-exam Secure Arena entry gate state
  const [hasEnteredArena, setHasEnteredArena] = useState<boolean>(false);

  const [activeProblemId, setActiveProblemId] = useState<ProblemId>('A');

  // Left pane tab: 'description' or 'result'
  const [activeLeftTab, setActiveLeftTab] = useState<'description' | 'result'>('description');

  // Bottom console tab: 'sample' | 'custom' | 'output'
  const [activeConsoleTab, setActiveConsoleTab] = useState<'sample' | 'custom' | 'output'>('sample');

  // Preserve user code per problem in local state
  const [codePerProblem, setCodePerProblem] = useState<Record<ProblemId, string>>(() => {
    const initial: Record<string, string> = {};
    for (const p of PROBLEMS) {
      initial[p.id] = p.starterCode.Python;
    }
    return initial as Record<ProblemId, string>;
  });

  // Remaining submissions per problem (max 5)
  const [submissionsRemaining, setSubmissionsRemaining] = useState<Record<ProblemId, number>>(() => {
    const initial: Record<string, number> = {};
    for (const p of PROBLEMS) {
      initial[p.id] = 5;
    }
    return initial as Record<ProblemId, number>;
  });

  // Evaluation results per problem (full 10 tests for Result tab)
  const [evaluationPerProblem, setEvaluationPerProblem] = useState<Record<ProblemId, EvaluationResult | null>>({
    A: null,
    B: null,
    C: null,
    D: null
  });

  // Sample tests run results per problem (for bottom console)
  const [sampleRunPerProblem, setSampleRunPerProblem] = useState<Record<ProblemId, SampleRunResult | null>>({
    A: null,
    B: null,
    C: null,
    D: null
  });

  // Past submissions history
  const [submissions, setSubmissions] = useState<Submission[]>([]);

  // Execution runner state
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Modals state
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState<boolean>(false);
  const [isFinishOpen, setIsFinishOpen] = useState<boolean>(false);
  const [isExamCompleted, setIsExamCompleted] = useState<boolean>(false);

  // Resizable Horizontal Split Workspace (default 45% left / 55% right)
  const [leftPanePercent, setLeftPanePercent] = useState<number>(45);
  const isWorkspaceDraggingRef = useRef<boolean>(false);
  const workspaceContainerRef = useRef<HTMLDivElement>(null);

  // Initialize Pyodide silently on app mount
  useEffect(() => {
    pyodideService.init().catch((err) => {
      console.warn('Initial Pyodide warm-up:', err);
    });
  }, []);

  // Multi-device real-time collaborative code sync subscription
  useEffect(() => {
    realtimeSync.subscribeToRoom((problemId, remoteCode) => {
      setCodePerProblem((prev) => {
        if (prev[problemId] === remoteCode) return prev;
        return {
          ...prev,
          [problemId]: remoteCode
        };
      });
    });

    return () => {
      realtimeSync.unsubscribe();
    };
  }, []);

  // Find active problem
  const currentProblem = PROBLEMS.find((p) => p.id === activeProblemId) || PROBLEMS[0];
  const currentCode = codePerProblem[activeProblemId] || currentProblem.starterCode.Python;
  const currentRemaining = submissionsRemaining[activeProblemId] ?? 5;
  const currentEvaluation = evaluationPerProblem[activeProblemId];
  const currentSampleRun = sampleRunPerProblem[activeProblemId];

  // Problem navigation helpers
  const problemIds = PROBLEMS.map((p) => p.id as ProblemId);
  const currentIndex = problemIds.indexOf(activeProblemId);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < problemIds.length - 1;

  const handlePrevProblem = useCallback(() => {
    if (hasPrev) {
      setActiveProblemId(problemIds[currentIndex - 1]);
      setActiveLeftTab('description');
    }
  }, [hasPrev, currentIndex, problemIds]);

  const handleNextProblem = useCallback(() => {
    if (hasNext) {
      setActiveProblemId(problemIds[currentIndex + 1]);
      setActiveLeftTab('description');
    }
  }, [hasNext, currentIndex, problemIds]);

  // Handle code change (updates local state & pushes live sync to other devices)
  const handleCodeChange = (newCode: string) => {
    setCodePerProblem((prev) => ({
      ...prev,
      [activeProblemId]: newCode
    }));
    realtimeSync.pushCode(activeProblemId, newCode);
  };

  // Reset starter code (updates local state & pushes reset code to other devices)
  const handleResetCode = () => {
    if (window.confirm('Reset code to original starter template? Any unsaved edits will be lost.')) {
      const starter = currentProblem.starterCode.Python;
      setCodePerProblem((prev) => ({
        ...prev,
        [activeProblemId]: starter
      }));
      realtimeSync.pushCode(activeProblemId, starter);
    }
  };

  // Run sample tests (stays on Sample Tests tab in bottom console)
  const handleRunSampleTests = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveConsoleTab('sample');

    try {
      const evalResult = await pyodideService.evaluateTestCases(
        currentCode,
        currentProblem.sampleTestCases,
        false
      );

      const allPassed = evalResult.passedCount === evalResult.totalCount;
      setSampleRunPerProblem((prev) => ({
        ...prev,
        [activeProblemId]: {
          results: evalResult.results,
          passedCount: evalResult.passedCount,
          totalCount: evalResult.totalCount,
          allPassed,
          totalTimeMs: evalResult.totalTimeMs
        }
      }));
    } catch (err: any) {
      console.error('Error running sample tests:', err);
    } finally {
      setIsRunning(false);
    }
  };

  // Submit solution (evaluates all 10 test cases and auto-switches left pane to Result tab)
  const handleSubmitSolution = useCallback(async () => {
    if (isRunning || currentRemaining <= 0) return;
    setIsRunning(true);

    try {
      const allTestCases = [
        ...currentProblem.sampleTestCases,
        ...currentProblem.hiddenTestCases
      ];

      const evalResult = await pyodideService.evaluateTestCases(
        currentCode,
        allTestCases,
        true
      );

      // Decrement submissions left
      setSubmissionsRemaining((prev) => ({
        ...prev,
        [activeProblemId]: Math.max(prev[activeProblemId] - 1, 0)
      }));

      // Store evaluation
      setEvaluationPerProblem((prev) => ({
        ...prev,
        [activeProblemId]: evalResult
      }));

      // Auto-switch left pane to Result tab!
      setActiveLeftTab('result');

      // Record submission in session history
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
      const newSubmission: Submission = {
        id: `SUB-${Date.now().toString().slice(-5)}`,
        problemId: activeProblemId,
        timestamp: timeStr,
        verdict: evalResult.verdict,
        runtimeMs: evalResult.totalTimeMs,
        memoryMb: evalResult.memoryMb,
        passedCount: evalResult.passedCount,
        totalCount: evalResult.totalCount,
        language: 'Python',
        code: currentCode
      };

      setSubmissions((prev) => [newSubmission, ...prev]);
    } catch (err: any) {
      console.error('Error during submission:', err);
    } finally {
      setIsRunning(false);
    }
  }, [isRunning, currentRemaining, currentProblem, currentCode, activeProblemId]);

  // Run custom input
  const handleRunCustomInput = async (customStdin: string) => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveConsoleTab('output');

    try {
      const res = await pyodideService.runSingle(currentCode, customStdin);
      const testResult: TestResult = {
        testCaseId: 999,
        testIndex: 1,
        isSample: false,
        input: customStdin,
        expectedOutput: '[Custom Standard Input]',
        actualOutput: res.stdout,
        passed: !res.error,
        executionTimeMs: res.executionTimeMs,
        stderr: res.stderr,
        error: res.error,
        errorType: res.error ? 'Runtime Error' : undefined
      };

      setEvaluationPerProblem((prev) => ({
        ...prev,
        [activeProblemId]: {
          verdict: res.error ? 'Runtime Error' : 'Accepted',
          results: [testResult],
          totalTimeMs: res.executionTimeMs,
          passedCount: res.error ? 0 : 1,
          totalCount: 1,
          memoryMb: 3.3,
          pointsAwarded: res.error ? 0 : 100,
          subtitle: res.error ? 'Your code encountered a runtime exception.' : 'Executed custom standard input.',
          isCustomInput: true
        }
      }));
    } catch (err: any) {
      console.error('Error running custom input:', err);
    } finally {
      setIsRunning(false);
    }
  };

  // Wire Global Keyboard Shortcuts (only active once inside the arena)
  useEffect(() => {
    if (!hasEnteredArena) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+Shift+Enter -> Submit
      if (e.ctrlKey && e.shiftKey && e.key === 'Enter') {
        e.preventDefault();
        handleSubmitSolution();
      }
      // Ctrl+[ -> Prev Problem
      else if (e.ctrlKey && e.key === '[') {
        e.preventDefault();
        handlePrevProblem();
      }
      // Ctrl+] -> Next Problem
      else if (e.ctrlKey && e.key === ']') {
        e.preventDefault();
        handleNextProblem();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasEnteredArena, handleSubmitSolution, handlePrevProblem, handleNextProblem]);

  // Handlers for entering and leaving the pre-exam gate
  const handleEnterArena = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }
    setHasEnteredArena(true);
  }, []);

  const handleGateBack = useCallback(() => {
    if (window.history.length > 1) {
      window.history.back();
    }
  }, []);

  // Resizable Vertical Divider Handlers (Left/Right split)
  const handleWorkspaceDividerMouseDown = (e: React.MouseEvent) => {
    isWorkspaceDraggingRef.current = true;
    document.addEventListener('mousemove', handleWorkspaceDividerMouseMove);
    document.addEventListener('mouseup', handleWorkspaceDividerMouseUp);
  };

  const handleWorkspaceDividerMouseMove = (e: MouseEvent) => {
    if (!isWorkspaceDraggingRef.current || !workspaceContainerRef.current) return;
    const containerRect = workspaceContainerRef.current.getBoundingClientRect();
    const offsetX = e.clientX - containerRect.left;
    const newPercent = (offsetX / containerRect.width) * 100;
    if (newPercent >= 25 && newPercent <= 75) {
      setLeftPanePercent(newPercent);
    }
  };

  const handleWorkspaceDividerMouseUp = () => {
    isWorkspaceDraggingRef.current = false;
    document.removeEventListener('mousemove', handleWorkspaceDividerMouseMove);
    document.removeEventListener('mouseup', handleWorkspaceDividerMouseUp);
  };

  // Count uniquely solved problems
  const solvedProblemIds = new Set<ProblemId>(
    submissions.filter((s) => s.verdict === 'Accepted').map((s) => s.problemId)
  );

  const invisibleThemeToggle = (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className="fixed bottom-0 right-0 w-9 h-9 opacity-0 cursor-default z-50 bg-transparent border-0 outline-none focus:outline-none"
    />
  );

  // If user has not yet entered the arena, render the full-screen entry gate
  if (!hasEnteredArena) {
    return (
      <>
        <SecureArenaGate
          onEnter={handleEnterArena}
          onBack={handleGateBack}
        />
        {invisibleThemeToggle}
      </>
    );
  }

  // If exam is completed
  if (isExamCompleted) {
    return (
      <div className="h-screen w-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100 flex items-center justify-center p-6 select-none font-sans">
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-[#1e293b] rounded-xl p-8 max-w-lg w-full text-center space-y-5 shadow-2xl">
          <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800/80 rounded-full flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Exam Submitted Successfully
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Assessment CCO CIE-3 L to V Section DEC 2026 has concluded.
            </p>
          </div>
          <div className="bg-slate-50 dark:bg-[#0b0f19] border border-slate-200 dark:border-[#1e293b] rounded-lg p-4 space-y-2 text-xs font-mono">
            <div className="flex justify-between text-slate-500 dark:text-slate-400">
              <span>Candidate ID:</span>
              <span className="text-slate-900 dark:text-slate-200">21BCE1042</span>
            </div>
            <div className="flex justify-between text-slate-500 dark:text-slate-400">
              <span>Problems Solved:</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">{solvedProblemIds.size} / 4</span>
            </div>
            <div className="flex justify-between text-slate-500 dark:text-slate-400">
              <span>Total Submissions:</span>
              <span className="text-blue-600 dark:text-blue-400">{submissions.length}</span>
            </div>
            <div className="flex justify-between text-slate-500 dark:text-slate-400">
              <span>Completion Timestamp:</span>
              <span className="text-slate-700 dark:text-slate-300">{new Date().toLocaleString()}</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
            <Lock className="w-3.5 h-3.5" />
            <span>Session finalized &amp; locked. You may close this window.</span>
          </div>
          <button
            onClick={() => setIsExamCompleted(false)}
            className="w-full py-2 bg-slate-100 dark:bg-[#161e2e] hover:bg-slate-200 dark:hover:bg-[#1e293b] border border-slate-200 dark:border-[#1e293b] text-slate-700 dark:text-slate-300 rounded text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Review Exam Interface</span>
          </button>
        </div>
        {invisibleThemeToggle}
      </div>
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-white dark:bg-[#090d16] text-slate-900 dark:text-slate-100">
      {/* 1. Top Navigation Bar */}
      <TopNavbar
        activeProblemId={activeProblemId}
        problemIds={problemIds}
        onSelectProblem={(id) => {
          setActiveProblemId(id);
          setActiveLeftTab('description');
        }}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
        onOpenFinish={() => setIsFinishOpen(true)}
        submissionCount={submissions.length}
        solvedProblemIds={solvedProblemIds}
      />

      {/* 2. Static Reconnection Alert Banner */}
      <StatusBanner />

      {/* 3. Resizable Split-Pane Workspace */}
      <div 
        ref={workspaceContainerRef}
        className="flex-1 flex min-h-0 relative overflow-hidden"
      >
        {/* Left Pane: Problem Statement (Description & Result Tabs) */}
        <div 
          className="h-full overflow-hidden flex flex-col"
          style={{ width: `${leftPanePercent}%` }}
        >
          <ProblemStatement
            problem={currentProblem}
            onPrevProblem={handlePrevProblem}
            onNextProblem={handleNextProblem}
            hasPrev={hasPrev}
            hasNext={hasNext}
            remainingSubmissions={currentRemaining}
            evaluation={currentEvaluation}
            activeLeftTab={activeLeftTab}
            onSelectLeftTab={setActiveLeftTab}
          />
        </div>

        {/* Draggable Vertical Splitter Handle */}
        <div
          onMouseDown={handleWorkspaceDividerMouseDown}
          className="w-1.5 bg-[#f1f5f9] dark:bg-[#090d16] hover:bg-blue-500/40 dark:hover:bg-blue-600/50 border-x border-[#e2e8f0] dark:border-[#1c2536] cursor-col-resize flex items-center justify-center group shrink-0 select-none z-10 transition-colors"
          title="Drag left or right to resize workspace panes"
        >
          <div className="w-0.5 h-8 bg-slate-300 dark:bg-slate-600 group-hover:bg-blue-500 dark:group-hover:bg-blue-400 rounded-full transition-colors" />
        </div>

        {/* Right Pane: Code Editor & Resizable Console */}
        <div 
          className="h-full overflow-hidden flex flex-col"
          style={{ width: `${100 - leftPanePercent}%` }}
        >
          <CodeEditorPane
            problem={currentProblem}
            currentCode={currentCode}
            onCodeChange={handleCodeChange}
            onResetCode={handleResetCode}
            onRunSampleTests={handleRunSampleTests}
            onSubmitSolution={handleSubmitSolution}
            onRunCustomInput={handleRunCustomInput}
            isRunning={isRunning}
            evaluation={currentEvaluation}
            sampleRunResult={currentSampleRun}
            activeConsoleTab={activeConsoleTab}
            onSelectConsoleTab={setActiveConsoleTab}
            remainingSubmissions={currentRemaining}
          />
        </div>
      </div>

      {/* 4. Modals */}
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        submissions={submissions}
      />

      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        userSolvedCount={solvedProblemIds.size}
      />

      <FinishExamModal
        isOpen={isFinishOpen}
        onClose={() => setIsFinishOpen(false)}
        onConfirmFinish={() => {
          setIsFinishOpen(false);
          setIsExamCompleted(true);
        }}
        solvedCount={solvedProblemIds.size}
        totalProblems={PROBLEMS.length}
        totalSubmissions={submissions.length}
      />

      {invisibleThemeToggle}
    </div>
  );
};
