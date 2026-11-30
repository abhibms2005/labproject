import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Users, 
  WifiOff, 
  Clock, 
  Volume2, 
  RotateCcw, 
  Trophy, 
  LogOut 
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
  // Timer starting at 01:30:41 (5441 seconds)
  const [secondsRemaining, setSecondsRemaining] = useState<number>(5441);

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
    <header className="h-12 bg-[#121722] border-b border-[#263044] px-4 grid grid-cols-[1fr_auto_1fr] items-center select-none shrink-0 z-20">
      {/* Left: Back & Exam Title */}
      <div className="justify-self-start flex items-center gap-3 min-w-0">
        <button
          type="button"
          aria-label="Back"
          className="p-1 text-slate-400 hover:text-slate-100 rounded transition-colors shrink-0"
          title="Back"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span 
          className="font-semibold text-[14px] tracking-wide text-slate-100 font-sans truncate max-w-[240px]" 
          title="CIE 1 5N 3rd NOV 2026"
        >
          CIE 1 5N 3rd NOV 2026
        </span>
      </div>

      {/* Center: Problem Switcher Tabs (A, B, C, D, E, F) - Strictly Dead-Center */}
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
                  ? 'bg-[#3b82f6] text-white shadow-sm ring-1 ring-blue-400'
                  : isSolved
                  ? 'border border-emerald-500/70 bg-emerald-950/30 text-emerald-300 hover:bg-emerald-900/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#181f2e]'
              }`}
              title={`Switch to Problem ${pid}${isSolved ? ' (Solved)' : ''}`}
            >
              <span>{pid}</span>
              {/* Solved green indicator dot on active problem */}
              {isSolved && isActive && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-400 rounded-full border border-[#121722]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Right: Flat Items Sequence (👥 64, offline icon, timer, speaker, History, Trophy, Finish) */}
      <div className="justify-self-end flex items-center gap-4 text-[13.5px] shrink-0">
        {/* 1. 👥 64 (Flat text/icon) */}
        <div className="flex items-center gap-1.5 text-slate-300 font-medium cursor-default">
          <Users className="w-4 h-4 text-slate-400" />
          <span>64</span>
        </div>

        {/* 2. Subtle grey offline/proctor icon */}
        <div className="flex items-center text-slate-500 cursor-default" title="Proctor status: Offline sync">
          <WifiOff className="w-4 h-4" />
        </div>

        {/* 3. Green monospace timer: ⏱ 01:30:41 (Flat, crisp #4ade80) */}
        <div className="flex items-center gap-1.5 font-mono font-medium text-[#4ade80] cursor-default">
          <Clock className="w-4 h-4 text-[#4ade80]" />
          <span className="tracking-wider">{formatTimer(secondsRemaining)}</span>
        </div>

        {/* 4. Muted green speaker icon */}
        <div className="flex items-center text-emerald-400/80 cursor-default" title="Audio monitoring active">
          <Volume2 className="w-4 h-4" />
        </div>

        {/* 5. ↻ History (Flat icon + text, no count badge) */}
        <button
          onClick={onOpenHistory}
          className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          title="Submission History"
        >
          <RotateCcw className="w-4 h-4 text-slate-400" />
          <span>History</span>
        </button>

        {/* 6. 🏆 (Flat trophy icon - muted slate to match History) */}
        <button
          onClick={onOpenLeaderboard}
          className="text-slate-400 hover:text-slate-200 transition-colors p-0.5"
          title="View Leaderboard"
        >
          <Trophy className="w-4 h-4" />
        </button>

        {/* 7. Finish (Flat subtle red text + small exit icon) */}
        <button
          onClick={onOpenFinish}
          className="flex items-center gap-1 text-red-400 hover:text-red-300 hover:bg-red-500/10 px-2.5 py-1 rounded transition-colors font-medium ml-1"
          title="Finish assessment"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Finish</span>
        </button>
      </div>
    </header>
  );
};
