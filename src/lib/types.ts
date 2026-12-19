export const SCENARIO_TYPES = ['react', 'react-ts', 'static', 'node', 'node-ts', 'api', 'test', 'project', 'readonly'] as const;
export type ScenarioType = (typeof SCENARIO_TYPES)[number];
export type Difficulty = 'easy' | 'medium' | 'hard';

/** One HTTP request fired at an `api` scenario's route handlers. */
export interface ApiRequestSpec {
  method: string;
  path: string;
  body?: unknown;
  headers?: Record<string, string>;
  /** Dynamic route params, e.g. { "id": "2" } for /api/todos/[id]. */
  params?: Record<string, string>;
  /** Handler file to call (defaults to meta.entry). */
  file?: string;
  label?: string;
}

/** Shape of meta.json (hints / star / projectDir are small additions, see DECISIONS.md). */
export interface ScenarioMeta {
  id: string;
  category: string;
  title: string;
  difficulty: Difficulty;
  timeMinutes: number;
  tags: string[];
  type: ScenarioType;
  entry?: string;
  expectedOutput?: string;
  requests?: ApiRequestSpec[];
  dependencies?: Record<string, string>;
  followUps?: string[];
  hints?: string[];
  /** Show the STAR notepad (default true for the behavioural category). */
  star?: boolean;
  /** Folder under projects/ for `project` scenarios. */
  projectDir?: string;
}

/** Light-weight record used by the sidebar, search and mock interview picker. */
export interface ScenarioSummary {
  id: string;
  category: string;
  title: string;
  difficulty: Difficulty;
  timeMinutes: number;
  tags: string[];
  type: ScenarioType;
}

export interface CategoryInfo {
  slug: string;
  title: string;
  description?: string;
  order: number;
}

export interface ScenarioIndex {
  categories: CategoryInfo[];
  scenarios: ScenarioSummary[];
}

export type FileMap = Record<string, string>;

/** Everything needed to display a scenario before any answer is revealed. */
export interface ScenarioPayload {
  meta: ScenarioMeta;
  question: string;
  starter: FileMap;
  hasAnswer: boolean;
  hasSolution: boolean;
}

export interface TestCaseResult {
  name: string;
  status: 'passed' | 'failed' | 'skipped';
  message?: string;
}

export interface RunResult {
  ok: boolean;
  stdout: string;
  stderr: string;
  exitCode: number | null;
  timedOut: boolean;
  truncated: boolean;
  durationMs: number;
  tests?: TestCaseResult[];
  /** Set for problems before the code even started (bad input, runner failure). */
  error?: string;
}

export interface ProjectStatus {
  status: 'idle' | 'installing' | 'starting' | 'running' | 'stopped' | 'error';
  port?: number;
  logs: string;
  nextOffset: number;
  message?: string;
}
