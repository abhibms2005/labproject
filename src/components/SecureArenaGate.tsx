import React from 'react';
import { Lock, Maximize } from 'lucide-react';

interface SecureArenaGateProps {
  onEnter: () => void;
  onBack?: () => void;
}

export const SecureArenaGate: React.FC<SecureArenaGateProps> = ({ onEnter, onBack }) => {
  return (
    <div className="h-screen w-screen min-h-screen flex items-center justify-center bg-[#f8fafc] dark:bg-[#080d17] select-none p-4">
      <div className="max-w-[480px] w-full mx-4 bg-white dark:bg-[#0d1421] border border-[#e2e8f0] dark:border-[#1e293b] rounded-xl p-7 shadow-2xl">
        {/* Header Row: Padlock Icon + Title */}
        <div className="flex items-center gap-3">
          <Lock className="w-5 h-5 text-[#1e3a5f] dark:text-[#38bdf8] shrink-0" />
          <h1 className="text-[21px] font-bold text-slate-900 dark:text-white leading-snug tracking-tight">
            Secure arena — CCO CIE-3 L to V Section DEC 2026
          </h1>
        </div>

        {/* Subtitle: Flush left directly underneath padlock icon */}
        <p className="text-[13.5px] text-slate-600 dark:text-slate-400 mt-2.5 font-sans">
          This is a proctored, full-screen coding exam round.
        </p>

        {/* Bullet Points: Inline bullet character so wrapped lines flow naturally */}
        <ul className="mt-5 space-y-2.5 text-[13.5px] text-slate-700 dark:text-slate-300/90 leading-relaxed font-sans">
          <li>
            • You have <strong className="font-semibold text-slate-900 dark:text-white">90 minutes</strong> &mdash; a countdown runs and auto-submits at zero.
          </li>
          <li>
            • Leaving full-screen, switching tabs, copy/paste, and navigation are monitored.
          </li>
          <li>
            • Write clean solutions, run the sample tests, and submit before time expires.
          </li>
        </ul>

        {/* Bottom Actions Row */}
        <div className="flex items-center justify-end gap-5 mt-7">
          <button
            type="button"
            onClick={onBack}
            className="text-[13.5px] font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer"
          >
            Back
          </button>
          <button
            type="button"
            onClick={onEnter}
            className="bg-[#1e3a5f] hover:bg-[#172e4c] text-white dark:bg-[#38bdf8] dark:hover:bg-[#52c7fa] dark:text-[#08111e] font-semibold text-[13.5px] px-4 py-2.5 rounded-lg flex items-center gap-2 transition-colors cursor-pointer shadow-md"
          >
            <Maximize className="w-4 h-4 stroke-[2.2]" />
            <span>Enter secure arena</span>
          </button>
        </div>
      </div>
    </div>
  );
};
