import React from 'react';
import { X, Trophy, Medal, Award, Check, Minus } from 'lucide-react';
import { ProblemId } from '../types';

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  userSolvedCount: number;
}

interface Competitor {
  rank: number;
  handle: string;
  name: string;
  solved: number;
  penalty: number;
  isUser?: boolean;
  scores: Record<ProblemId, { solved: boolean; attempts: number; time?: number }>;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  isOpen,
  onClose,
  userSolvedCount
}) => {
  if (!isOpen) return null;

  // Realistic mock roster of participants for 64 contenders
  const mockCompetitors: Competitor[] = [
    {
      rank: 1,
      handle: 'cipher_monk',
      name: 'Aditya Verma',
      solved: 4,
      penalty: 142,
      scores: {
        A: { solved: true, attempts: 1, time: 8 },
        B: { solved: true, attempts: 1, time: 19 },
        C: { solved: true, attempts: 2, time: 38 },
        D: { solved: true, attempts: 1, time: 42 }
      }
    },
    {
      rank: 2,
      handle: 'binary_sage',
      name: 'Priyanka Iyer',
      solved: 4,
      penalty: 110,
      scores: {
        A: { solved: true, attempts: 1, time: 11 },
        B: { solved: true, attempts: 1, time: 24 },
        C: { solved: true, attempts: 1, time: 35 },
        D: { solved: true, attempts: 2, time: 50 }
      }
    },
    {
      rank: 3,
      handle: 'kernel_panic',
      name: 'Rohan Sharma',
      solved: 3,
      penalty: 138,
      scores: {
        A: { solved: true, attempts: 1, time: 14 },
        B: { solved: true, attempts: 2, time: 28 },
        C: { solved: false, attempts: 3 },
        D: { solved: true, attempts: 1, time: 45 }
      }
    },
    {
      rank: 4,
      handle: 'you (21BCE1042)',
      name: 'Candidate (You)',
      solved: userSolvedCount,
      penalty: userSolvedCount * 32,
      isUser: true,
      scores: {
        A: { solved: userSolvedCount >= 1, attempts: 1, time: 12 },
        B: { solved: userSolvedCount >= 3, attempts: 1, time: 40 },
        C: { solved: userSolvedCount >= 4, attempts: 1, time: 55 },
        D: { solved: userSolvedCount >= 2, attempts: 1, time: 25 }
      }
    },
    {
      rank: 5,
      handle: 'byte_strider',
      name: 'Ananya Gupta',
      solved: 3,
      penalty: 82,
      scores: {
        A: { solved: true, attempts: 1, time: 15 },
        B: { solved: false, attempts: 2 },
        C: { solved: true, attempts: 1, time: 32 },
        D: { solved: true, attempts: 1, time: 45 }
      }
    },
    {
      rank: 6,
      handle: 'vector_dev',
      name: 'Siddharth Rao',
      solved: 3,
      penalty: 98,
      scores: {
        A: { solved: true, attempts: 1, time: 18 },
        B: { solved: true, attempts: 1, time: 35 },
        C: { solved: false, attempts: 1 },
        D: { solved: true, attempts: 2, time: 55 }
      }
    },
    {
      rank: 7,
      handle: 'quantum_coder',
      name: 'Meera Nair',
      solved: 2,
      penalty: 45,
      scores: {
        A: { solved: true, attempts: 1, time: 20 },
        B: { solved: false, attempts: 1 },
        C: { solved: false, attempts: 0 },
        D: { solved: true, attempts: 1, time: 35 }
      }
    },
    {
      rank: 8,
      handle: 'dev_alchemist',
      name: 'Vikram Joshi',
      solved: 2,
      penalty: 62,
      scores: {
        A: { solved: true, attempts: 2, time: 22 },
        B: { solved: false, attempts: 1 },
        C: { solved: false, attempts: 2 },
        D: { solved: true, attempts: 1, time: 40 }
      }
    },
    {
      rank: 9,
      handle: 'algo_knight',
      name: 'Divya Sen',
      solved: 2,
      penalty: 74,
      scores: {
        A: { solved: true, attempts: 1, time: 30 },
        B: { solved: true, attempts: 2, time: 54 },
        C: { solved: false, attempts: 1 },
        D: { solved: false, attempts: 2 }
      }
    },
    {
      rank: 10,
      handle: 'syntax_smith',
      name: 'Karthik Pillai',
      solved: 1,
      penalty: 18,
      scores: {
        A: { solved: true, attempts: 1, time: 18 },
        B: { solved: false, attempts: 1 },
        C: { solved: false, attempts: 0 },
        D: { solved: false, attempts: 1 }
      }
    }
  ];

  // Re-sort competitors dynamically based on user solved count
  const sortedCompetitors = [...mockCompetitors].sort((a, b) => {
    if (b.solved !== a.solved) return b.solved - a.solved;
    return a.penalty - b.penalty;
  });

  // Assign clean rank numbers
  sortedCompetitors.forEach((c, i) => {
    c.rank = i + 1;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/65 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#181f2e] border border-[#e2e8f0] dark:border-[#263044] rounded-lg shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e2e8f0] dark:border-[#263044] bg-[#f8fafc] dark:bg-[#1d2536] shrink-0">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-500 dark:text-amber-400" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Exam Live Standings &mdash; 721 Active Participants
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-200 dark:text-slate-400 dark:hover:text-white dark:hover:bg-[#263044] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 text-xs text-slate-700 dark:text-slate-200">
          <div className="border border-[#e2e8f0] dark:border-[#263044] rounded-md overflow-hidden bg-white dark:bg-[#121722]">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#f1f5f9] dark:bg-[#1d2536] border-b border-[#e2e8f0] dark:border-[#263044] text-slate-700 dark:text-slate-300 font-semibold text-[11px]">
                  <th className="py-2.5 px-3 w-12 text-center">Rank</th>
                  <th className="py-2.5 px-3">Participant</th>
                  <th className="py-2.5 px-2 text-center">Solved</th>
                  <th className="py-2.5 px-2 text-center">Penalty</th>
                  {(['A', 'B', 'C', 'D'] as ProblemId[]).map((pid) => (
                    <th key={pid} className="py-2.5 px-2 text-center w-12">
                      {pid}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2e8f0] dark:divide-[#263044] text-slate-700 dark:text-slate-300">
                {sortedCompetitors.map((comp) => (
                  <tr
                    key={comp.handle}
                    className={`transition-colors ${
                      comp.isUser
                        ? 'bg-blue-50 dark:bg-blue-950/40 border-l-2 border-l-blue-500 font-medium'
                        : 'hover:bg-slate-50 dark:hover:bg-[#181f2e]'
                    }`}
                  >
                    <td className="py-2 px-3 text-center font-mono">
                      {comp.rank === 1 ? (
                        <Medal className="w-4 h-4 text-amber-500 dark:text-amber-400 mx-auto" />
                      ) : comp.rank === 2 ? (
                        <Medal className="w-4 h-4 text-slate-400 dark:text-slate-300 mx-auto" />
                      ) : comp.rank === 3 ? (
                        <Medal className="w-4 h-4 text-amber-700 dark:text-amber-600 mx-auto" />
                      ) : (
                        <span className="text-slate-500 dark:text-slate-400">{comp.rank}</span>
                      )}
                    </td>

                    <td className="py-2 px-3">
                      <div className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                        <span>{comp.name}</span>
                        {comp.isUser && (
                          <span className="bg-blue-600 text-white text-[9px] px-1.5 py-0.2 rounded font-bold uppercase">
                            You
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                        @{comp.handle}
                      </span>
                    </td>

                    <td className="py-2 px-2 text-center font-bold text-slate-900 dark:text-slate-100 font-mono">
                      {comp.solved}
                    </td>

                    <td className="py-2 px-2 text-center font-mono text-slate-500 dark:text-slate-400">
                      {comp.penalty}
                    </td>

                    {(['A', 'B', 'C', 'D'] as ProblemId[]).map((pid) => {
                      const score = comp.scores[pid];
                      return (
                        <td key={pid} className="py-1 px-1 text-center font-mono text-[11px]">
                          {score?.solved ? (
                            <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 dark:bg-emerald-950/70 dark:border-emerald-800/80 dark:text-emerald-400 rounded py-0.5 px-1 font-bold">
                              +{score.attempts}
                            </div>
                          ) : score?.attempts && score.attempts > 0 ? (
                            <div className="bg-red-50 border border-red-200 text-red-700 dark:bg-red-950/70 dark:border-red-800/80 dark:text-red-400 rounded py-0.5 px-1 font-bold">
                              -{score.attempts}
                            </div>
                          ) : (
                            <div className="text-slate-400 dark:text-slate-600">
                              <Minus className="w-3 h-3 mx-auto" />
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-[#263044] bg-[#1d2536] flex items-center justify-between text-[11px] text-slate-400">
          <span>
            Rankings update automatically upon accepted submissions. Penalty = submission time + 20 min per WA.
          </span>
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 bg-[#181f2e] hover:bg-[#263044] text-slate-200 border border-[#263044] rounded text-xs font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
