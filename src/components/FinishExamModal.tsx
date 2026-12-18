import React from 'react';
import { AlertOctagon, CheckCircle2, Clock, X } from 'lucide-react';

interface FinishExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmFinish: () => void;
  solvedCount: number;
  totalProblems: number;
  totalSubmissions: number;
}

export const FinishExamModal: React.FC<FinishExamModalProps> = ({
  isOpen,
  onClose,
  onConfirmFinish,
  solvedCount,
  totalProblems,
  totalSubmissions
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/75 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#181f2e] border border-[#e2e8f0] dark:border-[#263044] rounded-lg shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e2e8f0] dark:border-[#263044] bg-[#f8fafc] dark:bg-[#1d2536]">
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
            <AlertOctagon className="w-5 h-5" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">End Assessment Session</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-200 dark:text-slate-400 dark:hover:text-white dark:hover:bg-[#263044] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-xs text-slate-700 dark:text-slate-200">
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
            Are you sure you want to finish and submit the exam? Once submitted, your assessment session is locked permanently and no further code modifications can be made.
          </p>

          {/* Exam Summary Cards */}
          <div className="grid grid-cols-2 gap-2.5 bg-[#f8fafc] dark:bg-[#121722] p-3 rounded-md border border-[#e2e8f0] dark:border-[#263044]">
            <div className="p-2 bg-white dark:bg-[#1d2536] rounded border border-[#e2e8f0] dark:border-[#263044]">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block mb-0.5">
                Problems Solved
              </span>
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100 font-mono">
                {solvedCount} / {totalProblems}
              </div>
            </div>

            <div className="p-2 bg-white dark:bg-[#1d2536] rounded border border-[#e2e8f0] dark:border-[#263044]">
              <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block mb-0.5">
                Total Submissions
              </span>
              <div className="text-sm font-bold text-blue-600 dark:text-blue-400 font-mono">
                {totalSubmissions} attempts
              </div>
            </div>
          </div>

          <div className="p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 rounded text-[11px] text-red-700 dark:text-red-300 leading-relaxed">
            <strong>Notice:</strong> Your audio/video monitoring logs, final code snapshots, and test verdicts will be packaged and transmitted to the examination evaluation server.
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-5 py-3.5 border-t border-[#e2e8f0] dark:border-[#263044] bg-[#f8fafc] dark:bg-[#1d2536] flex items-center justify-end gap-2.5">
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 rounded text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-200 dark:text-slate-300 dark:hover:text-white dark:hover:bg-[#263044] transition-colors"
          >
            Return to Exam
          </button>
          <button
            onClick={onConfirmFinish}
            className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-bold transition-colors shadow-sm"
          >
            Submit and Finish Exam
          </button>
        </div>
      </div>
    </div>
  );
};
