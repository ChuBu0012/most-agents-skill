/**
 * Step-Through Trace Engine (Zero-Dependency TypeScript Starter)
 *
 * ใช้สำหรับบันทึก execution snapshots ของ Algorithm dry-run หรือ SQL query execution
 * ทีละขั้น พร้อมคำนวณ entity diff (enter / move-update / exit) และควบคุมการเล่น
 * Play / Pause / Prev / Next / Jump / Replay สำหรับเชื่อมกับ SVG หรือ DOM Renderer
 */

export type StepRole = 'CONCEPT' | 'PROBLEM' | 'TECHNIQUE' | 'QUERY' | 'EXECUTION' | 'RESULT';

export type SqlExecutionPhase =
  | 'FROM'
  | 'JOIN'
  | 'WHERE'
  | 'GROUP BY'
  | 'HAVING'
  | 'SELECT'
  | 'DISTINCT'
  | 'ORDER BY'
  | 'LIMIT';

export interface TraceEntity {
  /** Stable identifier across steps so renderers can tween position/state instead of recreating nodes. */
  id: string;
  kind: string;
  x?: number;
  y?: number;
  z?: number;
  elevated?: boolean;
  tone?: 'neutral' | 'primary' | 'secondary' | 'accent' | 'good' | 'warn' | 'muted';
  label?: string;
  opacity?: number;
  meta?: Record<string, unknown>;
}

export interface TraceLink {
  id: string;
  fromId: string;
  toId: string;
  label?: string;
  active?: boolean;
  tone?: 'neutral' | 'primary' | 'secondary' | 'good' | 'warn';
}

export interface TraceReadout {
  key: string;
  value: string | number;
  tone?: 'neutral' | 'good' | 'warn';
}

export interface StepSnapshot<
  TEntity extends TraceEntity = TraceEntity,
  TExtra = Record<string, unknown>,
> {
  stepIndex: number;
  label: string;
  role: StepRole;
  narrative: string;
  note?: string;
  /** 1-based line numbers to highlight in Pseudocode or SQL panel. */
  activeLines: number[];
  executionPhase?: SqlExecutionPhase | string;
  entities: TEntity[];
  links?: TraceLink[];
  readouts?: TraceReadout[];
  extra?: TExtra;
}

export interface StepDiff<TEntity extends TraceEntity = TraceEntity> {
  entered: TEntity[];
  movedOrUpdated: Array<{ prev: TEntity; next: TEntity }>;
  exited: TEntity[];
  unchanged: TEntity[];
}

export interface PlaybackState<
  TEntity extends TraceEntity = TraceEntity,
  TExtra = Record<string, unknown>,
> {
  currentIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  speed: number;
  reducedMotion: boolean;
  isReplay: boolean;
  frame: StepSnapshot<TEntity, TExtra> | null;
  prevFrame: StepSnapshot<TEntity, TExtra> | null;
  diff: StepDiff<TEntity>;
}

export type TraceListener<
  TEntity extends TraceEntity = TraceEntity,
  TExtra = Record<string, unknown>,
> = (state: PlaybackState<TEntity, TExtra>) => void;

export interface StepTraceOptions {
  /** Base delay between steps in milliseconds at 1x speed (default: 1400ms). */
  baseIntervalMs?: number;
  /** Playback speed multiplier (default: 1). */
  speed?: number;
  /** Start step index (0-based, default: 0). */
  initialStep?: number;
  /** Override reduced motion detection (defaults to matchMedia if available). */
  reducedMotion?: boolean;
}

function deepClone<T>(value: T): T {
  if (typeof globalThis.structuredClone === 'function') {
    return globalThis.structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value)) as T;
}

function detectReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function shallowEqualRecord(
  a: Record<string, unknown> | undefined,
  b: Record<string, unknown> | undefined,
): boolean {
  if (a === b) return true;
  if (!a || !b) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key) => a[key] === b[key]);
}

function entitiesEqual<TEntity extends TraceEntity>(a: TEntity, b: TEntity): boolean {
  return (
    a.kind === b.kind &&
    a.x === b.x &&
    a.y === b.y &&
    a.z === b.z &&
    a.elevated === b.elevated &&
    a.tone === b.tone &&
    a.label === b.label &&
    a.opacity === b.opacity &&
    shallowEqualRecord(a.meta, b.meta)
  );
}

/**
 * Compute entity lifecycle diff between two step snapshots using stable `id`.
 */
export function diffEntities<TEntity extends TraceEntity>(
  prevEntities: readonly TEntity[],
  nextEntities: readonly TEntity[],
): StepDiff<TEntity> {
  const prevById = new Map<string, TEntity>();
  for (const entity of prevEntities) {
    prevById.set(entity.id, entity);
  }

  const nextById = new Map<string, TEntity>();
  for (const entity of nextEntities) {
    nextById.set(entity.id, entity);
  }

  const entered: TEntity[] = [];
  const movedOrUpdated: Array<{ prev: TEntity; next: TEntity }> = [];
  const unchanged: TEntity[] = [];
  const exited: TEntity[] = [];

  for (const next of nextEntities) {
    const prev = prevById.get(next.id);
    if (!prev) {
      entered.push(next);
    } else if (entitiesEqual(prev, next)) {
      unchanged.push(next);
    } else {
      movedOrUpdated.push({ prev, next });
    }
  }

  for (const prev of prevEntities) {
    if (!nextById.has(prev.id)) {
      exited.push(prev);
    }
  }

  return { entered, movedOrUpdated, exited, unchanged };
}

/**
 * Helper for recording dry-run execution snapshots immutably.
 */
export class TraceRecorder<
  TEntity extends TraceEntity = TraceEntity,
  TExtra = Record<string, unknown>,
> {
  private readonly steps: Array<StepSnapshot<TEntity, TExtra>> = [];

  capture(input: Omit<StepSnapshot<TEntity, TExtra>, 'stepIndex'>): StepSnapshot<TEntity, TExtra> {
    const snapshot: StepSnapshot<TEntity, TExtra> = {
      ...deepClone(input),
      stepIndex: this.steps.length,
    };
    this.steps.push(snapshot);
    return snapshot;
  }

  getSteps(): Array<StepSnapshot<TEntity, TExtra>> {
    return this.steps.map((step) => deepClone(step));
  }

  clear(): void {
    this.steps.length = 0;
  }
}

/**
 * Playback & state controller for step-through visualizations.
 */
export class StepTraceEngine<
  TEntity extends TraceEntity = TraceEntity,
  TExtra = Record<string, unknown>,
> {
  private steps: Array<StepSnapshot<TEntity, TExtra>>;
  private currentIndex = 0;
  private prevIndex: number | null = null;
  private isPlaying = false;
  private speed: number;
  private baseIntervalMs: number;
  private reducedMotion: boolean;
  private timerId: ReturnType<typeof setTimeout> | null = null;
  private readonly listeners = new Set<TraceListener<TEntity, TExtra>>();

  constructor(
    steps: ReadonlyArray<StepSnapshot<TEntity, TExtra>>,
    options: StepTraceOptions = {},
  ) {
    this.steps = steps.map((step, idx) => ({ ...deepClone(step), stepIndex: idx }));
    this.baseIntervalMs = Math.max(150, options.baseIntervalMs ?? 1400);
    this.speed = Math.max(0.25, options.speed ?? 1);
    this.reducedMotion = options.reducedMotion ?? detectReducedMotion();
    this.currentIndex = this.clampIndex(options.initialStep ?? 0);
  }

  loadSteps(steps: ReadonlyArray<StepSnapshot<TEntity, TExtra>>, initialStep = 0): void {
    this.pause();
    this.steps = steps.map((step, idx) => ({ ...deepClone(step), stepIndex: idx }));
    this.prevIndex = null;
    this.currentIndex = this.clampIndex(initialStep);
    this.emit(false);
  }

  subscribe(listener: TraceListener<TEntity, TExtra>, emitImmediately = true): () => void {
    this.listeners.add(listener);
    if (emitImmediately) {
      listener(this.buildState(false));
    }
    return () => {
      this.listeners.delete(listener);
    };
  }

  getState(): PlaybackState<TEntity, TExtra> {
    return this.buildState(false);
  }

  play(): void {
    if (this.steps.length <= 1) return;
    if (this.currentIndex >= this.steps.length - 1) {
      this.prevIndex = this.currentIndex;
      this.currentIndex = 0;
    }
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.emit(false);
    this.scheduleNextTick();
  }

  pause(): void {
    this.clearTimer();
    if (!this.isPlaying) return;
    this.isPlaying = false;
    this.emit(false);
  }

  togglePlay(): void {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  next(): boolean {
    this.pause();
    return this.stepForward();
  }

  prev(): boolean {
    this.pause();
    if (this.currentIndex <= 0) return false;
    this.prevIndex = this.currentIndex;
    this.currentIndex -= 1;
    this.emit(false);
    return true;
  }

  jumpTo(index: number): boolean {
    this.pause();
    const target = this.clampIndex(index);
    if (target === this.currentIndex && this.prevIndex !== null) {
      return false;
    }
    this.prevIndex = this.currentIndex;
    this.currentIndex = target;
    this.emit(false);
    return true;
  }

  replay(): void {
    this.pause();
    this.prevIndex = this.currentIndex > 0 ? this.currentIndex - 1 : null;
    this.emit(true);
  }

  setSpeed(multiplier: number): void {
    this.speed = Math.max(0.25, Math.min(4, multiplier));
    if (this.isPlaying) {
      this.scheduleNextTick();
    }
    this.emit(false);
  }

  setIntervalMs(ms: number): void {
    this.baseIntervalMs = Math.max(150, ms);
    if (this.isPlaying) {
      this.scheduleNextTick();
    }
    this.emit(false);
  }

  setReducedMotion(enabled: boolean): void {
    this.reducedMotion = enabled;
    this.emit(false);
  }

  destroy(): void {
    this.clearTimer();
    this.isPlaying = false;
    this.listeners.clear();
  }

  private stepForward(): boolean {
    if (this.currentIndex >= this.steps.length - 1) return false;
    this.prevIndex = this.currentIndex;
    this.currentIndex += 1;
    this.emit(false);
    return true;
  }

  private scheduleNextTick(): void {
    this.clearTimer();
    if (!this.isPlaying) return;

    const delay = Math.round(this.baseIntervalMs / this.speed);
    this.timerId = setTimeout(() => {
      const moved = this.stepForward();
      if (!moved) {
        this.isPlaying = false;
        this.emit(false);
        return;
      }
      if (this.isPlaying) {
        this.scheduleNextTick();
      }
    }, delay);
  }

  private clearTimer(): void {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  private clampIndex(index: number): number {
    if (this.steps.length === 0) return 0;
    return Math.max(0, Math.min(this.steps.length - 1, Math.trunc(index)));
  }

  private buildState(isReplay: boolean): PlaybackState<TEntity, TExtra> {
    const frame = this.steps[this.currentIndex] ?? null;
    const prevFrame =
      this.prevIndex !== null && this.prevIndex !== this.currentIndex
        ? (this.steps[this.prevIndex] ?? null)
        : null;

    const diff = frame
      ? diffEntities(prevFrame ? prevFrame.entities : [], frame.entities)
      : { entered: [], movedOrUpdated: [], exited: [], unchanged: [] };

    return {
      currentIndex: this.currentIndex,
      totalSteps: this.steps.length,
      isPlaying: this.isPlaying,
      speed: this.speed,
      reducedMotion: this.reducedMotion,
      isReplay,
      frame,
      prevFrame,
      diff,
    };
  }

  private emit(isReplay: boolean): void {
    const state = this.buildState(isReplay);
    for (const listener of this.listeners) {
      listener(state);
    }
  }
}
