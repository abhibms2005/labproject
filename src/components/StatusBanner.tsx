import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const StatusBanner: React.FC = () => {
  return (
    <div className="bg-[#1f1707] text-[#fbbf24] border-b border-[#78350f]/50 px-4 py-2 text-[13px] flex items-center justify-start gap-2.5 select-none z-10 shrink-0 font-sans tracking-wide">
      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
      <span className="font-normal text-amber-200/90">
        Live updates are paused (reconnecting) &mdash; but your timer and submissions keep working normally. Verdicts appear automatically.
      </span>
    </div>
  );
};
