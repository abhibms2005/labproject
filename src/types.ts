export type ProblemId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export interface WalkthroughData {
  title: string;
  traceText: string;
  note?: string;
}

export interface ExampleData {
  id: number;
  input: string;
  output: string;
  explanation?: string;
}

export interface TestCase {
  id: number;
  input: string;
  expectedOutput: string;
  label?: string;
  isSample?: boolean;
}

export interface Problem {
  id: ProblemId;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  points: number;
  timeLimit: string;
  memoryLimit: string;
  intro: string;
  walkthrough: WalkthroughData;
  description: string;
  task: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string[];
  examples: ExampleData[];
  explanationCallout: string;
  starterCode: {
    Python: string;
    'C++': string;
    Java: string;
    SQL: string;
  };
  sampleTestCases: TestCase[];
  hiddenTestCases: TestCase[];
}

export type VerdictType = 
  | 'Accepted' 
  | 'Wrong Answer' 
  | 'Runtime Error' 
  | 'Time Limit Exceeded' 
  | 'Compilation Error'
  | 'Pending';

export interface TestResult {
  testCaseId: number;
  testIndex: number; // 1 to 10
  isSample: boolean;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  passed: boolean;
  executionTimeMs: number;
  stderr?: string;
  error?: string;
  errorType?: 'Runtime Error' | 'Wrong Answer';
}

export interface EvaluationResult {
  verdict: VerdictType;
  results: TestResult[];
  totalTimeMs: number;
  passedCount: number;
  totalCount: number; // exactly 10 for submission
  memoryMb: number;
  pointsAwarded: number;
  subtitle: string;
  isCustomInput?: boolean;
}

export interface SampleRunResult {
  results: TestResult[];
  passedCount: number;
  totalCount: number;
  allPassed: boolean;
  totalTimeMs: number;
}

export interface Submission {
  id: string;
  problemId: ProblemId;
  timestamp: string;
  verdict: VerdictType;
  runtimeMs: number;
  memoryMb: number;
  passedCount: number;
  totalCount: number;
  language: string;
  code: string;
}

export interface EditorSettings {
  fontSize: number;
  tabSize: number;
  wordWrap: 'on' | 'off';
  lineNumbers: 'on' | 'off';
  minimap: boolean;
}
