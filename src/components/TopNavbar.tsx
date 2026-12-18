import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Users, 
  WifiOff, 
  Timer, 
  Volume2, 
  History, 
  Trophy, 
  Send 
} from 'lucide-react';
import { ProblemId } from '../types';

interface TopNavbarProps {
  activeProblemId: ProblemId;
  problemIds: ProblemId[];
  onSelectProblem: (id: ProblemId) => void;
  onOpenHistory: () => void;
  onOpenLeaderboard: () => void;
  onOpenFinish: () => void;
  submissionCount: number;
  solvedProblemIds: Set<ProblemId>;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  activeProblemId,
  problemIds,
  onSelectProblem,
  onOpenHistory,
  onOpenLeaderboard,
  onOpenFinish,
  solvedProblemIds
}) => {
  // Timer starting at 01:59:59 (7199 seconds)
  const [secondsRemaining, setSecondsRemaining] = useState<number>(7199);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  return (
    <header className="h-12 bg-white dark:bg-[#090d16] border-b border-[#e2e8f0] dark:border-[#1c2536] px-4 grid grid-cols-[1fr_auto_1fr] items-center select-none shrink-0 z-20">
      {/* Left: Back & Exam Title */}
      <div className="justify-self-start flex items-center gap-3 min-w-0">
        <button
          type="button"
          aria-label="Back"
          className="p-1 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 rounded transition-colors shrink-0"
          title="Back"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span 
          className="font-semibold text-[14px] tracking-wide text-slate-900 dark:text-slate-100 font-sans truncate max-w-[220px]" 
          title="CCO CIE-3 L to V Section DEC 2026"
        >
          CCO CIE-3 L to V Section DEC 2026
        </span>
      </div>

      {/* Center: Problem Switcher Tabs (A, B, C, D) - Strictly Dead-Center */}
      <div className="justify-self-center flex items-center gap-2.5 shrink-0">
        {problemIds.map((pid) => {
          const isActive = pid === activeProblemId;
          const isSolved = solvedProblemIds.has(pid);

          return (
            <button
              key={pid}
              onClick={() => onSelectProblem(pid)}
              className={`w-8 h-8 rounded-md text-sm font-semibold flex items-center justify-center transition-all relative ${
                isActive
                  ? 'bg-[#1e293b] text-white dark:bg-[#3b82f6] dark:text-white shadow-sm ring-1 ring-slate-700 dark:ring-blue-400'
                  : isSolved
                  ? 'bg-emerald-50 border border-emerald-400 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/70 dark:bg-emerald-950/30 dark:text-emerald-300 dark:hover:bg-emerald-900/40'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-[#0e1422]'
              }`}
              title={`Switch to Problem ${pid}${isSolved ? ' (Solved)' : ''}`}
            >
              <span>{pid}</span>
              {/* Solved green indicator dot on active problem */}
              {isSolved && isActive && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-400 rounded-full border border-white dark:border-[#090d16]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Right: Items Sequence */}
      <div className="justify-self-end flex items-center gap-3.5 text-[13.5px] shrink-0">
        {/* 1. Participant count */}
        <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-medium cursor-default">
          <Users className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          <span>721</span>
        </div>

        {/* 2, 3, 4. Grouped Offline icon, Timer, and Speaker icon */}
        <div className="bg-[#dcfce7] border border-[#86efac] text-[#15803d] dark:bg-[#0e1422] dark:border-[#1c2536] dark:text-[#4ade80] rounded-lg px-2.5 py-1 flex items-center gap-2.5">
          {/* Offline/proctor icon */}
          <div className="flex items-center text-slate-500 dark:text-slate-500 cursor-default" title="Proctor status: Offline sync">
            <WifiOff className="w-4 h-4" />
          </div>

          {/* Monospace timer */}
          <div className="flex items-center gap-1.5 font-mono font-medium text-[#15803d] dark:text-[#4ade80] cursor-default">
            <Timer className="w-4 h-4 text-[#15803d] dark:text-[#4ade80]" />
            <span className="tracking-wider">{formatTimer(secondsRemaining)}</span>
          </div>

          {/* Speaker icon */}
          <div className="flex items-center text-emerald-600 dark:text-emerald-400/80 cursor-default" title="Audio monitoring active">
            <Volume2 className="w-4 h-4" />
          </div>
        </div>

        {/* 5. History */}
        <button
          onClick={onOpenHistory}
          className="flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-md px-2.5 py-1 dark:bg-transparent dark:border-transparent dark:text-slate-300 dark:hover:text-white dark:hover:bg-transparent transition-colors"
          title="Submission History"
        >
          <History className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          <span>History</span>
        </button>

        {/* 6. Leaderboard Trophy */}
        <button
          onClick={onOpenLeaderboard}
          className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-[#0e1422] dark:border-[#1c2536] dark:hover:border-slate-500 rounded-md p-1.5 dark:text-slate-300 dark:hover:text-white transition-colors"
          title="View Leaderboard"
        >
          <Trophy className="w-4 h-4" />
        </button>

        {/* 7. Finish */}
        <button
          onClick={onOpenFinish}
          className="bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 dark:bg-red-500/10 dark:hover:bg-red-500/20 dark:border-red-500/30 dark:text-red-400 rounded-md px-2.5 py-1 text-[13px] font-medium flex items-center gap-1.5 transition-colors"
          title="Finish assessment"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Finish</span>
        </button>
      </div>
    </header>
  );
};
