import React, { useState, useRef, useEffect } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import { 
  Play, 
  Send, 
  RotateCcw, 
  Settings, 
  Maximize2, 
  Minimize2, 
  Code2, 
  ChevronDown,
  GripHorizontal
} from 'lucide-react';
import { Problem, EditorSettings, EvaluationResult, SampleRunResult } from '../types';
import { ConsoleOutputPane } from './ConsoleOutputPane';
import { EditorSettingsModal } from './EditorSettingsModal';

interface CodeEditorPaneProps {
  problem: Problem;
  currentCode: string;
  onCodeChange: (code: string) => void;
  onResetCode: () => void;
  onRunSampleTests: () => void;
  onSubmitSolution: () => void;
  onRunCustomInput: (input: string) => void;
  isRunning: boolean;
  evaluation: EvaluationResult | null;
  sampleRunResult: SampleRunResult | null;
  activeConsoleTab: 'sample' | 'custom' | 'output';
  onSelectConsoleTab: (tab: 'sample' | 'custom' | 'output') => void;
  remainingSubmissions: number;
}

export const CodeEditorPane: React.FC<CodeEditorPaneProps> = ({
  problem,
  currentCode,
  onCodeChange,
  onResetCode,
  onRunSampleTests,
  onSubmitSolution,
  onRunCustomInput,
  isRunning,
  evaluation,
  sampleRunResult,
  activeConsoleTab,
  onSelectConsoleTab,
  remainingSubmissions
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState<'Python' | 'C++' | 'Java' | 'SQL'>('Python');
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Console height state (resizable)
  const [consoleHeight, setConsoleHeight] = useState<number>(230);
  const isDraggingRef = useRef(false);
  const startYRef = useRef(0);
  const startHeightRef = useRef(0);

  // Settings
  const [settings, setSettings] = useState<EditorSettings>({
    fontSize: 14,
    tabSize: 4,
    wordWrap: 'on',
    lineNumbers: 'on',
    minimap: false
  });

  const editorRef = useRef<any>(null);

  // Define custom softer slate-navy theme on Monaco Mount
  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;

    monaco.editor.defineTheme('exam-slate-navy', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6272a4', fontStyle: 'italic' },
        { token: 'keyword', foreground: '60a5fa', fontStyle: 'bold' },
        { token: 'identifier', foreground: 'e2e8f0' },
        { token: 'string', foreground: '34d399' },
        { token: 'number', foreground: 'fbbf24' },
        { token: 'delimiter', foreground: '94a3b8' },
        { token: 'type', foreground: '818cf8' }
      ],
      colors: {
        'editor.background': '#121722',
        'editor.foreground': '#e2e8f0',
        'editor.lineHighlightBackground': '#181f2e60',
        'editorLineNumber.foreground': '#64748b',
        'editorLineNumber.activeForeground': '#cbd5e1',
        'editorCursor.foreground': '#3b82f6',
        'editorWhitespace.foreground': '#263044',
        'editorIndentGuide.background': '#263044',
        'editorIndentGuide.activeBackground': '#3b82f6',
        'editor.selectionBackground': '#2563eb35',
        'editor.inactiveSelectionBackground': '#26304450'
      }
    });

    monaco.editor.setTheme('exam-slate-navy');

    // Safe synchronization on initial mount: only set value if not already equal
    if (editor.getValue() !== currentCode) {
      editor.setValue(currentCode);
    }
  };

  // Cursor-safe synchronization: sync editor value on tab switch, reset, or incoming remote live sync
  useEffect(() => {
    if (editorRef.current) {
      const editorVal = editorRef.current.getValue();
      if (editorVal !== currentCode) {
        const position = editorRef.current.getPosition();
        editorRef.current.setValue(currentCode);
        if (position) {
          editorRef.current.setPosition(position);
        }
      }
    }
  }, [problem.id, currentCode]);

  // Fullscreen toggler
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  // Draggable console divider handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    startYRef.current = e.clientY;
    startHeightRef.current = consoleHeight;
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDraggingRef.current) return;
    const deltaY = startYRef.current - e.clientY;
    const newHeight = Math.min(Math.max(startHeightRef.current + deltaY, 120), 550);
    setConsoleHeight(newHeight);
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  };

  useEffect(() => {
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const getMonacoLanguage = (lang: string) => {
    switch (lang) {
      case 'Python':
        return 'python';
      case 'C++':
        return 'cpp';
      case 'Java':
        return 'java';
      case 'SQL':
        return 'sql';
      default:
        return 'python';
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#121722] select-none overflow-hidden">
      {/* Row 1: Top Action Bar (Right-aligned: ▷ Run sample tests & Submit - h-11 flush with left tab bar) */}
      <div className="h-11 bg-[#141a26] border-b border-[#263044] px-4 flex items-center justify-end gap-2.5 shrink-0 z-20">
        {/* Run Sample Tests Button */}
        <button
          onClick={onRunSampleTests}
          disabled={isRunning}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#181f2e] hover:bg-[#1d2536] text-slate-200 border border-[#263044] rounded text-[13px] font-semibold transition-colors disabled:opacity-50"
          title="Run code against sample test cases without submitting"
        >
          <Play className="w-3.5 h-3.5 text-slate-300 stroke-[2] fill-transparent" />
          <span>Run sample tests</span>
        </button>

        {/* Submit Button */}
        <button
          onClick={onSubmitSolution}
          disabled={isRunning || remainingSubmissions <= 0}
          className="flex items-center gap-1.5 px-4 py-1.5 bg-[#3b82f6] hover:bg-[#2563eb] text-white rounded text-[13px] font-semibold shadow-sm transition-colors disabled:opacity-50"
          title="Submit solution for grading (Ctrl+Shift+Enter)"
        >
          <Send className="w-3.5 h-3.5 fill-white" />
          <span>Submit</span>
        </button>
      </div>

      {/* Row 2: Editor Sub-Toolbar (Left-aligned: </> Python v | Right-aligned: 3 utility icons) */}
      <div className="h-10 bg-[#121722] border-b border-[#263044] px-4 flex items-center justify-between shrink-0 z-10 text-slate-400 text-[13px]">
        {/* Left: Language Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
            className="flex items-center gap-1.5 bg-[#1a2233] border border-[#2a364f] rounded px-3 py-1.5 text-slate-200 hover:text-white transition-colors text-[13px] font-medium"
          >
            <Code2 className="w-3.5 h-3.5 text-blue-400" />
            <span>{selectedLanguage}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {isLangDropdownOpen && (
            <div className="absolute left-0 mt-1 w-32 bg-[#181f2e] border border-[#263044] rounded shadow-xl py-1 z-30 font-sans text-xs">
              {(['Python', 'C++', 'Java', 'SQL'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setSelectedLanguage(lang);
                    setIsLangDropdownOpen(false);
                    if (problem.starterCode[lang]) {
                      onCodeChange(problem.starterCode[lang]);
                      if (editorRef.current) {
                        editorRef.current.setValue(problem.starterCode[lang]);
                      }
                    }
                  }}
                  className={`w-full text-left px-3 py-1.5 hover:bg-[#1d2536] transition-colors flex items-center justify-between ${
                    selectedLanguage === lang ? 'text-blue-400 font-semibold' : 'text-slate-300'
                  }`}
                >
                  <span>{lang}</span>
                  {selectedLanguage === lang && <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: 3 Muted Utility Icons (Reset, Settings, Fullscreen) */}
        <div className="flex items-center gap-2">
          <button
            onClick={onResetCode}
            className="p-1.5 hover:text-slate-200 hover:bg-[#181f2e] rounded transition-colors"
            title="Reset to original starter code"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-1.5 hover:text-slate-200 hover:bg-[#181f2e] rounded transition-colors"
            title="Editor Typography & Settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-1.5 hover:text-slate-200 hover:bg-[#181f2e] rounded transition-colors"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className="flex-1 w-full min-h-0 bg-[#121722] relative">
        <Editor
          height="100%"
          language={getMonacoLanguage(selectedLanguage)}
          value={currentCode}
          onChange={(val) => onCodeChange(val || '')}
          onMount={handleEditorDidMount}
          theme="exam-slate-navy"
          options={{
            fontSize: settings.fontSize,
            lineHeight: 22,
            tabSize: settings.tabSize,
            wordWrap: settings.wordWrap,
            lineNumbers: settings.lineNumbers,
            minimap: { enabled: settings.minimap },
            scrollBeyondLastLine: false,
            fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
            fontLigatures: true,
            cursorBlinking: 'smooth',
            automaticLayout: true,
            bracketPairColorization: { enabled: true },
            renderLineHighlight: 'all',
            padding: { top: 8, bottom: 8 }
          }}
        />
      </div>

      {/* Draggable Divider Handle between Editor and Console */}
      <div
        onMouseDown={handleMouseDown}
        className="h-1.5 bg-[#141a26] hover:bg-blue-600/40 border-y border-[#263044] cursor-row-resize flex items-center justify-center transition-colors group shrink-0 select-none"
        title="Drag up or down to resize console"
      >
        <GripHorizontal className="w-4 h-2.5 text-slate-500 group-hover:text-blue-400 transition-colors" />
      </div>

      {/* Resizable Bottom Console */}
      <ConsoleOutputPane
        sampleTestCases={problem.sampleTestCases}
        sampleRunResult={sampleRunResult}
        evaluation={evaluation}
        isRunning={isRunning}
        onRunCustomInput={onRunCustomInput}
        height={consoleHeight}
        activeConsoleTab={activeConsoleTab}
        onSelectConsoleTab={onSelectConsoleTab}
      />

      {/* Settings Modal */}
      <EditorSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={(newSettings) => setSettings((prev) => ({ ...prev, ...newSettings }))}
      />
    </div>
  );
};
