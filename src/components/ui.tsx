import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { Difficulty } from '@/lib/types';

export const DIFF_STYLE: Record<Difficulty, string> = {
  easy: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  medium: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
  hard: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
};

export function Badge({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${className}`}>{children}</span>;
}

export function DifficultyBadge({ value }: { value: Difficulty }) {
  return <Badge className={DIFF_STYLE[value]}>{value}</Badge>;
}

type Variant = 'primary' | 'ghost' | 'danger' | 'success';
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-[var(--accent)] text-[var(--accent-fg)] hover:opacity-90',
  ghost: 'border border-[var(--border)] bg-[var(--panel)] hover:bg-[var(--panel-2)]',
  danger: 'bg-rose-600 text-white hover:bg-rose-500',
  success: 'bg-emerald-600 text-white hover:bg-emerald-500',
};

export function Button({ variant = 'ghost', className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      {...rest}
      className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
    />
  );
}

export function ProgressBar({ value, total, className = '' }: { value: number; total: number; className?: string }) {
  const pct = total ? Math.round((value / total) * 100) : 0;
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-[var(--panel-2)] ${className}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-[var(--border)] bg-[var(--panel)] ${className}`}>{children}</div>;
}

export const STATUS_LABEL = { done: 'Done', revise: 'Revise later', struggled: 'Struggled' } as const;
export const STATUS_DOT = { done: 'bg-emerald-500', revise: 'bg-amber-500', struggled: 'bg-rose-500' } as const;

export const selectCls =
  'w-full rounded-md border border-[var(--border)] bg-[var(--panel)] px-2 py-1 text-xs text-[var(--fg)] outline-none focus:border-[var(--accent)]';

export function fmtTime(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
