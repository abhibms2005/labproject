import React from 'react';
import { X, Sliders, Type, Columns, Eye } from 'lucide-react';
import { EditorSettings } from '../types';

interface EditorSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: EditorSettings;
  onUpdateSettings: (newSettings: Partial<EditorSettings>) => void;
}

export const EditorSettingsModal: React.FC<EditorSettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-[#181f2e] border border-[#263044] rounded-lg shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#263044] bg-[#1d2536]">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-blue-400" />
            <h3 className="text-sm font-semibold text-slate-100">Editor Settings</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-[#263044] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 text-xs text-slate-200">
          {/* Font Size */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Type className="w-4 h-4 text-slate-400" />
              <div>
                <span className="font-medium text-slate-200 block">Font Size</span>
                <span className="text-[11px] text-slate-400">Editor typography scale</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {[12, 13, 14, 16].map((sz) => (
                <button
                  key={sz}
                  onClick={() => onUpdateSettings({ fontSize: sz })}
                  className={`px-2.5 py-1 rounded font-mono text-xs transition-colors ${
                    settings.fontSize === sz
                      ? 'bg-blue-600 text-white font-bold'
                      : 'bg-[#141a26] text-slate-400 hover:text-white border border-[#263044]'
                  }`}
                >
                  {sz}px
                </button>
              ))}
            </div>
          </div>

          {/* Tab Size */}
          <div className="flex items-center justify-between border-t border-[#263044] pt-3">
            <div className="flex items-center gap-2">
              <Columns className="w-4 h-4 text-slate-400" />
              <div>
                <span className="font-medium text-slate-200 block">Tab Indentation</span>
                <span className="text-[11px] text-slate-400">Spaces per indentation level</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {[2, 4].map((tab) => (
                <button
                  key={tab}
                  onClick={() => onUpdateSettings({ tabSize: tab })}
                  className={`px-3 py-1 rounded font-mono text-xs transition-colors ${
                    settings.tabSize === tab
                      ? 'bg-blue-600 text-white font-bold'
                      : 'bg-[#141a26] text-slate-400 hover:text-white border border-[#263044]'
                  }`}
                >
                  {tab} spaces
                </button>
              ))}
            </div>
          </div>

          {/* Word Wrap */}
          <div className="flex items-center justify-between border-t border-[#263044] pt-3">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-slate-400" />
              <div>
                <span className="font-medium text-slate-200 block">Word Wrap</span>
                <span className="text-[11px] text-slate-400">Wrap long lines within editor view</span>
              </div>
            </div>
            <button
              onClick={() => onUpdateSettings({ wordWrap: settings.wordWrap === 'on' ? 'off' : 'on' })}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                settings.wordWrap === 'on'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#141a26] text-slate-400 border border-[#263044]'
              }`}
            >
              {settings.wordWrap === 'on' ? 'Enabled' : 'Disabled'}
            </button>
          </div>

          {/* Line Numbers */}
          <div className="flex items-center justify-between border-t border-[#263044] pt-3">
            <div>
              <span className="font-medium text-slate-200 block">Line Numbers</span>
              <span className="text-[11px] text-slate-400">Show line gutter on the left</span>
            </div>
            <button
              onClick={() => onUpdateSettings({ lineNumbers: settings.lineNumbers === 'on' ? 'off' : 'on' })}
              className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                settings.lineNumbers === 'on'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#141a26] text-slate-400 border border-[#263044]'
              }`}
            >
              {settings.lineNumbers === 'on' ? 'Visible' : 'Hidden'}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-[#263044] bg-[#1d2536] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-medium transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
