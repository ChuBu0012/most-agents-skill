/**
 * Field Guide Engine — Dual-Mode (Step-by-step + Explore) Starter Module
 * Zero external dependencies. Designed from architectural patterns in:
 * - references/field-guide-and-terrain-patterns.md
 */

export type LessonMode = 'step' | 'explore';
export type SafetyVerdict = 'safe' | 'caution' | 'danger';
export type PlaybackSpeed = 1 | 1.5 | 2;

export interface StepItem {
  id: string;
  title: string;
  instructions: string;
  explanation: string;
  tips: string;
  durationSec: number;
  holdSec?: number;
}

export interface StepStage {
  id: string;
  title: string;
  summary: string;
  steps: StepItem[];
}

export interface ExploreFeature {
  id: string;
  label: string;
  detail: string;
  anchor3D: [number, number, number];
}

export interface ExploreSubject {
  id: string;
  title: string;
  verdict: SafetyVerdict;
  summary: string;
  explanation: string;
  tips: string;
  anchor3D: [number, number, number];
  features: ExploreFeature[];
}

export interface FieldLesson {
  id: string;
  title: string;
  topic: string;
  mode: LessonMode;
  clearRadius: number;
  stages?: StepStage[];
  subjects?: ExploreSubject[];
}

export interface DeepLinkState {
  lessonId: string;
  topicFilter: string;
  lang: string;
  stageIndex: number;
  stepIndex: number;
  seekSec: number | null;
  jumpToEnd: boolean;
  paused: boolean;
  headingDeg: number | null;
  liveThumbs: boolean;
}

export interface LruDisposer<T> {
  (value: T, key: string): void;
}

/**
 * Device-memory-aware LRU cache for lazy-loaded 3D world chunks or thumbnails.
 * Evicts least-recently-used entry and guarantees deterministic disposal.
 */
export class LruResourceCache<T> {
  private readonly store = new Map<string, T>();
  private readonly maxEntries: number;
  private readonly onDispose: LruDisposer<T>;

  constructor(onDispose: LruDisposer<T>, maxEntries?: number) {
    this.onDispose = onDispose;
    if (typeof maxEntries === 'number' && maxEntries > 0) {
      this.maxEntries = maxEntries;
    } else {
      const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
      this.maxEntries = typeof mem === 'number' && mem <= 4 ? 2 : 4;
    }
  }

  get(key: string): T | undefined {
    const existing = this.store.get(key);
    if (existing === undefined) return undefined;
    // Refresh recency order
    this.store.delete(key);
    this.store.set(key, existing);
    return existing;
  }

  has(key: string): boolean {
    return this.store.has(key);
  }

  set(key: string, value: T): void {
    if (this.store.has(key)) {
      const prev = this.store.get(key) as T;
      this.store.delete(key);
      if (prev !== value) this.onDispose(prev, key);
    }
    this.store.set(key, value);

    while (this.store.size > this.maxEntries) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey === undefined) break;
      const oldestVal = this.store.get(oldestKey) as T;
      this.store.delete(oldestKey);
      this.onDispose(oldestVal, oldestKey);
    }
  }

  delete(key: string): boolean {
    const val = this.store.get(key);
    if (val === undefined) return false;
    this.store.delete(key);
    this.onDispose(val, key);
    return true;
  }

  clear(): void {
    for (const [k, v] of this.store.entries()) {
      this.onDispose(v, k);
    }
    this.store.clear();
  }

  get size(): number {
    return this.store.size;
  }
}

export interface SliceTaskHandle {
  cancel(): void;
  readonly cancelled: boolean;
}

/**
 * Time-sliced task runner backed by MessageChannel to avoid 4ms setTimeout clamping
 * and keep scene/thumbnail generation within a strict per-frame ms budget.
 */
export class TimeSlicedQueue {
  private readonly channel = new MessageChannel();
  private readonly queue: Array<{
    gen: Generator<void, void, void>;
    onDone: () => void;
    onError: (err: unknown) => void;
    cancelled: boolean;
  }> = [];
  private scheduled = false;
  private isSceneActive = false;

  constructor(
    private readonly activeBudgetMs = 6,
    private readonly idleBudgetMs = 12,
  ) {
    this.channel.port1.onmessage = () => this.flush();
  }

  setSceneActive(active: boolean): void {
    this.isSceneActive = active;
  }

  enqueue(
    factory: () => Generator<void, void, void>,
    onDone: () => void = () => {},
    onError: (err: unknown) => void = () => {},
  ): SliceTaskHandle {
    const task = {
      gen: factory(),
      onDone,
      onError,
      cancelled: false,
    };
    this.queue.push(task);
    this.schedule();

    return {
      get cancelled() {
        return task.cancelled;
      },
      cancel() {
        task.cancelled = true;
      },
    };
  }

  private schedule(): void {
    if (this.scheduled || this.queue.length === 0) return;
    this.scheduled = true;
    this.channel.port2.postMessage(null);
  }

  private flush(): void {
    this.scheduled = false;
    const budget = this.isSceneActive ? this.activeBudgetMs : this.idleBudgetMs;
    const start = performance.now();

    while (this.queue.length > 0 && performance.now() - start < budget) {
      const current = this.queue[0];
      if (current.cancelled) {
        this.queue.shift();
        continue;
      }

      try {
        const result = current.gen.next();
        if (result.done) {
          this.queue.shift();
          current.onDone();
        }
      } catch (err) {
        this.queue.shift();
        current.onError(err);
      }
    }

    if (this.queue.length > 0) {
      this.schedule();
    }
  }

  dispose(): void {
    for (const task of this.queue) {
      task.cancelled = true;
    }
    this.queue.length = 0;
    this.channel.port1.close();
    this.channel.port2.close();
  }
}

export interface EngineCallbacks {
  onLessonChange?: (lesson: FieldLesson, state: DeepLinkState) => void;
  onStepProgress?: (
    lesson: FieldLesson,
    stageIndex: number,
    stepIndex: number,
    elapsedSec: number,
    progress01: number,
  ) => void;
  onSubjectSelect?: (lesson: FieldLesson, subject: ExploreSubject) => void;
  onDeckChange?: (filteredLessons: FieldLesson[], activeTopic: string) => void;
}

const DEFAULT_HOLD_SEC = 1;
const MAX_FRAME_DT_SEC = 0.4;

/**
 * Coordinates dual-mode lessons (step-by-step timeline + explore filterable deck)
 * and keeps query params normalized via history.replaceState.
 */
export class FieldGuideEngine {
  private readonly lessons: FieldLesson[];
  private readonly lessonMap = new Map<string, FieldLesson>();
  private state: DeepLinkState;
  private speed: PlaybackSpeed = 1;
  private stepElapsedSec = 0;
  private selectedSubjectId: string | null = null;
  private rafId: number | null = null;
  private lastTickMs = 0;

  constructor(
    lessons: FieldLesson[],
    private readonly callbacks: EngineCallbacks = {},
    private readonly storageKeyLang = 'fieldguide.lang',
  ) {
    if (lessons.length === 0) {
      throw new Error('FieldGuideEngine requires at least one lesson.');
    }
    this.lessons = lessons;
    for (const item of lessons) {
      this.lessonMap.set(item.id, item);
    }
    this.state = this.parseInitialUrl();
    this.normalizeInitialState();
    this.syncUrl(false);
  }

  get currentLesson(): FieldLesson {
    return this.lessonMap.get(this.state.lessonId) ?? this.lessons[0];
  }

  get currentState(): Readonly<DeepLinkState> {
    return this.state;
  }

  get playbackSpeed(): PlaybackSpeed {
    return this.speed;
  }

  get activeSubject(): ExploreSubject | null {
    const lesson = this.currentLesson;
    if (lesson.mode !== 'explore' || !lesson.subjects?.length) return null;
    return (
      lesson.subjects.find((s) => s.id === this.selectedSubjectId) ??
      lesson.subjects[0]
    );
  }

  getTopics(): string[] {
    const set = new Set<string>(['All']);
    for (const lesson of this.lessons) {
      set.add(lesson.topic);
    }
    return Array.from(set);
  }

  getFilteredDeck(topic = this.state.topicFilter): FieldLesson[] {
    if (!topic || topic === 'All') return [...this.lessons];
    return this.lessons.filter((l) => l.topic === topic);
  }

  setTopicFilter(topic: string): FieldLesson[] {
    this.state.topicFilter = topic || 'All';
    const deck = this.getFilteredDeck(this.state.topicFilter);
    this.callbacks.onDeckChange?.(deck, this.state.topicFilter);
    return deck;
  }

  selectLesson(lessonId: string): void {
    const target = this.lessonMap.get(lessonId) ?? this.lessons[0];
    this.state.lessonId = target.id;
    // Strip transient step playback params when switching lessons after boot
    this.state.stageIndex = 0;
    this.state.stepIndex = 0;
    this.state.seekSec = null;
    this.state.jumpToEnd = false;
    this.state.paused = this.prefersReducedMotion();
    this.stepElapsedSec = 0;

    if (target.mode === 'explore') {
      this.selectedSubjectId = target.subjects?.[0]?.id ?? null;
    } else {
      this.selectedSubjectId = null;
    }

    this.syncUrl(true);
    this.callbacks.onLessonChange?.(target, { ...this.state });
    this.emitStepOrSubject();
  }

  jumpToStep(stageIndex: number, stepIndex = 0, autoPlay = true): void {
    const lesson = this.currentLesson;
    if (lesson.mode !== 'step' || !lesson.stages?.length) return;

    const clampedStage = Math.max(0, Math.min(stageIndex, lesson.stages.length - 1));
    const steps = lesson.stages[clampedStage].steps;
    const clampedStep = Math.max(0, Math.min(stepIndex, Math.max(0, steps.length - 1)));

    this.state.stageIndex = clampedStage;
    this.state.stepIndex = clampedStep;
    this.state.paused = !autoPlay || this.prefersReducedMotion();
    this.stepElapsedSec = 0;

    this.syncUrl(false);
    this.emitStepOrSubject();
  }

  nextStep(): void {
    const lesson = this.currentLesson;
    if (lesson.mode !== 'step' || !lesson.stages?.length) return;

    const curStage = lesson.stages[this.state.stageIndex];
    if (this.state.stepIndex + 1 < curStage.steps.length) {
      this.jumpToStep(this.state.stageIndex, this.state.stepIndex + 1, !this.state.paused);
      return;
    }
    if (this.state.stageIndex + 1 < lesson.stages.length) {
      this.jumpToStep(this.state.stageIndex + 1, 0, !this.state.paused);
    } else {
      this.state.paused = true;
      this.syncUrl(false);
    }
  }

  prevStep(): void {
    const lesson = this.currentLesson;
    if (lesson.mode !== 'step' || !lesson.stages?.length) return;

    if (this.state.stepIndex > 0) {
      this.jumpToStep(this.state.stageIndex, this.state.stepIndex - 1, !this.state.paused);
      return;
    }
    if (this.state.stageIndex > 0) {
      const prevStageIndex = this.state.stageIndex - 1;
      const lastStep = Math.max(0, lesson.stages[prevStageIndex].steps.length - 1);
      this.jumpToStep(prevStageIndex, lastStep, !this.state.paused);
    }
  }

  togglePlayPause(): boolean {
    this.state.paused = !this.state.paused;
    this.syncUrl(false);
    return !this.state.paused;
  }

  cycleSpeed(): PlaybackSpeed {
    const order: PlaybackSpeed[] = [1, 1.5, 2];
    const idx = order.indexOf(this.speed);
    this.speed = order[(idx + 1) % order.length];
    return this.speed;
  }

  selectSubject(subjectId: string): ExploreSubject | null {
    const lesson = this.currentLesson;
    if (lesson.mode !== 'explore' || !lesson.subjects?.length) return null;
    const found = lesson.subjects.find((s) => s.id === subjectId) ?? null;
    if (!found) return null;
    this.selectedSubjectId = found.id;
    this.callbacks.onSubjectSelect?.(lesson, found);
    return found;
  }

  setLanguage(lang: string): void {
    this.state.lang = lang;
    try {
      localStorage.setItem(this.storageKeyLang, lang);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    this.syncUrl(false);
  }

  startLoop(): void {
    if (this.rafId !== null) return;
    this.lastTickMs = performance.now();
    const tick = (nowMs: number) => {
      const rawDt = (nowMs - this.lastTickMs) / 1000;
      this.lastTickMs = nowMs;
      const clampedDt = Math.min(MAX_FRAME_DT_SEC, Math.max(0, rawDt));
      this.update(clampedDt);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private update(dtSec: number): void {
    const lesson = this.currentLesson;
    if (lesson.mode !== 'step' || this.state.paused || !lesson.stages?.length) return;

    const stage = lesson.stages[this.state.stageIndex];
    const step = stage?.steps[this.state.stepIndex];
    if (!step) return;

    const totalSec = Math.max(0.1, step.durationSec);
    const holdSec = step.holdSec ?? DEFAULT_HOLD_SEC;
    this.stepElapsedSec += dtSec * this.speed;

    const animProgress = Math.min(1, this.stepElapsedSec / totalSec);
    this.callbacks.onStepProgress?.(
      lesson,
      this.state.stageIndex,
      this.state.stepIndex,
      Math.min(this.stepElapsedSec, totalSec),
      animProgress,
    );

    if (this.stepElapsedSec >= totalSec + holdSec) {
      this.nextStep();
    }
  }

  private emitStepOrSubject(): void {
    const lesson = this.currentLesson;
    if (lesson.mode === 'step') {
      const step = lesson.stages?.[this.state.stageIndex]?.steps[this.state.stepIndex];
      const dur = Math.max(0.1, step?.durationSec ?? 1);
      const progress = Math.min(1, this.stepElapsedSec / dur);
      this.callbacks.onStepProgress?.(
        lesson,
        this.state.stageIndex,
        this.state.stepIndex,
        this.stepElapsedSec,
        progress,
      );
    } else if (lesson.mode === 'explore') {
      const subject = this.activeSubject;
      if (subject) this.callbacks.onSubjectSelect?.(lesson, subject);
    }
  }

  private parseInitialUrl(): DeepLinkState {
    const params = new URLSearchParams(window.location.search);
    const requestedLesson = params.get('lesson') ?? '';
    const resolved = this.lessonMap.get(requestedLesson) ?? this.lessons[0];

    const stepRaw = params.get('step');
    let stageIndex = 0;
    let stepIndex = 0;
    if (stepRaw) {
      const [stStr, spStr] = stepRaw.split('.');
      const st = Number.parseInt(stStr, 10);
      const sp = Number.parseInt(spStr ?? '1', 10);
      if (Number.isFinite(st) && st >= 1) stageIndex = st - 1;
      if (Number.isFinite(sp) && sp >= 1) stepIndex = sp - 1;
    }

    const tParam = params.get('t');
    const seekSec = tParam !== null && Number.isFinite(Number(tParam))
      ? Math.max(0, Number(tParam))
      : null;

    const headingParam = params.get('heading');
    const headingDeg = headingParam !== null && Number.isFinite(Number(headingParam))
      ? Number(headingParam)
      : null;

    let savedLang = 'en';
    try {
      savedLang = localStorage.getItem(this.storageKeyLang) ?? 'en';
    } catch {
      savedLang = 'en';
    }

    return {
      lessonId: resolved.id,
      topicFilter: 'All',
      lang: params.get('lang') ?? savedLang,
      stageIndex,
      stepIndex,
      seekSec,
      jumpToEnd: params.has('end'),
      paused: params.has('paused') || this.prefersReducedMotion(),
      headingDeg,
      liveThumbs: params.get('thumbs') === 'live',
    };
  }

  private normalizeInitialState(): void {
    const lesson = this.currentLesson;
    if (lesson.mode === 'explore') {
      this.selectedSubjectId = lesson.subjects?.[0]?.id ?? null;
      return;
    }
    if (!lesson.stages?.length) return;

    this.state.stageIndex = Math.max(0, Math.min(this.state.stageIndex, lesson.stages.length - 1));
    const steps = lesson.stages[this.state.stageIndex].steps;
    this.state.stepIndex = Math.max(0, Math.min(this.state.stepIndex, Math.max(0, steps.length - 1)));
    const activeStep = steps[this.state.stepIndex];

    if (activeStep) {
      if (this.state.jumpToEnd) {
        this.stepElapsedSec = activeStep.durationSec;
      } else if (this.state.seekSec !== null) {
        this.stepElapsedSec = Math.min(activeStep.durationSec, this.state.seekSec);
      }
    }
  }

  private syncUrl(stripTransient: boolean): void {
    const url = new URL(window.location.href);
    url.searchParams.set('lesson', this.state.lessonId);

    if (this.state.lang && this.state.lang !== 'en') {
      url.searchParams.set('lang', this.state.lang);
    } else {
      url.searchParams.delete('lang');
    }

    if (stripTransient) {
      url.searchParams.delete('step');
      url.searchParams.delete('end');
      url.searchParams.delete('t');
      url.searchParams.delete('paused');
    }

    window.history.replaceState(null, '', url.toString());
  }

  private prefersReducedMotion(): boolean {
    return typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}
