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
        { token: 'comment', foreground: '6a9955', fontStyle: '' },
        { token: 'keyword', foreground: '569cd6' },
        { token: 'string', foreground: 'ce9178' },
        { token: 'number', foreground: 'b5cea8' },
        { token: 'identifier', foreground: 'd4d4d4' },
        { token: 'variable', foreground: 'd4d4d4' },
        { token: 'delimiter', foreground: 'd4d4d4' },
        { token: 'type', foreground: '4ec9b0' }
      ],
      colors: {
        'editor.background': '#1e1e1e',
        'editorGutter.background': '#1e1e1e',
        'editor.foreground': '#d4d4d4',
        'editor.lineHighlightBackground': '#1e1e1e',
        'editor.lineHighlightBorder': '#282828',
        'editorLineNumber.foreground': '#858585',
        'editorLineNumber.activeForeground': '#c6c6c6',
        'editorCursor.foreground': '#aeafad',
        'editorWhitespace.foreground': '#383838',
        'editorIndentGuide.background1': '#383838',
        'editorIndentGuide.activeBackground1': '#585858',
        'editor.selectionBackground': '#264f78',
        'editor.inactiveSelectionBackground': '#3a3d41'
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
    <div className="flex flex-col h-full bg-white dark:bg-[#090d16] select-none overflow-hidden">
      {/* Row 1: Top Action Bar (Right-aligned: ▷ Run sample tests & Submit - h-11 flush with left tab bar) */}
      <div className="h-11 bg-white dark:bg-[#090d16] border-b border-[#e2e8f0] dark:border-[#1c2536] px-4 flex items-center justify-end gap-2.5 shrink-0 z-20">
        {/* Run Sample Tests Button */}
        <button
          onClick={onRunSampleTests}
          disabled={isRunning}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 dark:bg-[#0e1422] dark:hover:bg-[#111827] dark:text-slate-200 dark:border-[#1c2536] rounded text-[13px] font-semibold transition-colors disabled:opacity-50"
          title="Run code against sample test cases without submitting"
        >
          <Play className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300 stroke-[2] fill-transparent" />
          <span>Run sample tests</span>
        </button>

        {/* Submit Button */}
        <button
          onClick={onSubmitSolution}
          disabled={isRunning || remainingSubmissions <= 0}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1e3a5f] hover:bg-[#172e4c] text-white dark:bg-[#38bdf8] dark:hover:bg-[#52c7fa] dark:text-[#08111e] rounded-md text-[13px] font-semibold shadow-sm transition-colors disabled:opacity-50"
          title="Submit solution for grading (Ctrl+Shift+Enter)"
        >
          <Send className="w-3.5 h-3.5 stroke-[2]" />
          <span>Submit</span>
        </button>
      </div>

      {/* Row 2: Editor Sub-Toolbar (Left-aligned: </> Python v | Right-aligned: 3 utility icons) */}
      <div className="h-10 bg-[#f8fafc] dark:bg-[#090d16] border-b border-[#e2e8f0] dark:border-[#1c2536] px-4 flex items-center justify-between shrink-0 z-10 text-slate-600 dark:text-slate-400 text-[13px]">
        {/* Left: Language Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
            className="w-[155px] flex items-center justify-between px-3 py-1.5 text-[13.5px] font-medium text-slate-800 bg-white border border-[#cbd5e1] hover:text-slate-950 dark:text-slate-100 dark:bg-[#0e1422] dark:border-[#1c2536] dark:hover:text-white rounded-md transition-colors"
          >
            <span className="flex items-center gap-2">
              <Code2 className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
              <span>{selectedLanguage}</span>
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
          </button>

          {isLangDropdownOpen && (
            <div className="absolute left-0 mt-1 w-32 bg-white dark:bg-[#0e1422] border border-[#e2e8f0] dark:border-[#1c2536] rounded shadow-xl py-1 z-30 font-sans text-xs">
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
                  className={`w-full text-left px-3 py-1.5 hover:bg-slate-100 dark:hover:bg-[#111827] transition-colors flex items-center justify-between ${
                    selectedLanguage === lang ? 'text-blue-600 dark:text-blue-400 font-semibold' : 'text-slate-700 dark:text-slate-300'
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
            className="p-1.5 hover:text-slate-900 hover:bg-slate-200/70 dark:hover:text-slate-200 dark:hover:bg-[#111827] rounded transition-colors"
            title="Reset to original starter code"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-1.5 hover:text-slate-900 hover:bg-slate-200/70 dark:hover:text-slate-200 dark:hover:bg-[#111827] rounded transition-colors"
            title="Editor Typography & Settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-1.5 hover:text-slate-900 hover:bg-slate-200/70 dark:hover:text-slate-200 dark:hover:bg-[#111827] rounded transition-colors"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className="flex-1 w-full min-h-0 bg-[#1e1e1e] relative">
        <Editor
          height="100%"
          language={getMonacoLanguage(selectedLanguage)}
          value={currentCode}
          onChange={(val) => onCodeChange(val || '')}
          onMount={handleEditorDidMount}
          theme="exam-slate-navy"
          options={{
            fontSize: settings.fontSize,
            fontWeight: '500',
            lineHeight: 22,
            tabSize: settings.tabSize,
            wordWrap: settings.wordWrap,
            lineNumbers: settings.lineNumbers,
            minimap: { enabled: settings.minimap },
            scrollBeyondLastLine: false,
            fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
            fontLigatures: false,
            folding: false,
            glyphMargin: false,
            lineNumbersMinChars: 3,
            lineDecorationsWidth: 8,
            guides: { indentation: true, highlightActiveIndentation: true },
            cursorBlinking: 'smooth',
            automaticLayout: true,
            bracketPairColorization: { enabled: true },
            renderLineHighlight: 'all',
            padding: { top: 12, bottom: 12 }
          }}
        />
      </div>

      {/* Draggable Divider Handle between Editor and Console */}
      <div
        onMouseDown={handleMouseDown}
        className="h-1.5 bg-[#f1f5f9] dark:bg-[#090d16] hover:bg-blue-500/30 dark:hover:bg-blue-600/40 border-y border-[#e2e8f0] dark:border-[#1c2536] cursor-row-resize flex items-center justify-center transition-colors group shrink-0 select-none"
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
