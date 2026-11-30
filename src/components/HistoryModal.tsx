import React, { useState } from 'react';
import { X, History, CheckCircle2, XCircle, AlertCircle, Clock, Code2, Eye } from 'lucide-react';
import { Submission } from '../types';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  submissions: Submission[];
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  isOpen,
  onClose,
  submissions
}) => {
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4">
      <div className="bg-[#181f2e] border border-[#263044] rounded-lg shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#263044] bg-[#1d2536] shrink-0">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-blue-400" />
            <h3 className="text-sm font-semibold text-slate-100">
              Session Submission History ({submissions.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-[#263044] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 text-xs text-slate-200">
          {submissions.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-2">
              <History className="w-8 h-8 text-slate-500 mx-auto opacity-50" />
              <p className="font-medium text-slate-300">No submissions recorded yet.</p>
              <p className="text-slate-400 text-[11px]">
                Click "Submit" on any problem to run your solution against hidden test cases.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="border border-[#263044] rounded-md overflow-hidden bg-[#121722]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#1d2536] border-b border-[#263044] text-slate-300 font-semibold">
                      <th className="py-2.5 px-3">#</th>
                      <th className="py-2.5 px-3">Problem</th>
                      <th className="py-2.5 px-3">Verdict</th>
                      <th className="py-2.5 px-3">Score</th>
                      <th className="py-2.5 px-3">Time</th>
                      <th className="py-2.5 px-3">Language</th>
                      <th className="py-2.5 px-3">Timestamp</th>
                      <th className="py-2.5 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#263044] text-slate-300">
                    {submissions.map((sub, idx) => (
                      <tr key={sub.id} className="hover:bg-[#181f2e] transition-colors">
                        <td className="py-2 px-3 font-mono text-slate-400">
                          {submissions.length - idx}
                        </td>
                        <td className="py-2 px-3 font-semibold text-slate-100">
                          Problem {sub.problemId}
                        </td>
                        <td className="py-2 px-3">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-bold ${
                              sub.verdict === 'Accepted'
                                ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/60'
                                : 'bg-red-950/80 text-red-400 border border-red-800/60'
                            }`}
                          >
                            {sub.verdict === 'Accepted' ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5" />
                            )}
                            <span>{sub.verdict}</span>
                          </span>
                        </td>
                        <td className="py-2 px-3 font-mono">
                          {sub.passedCount}/{sub.totalCount}
                        </td>
                        <td className="py-2 px-3 font-mono text-slate-400">
                          {sub.runtimeMs} ms
                        </td>
                        <td className="py-2 px-3 text-slate-300 font-mono">
                          {sub.language}
                        </td>
                        <td className="py-2 px-3 font-mono text-slate-400 text-[11px]">
                          {sub.timestamp}
                        </td>
                        <td className="py-2 px-3 text-right">
                          <button
                            onClick={() => setSelectedSubmission(sub)}
                            className="p-1 text-blue-400 hover:text-blue-300 hover:bg-[#1d2536] rounded transition-colors"
                            title="View submitted code snapshot"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Code Viewer Drawer if selected */}
              {selectedSubmission && (
                <div className="mt-4 p-4 bg-[#121722] border border-[#263044] rounded-md space-y-2 animate-in fade-in">
                  <div className="flex items-center justify-between border-b border-[#263044] pb-2">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-blue-400" />
                      <span className="font-semibold text-slate-200">
                        Code Snapshot &mdash; Problem {selectedSubmission.problemId} ({selectedSubmission.verdict})
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedSubmission(null)}
                      className="text-slate-400 hover:text-white text-xs"
                    >
                      Close Snapshot
                    </button>
                  </div>
                  <pre className="p-3 bg-[#181f2e] border border-[#263044] rounded font-mono text-xs text-slate-200 overflow-x-auto max-h-60 whitespace-pre">
                    {selectedSubmission.code}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-[#263044] bg-[#1d2536] flex items-center justify-between text-[11px] text-slate-400">
          <span>ICPC Penalty Scoring applies to multiple incorrect submissions.</span>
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
