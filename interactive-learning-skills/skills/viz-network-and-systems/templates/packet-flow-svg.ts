/**
 * Dual-View Network & System Design SVG Engine (Starter Template)
 *
 * Pure TypeScript + DOM/SVG + requestAnimationFrame (zero external dependencies).
 * Implements:
 *  1. 2.5D Isometric projection helpers (nodes, 3D prisms/blocks, isometric ellipses for hash rings)
 *  2. Collision-aware auto-node layout, edge label solver, and 4-corner HUD clearance
 *  3. Edge packet emitter with uniform polyline interpolation, speed multipliers, packet loss, and reduced-motion support
 *  4. Synchronized toggle between Architecture View (6-layer isometric SVG) and Sequence View (time-sloped SVG)
 */

export type ViewMode = 'architecture' | 'sequence';
export type PlaybackSpeed = 0.5 | 1 | 1.5 | 2;
export type NodeKind = 'device' | 'block' | 'db' | 'queue' | 'zone' | 'ghost' | 'ring';
export type PacketKind = 'request' | 'response' | 'health' | 'failed' | 'migration';

export interface Vec3 {
  x: number;
  y: number;
  z?: number;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface Rect2D {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SystemNode {
  id: string;
  label: string;
  kind: NodeKind;
  /** Optional explicit grid coordinates; if omitted, auto-layout assigns tier coordinates */
  gridPos?: Vec3;
  /** Topological tier (0 = client/edge, 1 = proxy/LB, 2 = app, 3 = data) used by auto-layout */
  tier?: number;
  status?: 'idle' | 'active' | 'warn' | 'down';
  badge?: string;
}

export interface SystemEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  waypoints?: Vec3[];
}

export interface PacketEvent {
  id: string;
  stepIndex: number;
  edgeId: string;
  from: string;
  to: string;
  protocol: string;
  label: string;
  kind: PacketKind;
  encrypted?: boolean;
  lost?: boolean;
  durationMs?: number;
  milestone?: string;
}

export interface HudCallout {
  title: string;
  lines: string[];
}

export interface NetworkScene {
  title: string;
  nodes: SystemNode[];
  edges: SystemEdge[];
  packets: PacketEvent[];
  hud?: HudCallout;
}

export interface EngineCallbacks {
  onPacketShown?: (packet: PacketEvent, shownCount: number) => void;
  onViewChange?: (view: ViewMode) => void;
  onPlaybackChange?: (isPlaying: boolean, currentStep: number) => void;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

// ---------------------------------------------------------------------------
// 1. 2.5D Isometric Projection Helpers
// ---------------------------------------------------------------------------

export interface IsoConfig {
  angleDeg: number;
  scale: number;
  originX: number;
  originY: number;
}

const DEFAULT_ISO: IsoConfig = {
  angleDeg: 30,
  scale: 42,
  originX: 480,
  originY: 140,
};

export function isoProject(pos: Vec3, cfg: IsoConfig = DEFAULT_ISO): Point2D {
  const rad = (cfg.angleDeg * Math.PI) / 180;
  const z = pos.z ?? 0;
  const x = pos.x * cfg.scale;
  const y = pos.y * cfg.scale;
  return {
    x: cfg.originX + (x - y) * Math.cos(rad),
    y: cfg.originY + (x + y) * Math.sin(rad) - z * cfg.scale,
  };
}

export function isoEllipsePoint(
  center: Vec3,
  radius: number,
  angleRad: number,
  cfg: IsoConfig = DEFAULT_ISO
): Point2D {
  return isoProject(
    {
      x: center.x + radius * Math.cos(angleRad),
      y: center.y + radius * Math.sin(angleRad),
      z: center.z ?? 0,
    },
    cfg
  );
}

export function isoRingArcPath(
  center: Vec3,
  radius: number,
  startRad: number,
  endRad: number,
  segments = 24,
  cfg: IsoConfig = DEFAULT_ISO
): string {
  const pts: Point2D[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    pts.push(isoEllipsePoint(center, radius, startRad + (endRad - startRad) * t, cfg));
  }
  return pts
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
}

function pointsAttr(pts: Point2D[]): string {
  return pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}

// ---------------------------------------------------------------------------
// 2. Collision-Aware Auto-Node Layout & Label / HUD Placement
// ---------------------------------------------------------------------------

interface LayoutNode {
  node: SystemNode;
  gridPos: Vec3;
  screenCenter: Point2D;
  bounds: Rect2D;
}

interface PlacedLabel {
  edgeId: string;
  text: string;
  pos: Point2D;
  bounds: Rect2D;
}

function rectsOverlap(a: Rect2D, b: Rect2D, padding = 6): boolean {
  return !(
    a.x + a.width + padding < b.x ||
    b.x + b.width + padding < a.x ||
    a.y + a.height + padding < b.y ||
    b.y + b.height + padding < a.y
  );
}

function overlapArea(a: Rect2D, b: Rect2D): number {
  const ox = Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x));
  const oy = Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));
  return ox * oy;
}

function computeAutoLayout(
  nodes: SystemNode[],
  edges: SystemEdge[],
  cfg: IsoConfig
): Map<string, LayoutNode> {
  const tierBuckets = new Map<number, SystemNode[]>();
  const inferredTier = new Map<string, number>();

  // Derive topological tier when omitted
  const incomingCount = new Map<string, number>();
  for (const n of nodes) incomingCount.set(n.id, 0);
  for (const e of edges) {
    incomingCount.set(e.to, (incomingCount.get(e.to) ?? 0) + 1);
  }

  for (const n of nodes) {
    const tier = n.tier ?? Math.min(3, incomingCount.get(n.id) ?? 0);
    inferredTier.set(n.id, tier);
    const list = tierBuckets.get(tier) ?? [];
    list.push(n);
    tierBuckets.set(tier, list);
  }

  const placed: LayoutNode[] = [];
  const result = new Map<string, LayoutNode>();

  for (const [tier, bucket] of Array.from(tierBuckets.entries()).sort((a, b) => a[0] - b[0])) {
    const half = (bucket.length - 1) / 2;
    bucket.forEach((node, idx) => {
      let gridPos: Vec3 = node.gridPos
        ? { ...node.gridPos }
        : { x: tier * 2.4, y: (idx - half) * 2.2, z: 0 };

      // Nudge if projected bounds collide with already placed nodes
      let screenCenter = isoProject(gridPos, cfg);
      let bounds: Rect2D = {
        x: screenCenter.x - 42,
        y: screenCenter.y - 36,
        width: 84,
        height: 68,
      };

      let guard = 0;
      while (placed.some((p) => rectsOverlap(p.bounds, bounds, 10)) && guard < 8) {
        gridPos = { x: gridPos.x + 0.4, y: gridPos.y + 1.2, z: gridPos.z ?? 0 };
        screenCenter = isoProject(gridPos, cfg);
        bounds = {
          x: screenCenter.x - 42,
          y: screenCenter.y - 36,
          width: 84,
          height: 68,
        };
        guard++;
      }

      const layoutNode: LayoutNode = { node, gridPos, screenCenter, bounds };
      placed.push(layoutNode);
      result.set(node.id, layoutNode);
    });
  }

  return result;
}

function placeEdgeLabels(
  edges: SystemEdge[],
  polylines: Map<string, Point2D[]>,
  obstacles: Rect2D[]
): PlacedLabel[] {
  const placed: PlacedLabel[] = [];

  for (const edge of edges) {
    if (!edge.label) continue;
    const pts = polylines.get(edge.id);
    if (!pts || pts.length < 2) continue;

    const p0 = pts[0];
    const p1 = pts[pts.length - 1];
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    const labelW = Math.max(48, edge.label.length * 7 + 12);
    const labelH = 20;

    const candidates: Point2D[] = [
      { x: (p0.x + p1.x) / 2 + nx * 18, y: (p0.y + p1.y) / 2 + ny * 18 },
      { x: (p0.x + p1.x) / 2 - nx * 18, y: (p0.y + p1.y) / 2 - ny * 18 },
      { x: p0.x + dx * 0.35 + nx * 20, y: p0.y + dy * 0.35 + ny * 20 },
      { x: p0.x + dx * 0.65 - nx * 20, y: p0.y + dy * 0.65 - ny * 20 },
    ];

    let bestPos = candidates[0];
    let bestScore = Number.POSITIVE_INFINITY;

    for (const pos of candidates) {
      const box: Rect2D = {
        x: pos.x - labelW / 2,
        y: pos.y - labelH / 2,
        width: labelW,
        height: labelH,
      };
      let score = 0;
      for (const obs of obstacles) score += overlapArea(box, obs);
      for (const prev of placed) score += overlapArea(box, prev.bounds) * 2;
      if (score < bestScore) {
        bestScore = score;
        bestPos = pos;
      }
    }

    placed.push({
      edgeId: edge.id,
      text: edge.label,
      pos: bestPos,
      bounds: {
        x: bestPos.x - labelW / 2,
        y: bestPos.y - labelH / 2,
        width: labelW,
        height: labelH,
      },
    });
  }

  return placed;
}

function chooseHudCorner(viewBox: Rect2D, obstacles: Rect2D[], hudW = 210, hudH = 82): Point2D {
  const pad = 16;
  const corners: Point2D[] = [
    { x: viewBox.x + viewBox.width - hudW - pad, y: viewBox.y + pad },
    { x: viewBox.x + pad, y: viewBox.y + pad },
    { x: viewBox.x + viewBox.width - hudW - pad, y: viewBox.y + viewBox.height - hudH - pad },
    { x: viewBox.x + pad, y: viewBox.y + viewBox.height - hudH - pad },
  ];

  let best = corners[0];
  let minOverlap = Number.POSITIVE_INFINITY;

  for (const c of corners) {
    const hudRect: Rect2D = { x: c.x, y: c.y, width: hudW, height: hudH };
    const area = obstacles.reduce((acc, o) => acc + overlapArea(hudRect, o), 0);
    if (area < minOverlap) {
      minOverlap = area;
      best = c;
    }
  }
  return best;
}

// ---------------------------------------------------------------------------
// 3. Polyline Sampling & Packet Emitter + Dual-View Controller
// ---------------------------------------------------------------------------

interface ActiveFlight {
  packet: PacketEvent;
  polyline: Point2D[];
  segmentLengths: number[];
  totalLength: number;
  elapsedMs: number;
  durationMs: number;
  node: SVGGElement;
}

const PACKET_COLORS: Record<PacketKind, string> = {
  request: '#0057d9',
  response: '#0f9d58',
  health: '#7c4dff',
  failed: '#d93025',
  migration: '#e37400',
};

function createSvgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number> = {}
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

function samplePolyline(pts: Point2D[], segLengths: number[], totalLen: number, t: number): Point2D {
  if (pts.length === 0) return { x: 0, y: 0 };
  if (pts.length === 1 || totalLen <= 0) return pts[0];

  const target = Math.max(0, Math.min(1, t)) * totalLen;
  let acc = 0;
  for (let i = 0; i < segLengths.length; i++) {
    const seg = segLengths[i];
    if (acc + seg >= target || i === segLengths.length - 1) {
      const localT = seg > 0 ? (target - acc) / seg : 0;
      const a = pts[i];
      const b = pts[i + 1];
      return {
        x: a.x + (b.x - a.x) * localT,
        y: a.y + (b.y - a.y) * localT,
      };
    }
    acc += seg;
  }
  return pts[pts.length - 1];
}

export class DualViewPacketEngine {
  private readonly container: HTMLElement;
  private readonly callbacks: EngineCallbacks;
  private readonly isoCfg: IsoConfig;

  private scene: NetworkScene;
  private viewMode: ViewMode = 'architecture';
  private speed: PlaybackSpeed = 1;
  private isPlaying = false;
  private currentStep = 0;
  private shownPacketIds = new Set<string>();

  private archSvg: SVGSVGElement | null = null;
  private seqSvg: SVGSVGElement | null = null;
  private packetLayer: SVGGElement | null = null;
  private edgePolylines = new Map<string, Point2D[]>();

  private activeFlights: ActiveFlight[] = [];
  private rafId: number | null = null;
  private lastTickMs = 0;
  private reducedMotion = false;

  constructor(
    container: HTMLElement,
    scene: NetworkScene,
    callbacks: EngineCallbacks = {},
    isoCfg: IsoConfig = DEFAULT_ISO
  ) {
    this.container = container;
    this.scene = scene;
    this.callbacks = callbacks;
    this.isoCfg = isoCfg;
    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    this.render();
  }

  public setScene(scene: NetworkScene): void {
    this.reset();
    this.scene = scene;
    this.render();
  }

  public toggleView(nextMode?: ViewMode): ViewMode {
    this.viewMode = nextMode ?? (this.viewMode === 'architecture' ? 'sequence' : 'architecture');
    this.syncViewVisibility();
    this.callbacks.onViewChange?.(this.viewMode);
    return this.viewMode;
  }

  public setSpeed(speed: PlaybackSpeed): void {
    this.speed = speed;
  }

  public play(): void {
    if (this.isPlaying) return;
    if (this.currentStep >= this.maxStepCount()) {
      this.reset();
    }
    this.isPlaying = true;
    this.emitStepPackets(this.currentStep);
    this.lastTickMs = performance.now();
    this.scheduleLoop();
    this.callbacks.onPlaybackChange?.(true, this.currentStep);
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.callbacks.onPlaybackChange?.(false, this.currentStep);
  }

  public stepForward(): void {
    this.pause();
    if (this.currentStep < this.maxStepCount()) {
      this.emitStepPackets(this.currentStep);
      this.currentStep += 1;
      if (!this.reducedMotion) {
        this.lastTickMs = performance.now();
        this.scheduleLoop();
      }
      this.callbacks.onPlaybackChange?.(false, this.currentStep);
    }
  }

  public stepBackward(): void {
    this.pause();
    const targetStep = Math.max(0, this.currentStep - 1);
    this.reset();
    for (let s = 0; s < targetStep; s++) {
      this.markStepShownImmediately(s);
    }
    this.currentStep = targetStep;
    this.syncSequenceVisibility();
    this.callbacks.onPlaybackChange?.(false, this.currentStep);
  }

  public reset(): void {
    this.pause();
    this.currentStep = 0;
    this.shownPacketIds.clear();
    this.clearFlights();
    this.syncSequenceVisibility();
    this.callbacks.onPlaybackChange?.(false, 0);
  }

  public destroy(): void {
    this.pause();
    this.clearFlights();
    this.container.innerHTML = '';
  }

  private maxStepCount(): number {
    if (this.scene.packets.length === 0) return 0;
    return Math.max(...this.scene.packets.map((p) => p.stepIndex)) + 1;
  }

  private render(): void {
    this.container.innerHTML = '';
    this.archSvg = this.buildArchitectureSvg();
    this.seqSvg = this.buildSequenceSvg();
    this.container.append(this.archSvg, this.seqSvg);
    this.syncViewVisibility();
    this.syncSequenceVisibility();
  }

  private syncViewVisibility(): void {
    if (!this.archSvg || !this.seqSvg) return;
    this.archSvg.style.display = this.viewMode === 'architecture' ? 'block' : 'none';
    this.seqSvg.style.display = this.viewMode === 'sequence' ? 'block' : 'none';
  }

  private buildArchitectureSvg(): SVGSVGElement {
    const svg = createSvgEl('svg', {
      class: 'network-arch-svg',
      width: '100%',
      height: '100%',
      role: 'img',
      'aria-label': `${this.scene.title} architecture diagram`,
    });

    // 6 deterministic layers matching the taxonomy architecture
    const floorLayer = createSvgEl('g', { 'data-layer': 'floor' });
    const linksLayer = createSvgEl('g', { 'data-layer': 'links' });
    const packetsLayer = createSvgEl('g', { 'data-layer': 'packets' });
    const entsLayer = createSvgEl('g', { 'data-layer': 'ents' });
    const overLayer = createSvgEl('g', { 'data-layer': 'over' });
    const hudLayer = createSvgEl('g', { 'data-layer': 'hud' });
    this.packetLayer = packetsLayer;

    const layoutMap = computeAutoLayout(this.scene.nodes, this.scene.edges, this.isoCfg);
    const nodeBounds: Rect2D[] = [];

    // Floor grid
    for (let gx = -1; gx <= 9; gx++) {
      const a = isoProject({ x: gx, y: -4, z: 0 }, this.isoCfg);
      const b = isoProject({ x: gx, y: 4, z: 0 }, this.isoCfg);
      floorLayer.appendChild(
        createSvgEl('line', {
          x1: a.x,
          y1: a.y,
          x2: b.x,
          y2: b.y,
          stroke: 'currentColor',
          'stroke-opacity': '0.08',
          'stroke-width': 1,
        })
      );
    }

    // Edges
    this.edgePolylines.clear();
    for (const edge of this.scene.edges) {
      const src = layoutMap.get(edge.from);
      const dst = layoutMap.get(edge.to);
      if (!src || !dst) continue;

      const midPts = (edge.waypoints ?? []).map((w) => isoProject(w, this.isoCfg));
      const pts = [src.screenCenter, ...midPts, dst.screenCenter];
      this.edgePolylines.set(edge.id, pts);

      const d = pts
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
        .join(' ');
      linksLayer.appendChild(
        createSvgEl('path', {
          d,
          fill: 'none',
          stroke: '#64748b',
          'stroke-width': 2,
          'stroke-dasharray': '5 4',
          'data-edge-id': edge.id,
        })
      );
    }

    // Painter's algorithm sort (x + y, z)
    const sortedNodes = Array.from(layoutMap.values()).sort(
      (a, b) => a.gridPos.x + a.gridPos.y - (b.gridPos.x + b.gridPos.y)
    );

    for (const item of sortedNodes) {
      nodeBounds.push(item.bounds);
      entsLayer.appendChild(this.renderIsoNode(item));
    }

    // Collision-aware edge labels
    const labels = placeEdgeLabels(this.scene.edges, this.edgePolylines, nodeBounds);
    for (const lbl of labels) {
      const g = createSvgEl('g', { transform: `translate(${lbl.pos.x}, ${lbl.pos.y})` });
      g.appendChild(
        createSvgEl('rect', {
          x: -lbl.bounds.width / 2,
          y: -lbl.bounds.height / 2,
          width: lbl.bounds.width,
          height: lbl.bounds.height,
          rx: 4,
          fill: '#f8fafc',
          stroke: '#334155',
          'stroke-width': 1,
        })
      );
      const txt = createSvgEl('text', {
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        'font-size': 11,
        'font-family': 'monospace',
        fill: '#0f172a',
      });
      txt.textContent = lbl.text;
      g.appendChild(txt);
      overLayer.appendChild(g);
    }

    // Auto-fit viewBox around placed nodes
    const viewBox = this.computeViewBox(nodeBounds);
    svg.setAttribute('viewBox', `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`);

    // 4-corner collision-free HUD
    if (this.scene.hud) {
      const corner = chooseHudCorner(viewBox, nodeBounds);
      const hudG = createSvgEl('g', { transform: `translate(${corner.x}, ${corner.y})` });
      hudG.appendChild(
        createSvgEl('rect', {
          width: 210,
          height: 82,
          rx: 6,
          fill: '#ffffff',
          stroke: '#0f172a',
          'stroke-width': 1.5,
        })
      );
      const title = createSvgEl('text', {
        x: 12,
        y: 22,
        'font-size': 12,
        'font-weight': '700',
        'font-family': 'monospace',
        fill: '#0f172a',
      });
      title.textContent = this.scene.hud.title;
      hudG.appendChild(title);

      this.scene.hud.lines.slice(0, 3).forEach((line, idx) => {
        const lineEl = createSvgEl('text', {
          x: 12,
          y: 42 + idx * 15,
          'font-size': 11,
          'font-family': 'monospace',
          fill: '#475569',
        });
        lineEl.textContent = line;
        hudG.appendChild(lineEl);
      });
      hudLayer.appendChild(hudG);
    }

    svg.append(floorLayer, linksLayer, packetsLayer, entsLayer, overLayer, hudLayer);
    return svg;
  }

  private renderIsoNode(item: LayoutNode): SVGGElement {
    const g = createSvgEl('g', { 'data-node-id': item.node.id });
    const { x, y, z = 0 } = item.gridPos;

    if (item.node.kind === 'ring') {
      const ringPath = isoRingArcPath(item.gridPos, 1.5, 0, Math.PI * 2, 36, this.isoCfg);
      g.appendChild(
        createSvgEl('path', {
          d: ringPath,
          fill: 'none',
          stroke: '#0057d9',
          'stroke-width': 3,
        })
      );
    } else {
      const h = item.node.kind === 'db' ? 0.9 : 0.65;
      const topPts = [
        isoProject({ x: x - 0.5, y: y - 0.5, z: z + h }, this.isoCfg),
        isoProject({ x: x + 0.5, y: y - 0.5, z: z + h }, this.isoCfg),
        isoProject({ x: x + 0.5, y: y + 0.5, z: z + h }, this.isoCfg),
        isoProject({ x: x - 0.5, y: y + 0.5, z: z + h }, this.isoCfg),
      ];
      const leftPts = [
        isoProject({ x: x - 0.5, y: y + 0.5, z: z + h }, this.isoCfg),
        isoProject({ x: x + 0.5, y: y + 0.5, z: z + h }, this.isoCfg),
        isoProject({ x: x + 0.5, y: y + 0.5, z }, this.isoCfg),
        isoProject({ x: x - 0.5, y: y + 0.5, z }, this.isoCfg),
      ];
      const rightPts = [
        isoProject({ x: x + 0.5, y: y - 0.5, z: z + h }, this.isoCfg),
        isoProject({ x: x + 0.5, y: y + 0.5, z: z + h }, this.isoCfg),
        isoProject({ x: x + 0.5, y: y + 0.5, z }, this.isoCfg),
        isoProject({ x: x + 0.5, y: y - 0.5, z }, this.isoCfg),
      ];

      const isGhost = item.node.kind === 'ghost' || item.node.status === 'down';
      const strokeDash = isGhost ? '4 3' : 'none';
      const topFill = item.node.status === 'warn' ? '#fef3c7' : '#e2e8f0';

      g.appendChild(
        createSvgEl('polygon', {
          points: pointsAttr(leftPts),
          fill: '#cbd5e1',
          stroke: '#1e293b',
          'stroke-width': 1.5,
          'stroke-dasharray': strokeDash,
        })
      );
      g.appendChild(
        createSvgEl('polygon', {
          points: pointsAttr(rightPts),
          fill: '#94a3b8',
          stroke: '#1e293b',
          'stroke-width': 1.5,
          'stroke-dasharray': strokeDash,
        })
      );
      g.appendChild(
        createSvgEl('polygon', {
          points: pointsAttr(topPts),
          fill: topFill,
          stroke: '#1e293b',
          'stroke-width': 1.5,
          'stroke-dasharray': strokeDash,
        })
      );
    }

    const label = createSvgEl('text', {
      x: item.screenCenter.x,
      y: item.screenCenter.y + 34,
      'text-anchor': 'middle',
      'font-size': 11,
      'font-weight': '600',
      'font-family': 'monospace',
      fill: '#0f172a',
    });
    label.textContent = item.node.badge ? `${item.node.label} (${item.node.badge})` : item.node.label;
    g.appendChild(label);

    return g;
  }

  private buildSequenceSvg(): SVGSVGElement {
    const participants = this.scene.nodes;
    const colW = 170;
    const marginX = 70;
    const width = Math.max(480, marginX * 2 + Math.max(0, participants.length - 1) * colW);
    const rowStep = 56;
    const topY = 72;
    const height = Math.max(320, topY + this.scene.packets.length * rowStep + 60);

    const svg = createSvgEl('svg', {
      class: 'network-seq-svg',
      viewBox: `0 0 ${width} ${height}`,
      width: '100%',
      height: '100%',
      role: 'img',
      'aria-label': `${this.scene.title} sequence diagram`,
    });

    const defs = createSvgEl('defs');
    const marker = createSvgEl('marker', {
      id: 'seq-arrow',
      viewBox: '0 0 10 10',
      refX: 8,
      refY: 5,
      markerWidth: 6,
      markerHeight: 6,
      orient: 'auto-start-reverse',
    });
    marker.appendChild(createSvgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: 'context-stroke' }));
    defs.appendChild(marker);
    svg.appendChild(defs);

    const colX = new Map<string, number>();
    participants.forEach((node, idx) => {
      const x = marginX + idx * colW;
      colX.set(node.id, x);

      // Lifeline
      svg.appendChild(
        createSvgEl('line', {
          x1: x,
          y1: topY - 12,
          x2: x,
          y2: height - 24,
          stroke: '#94a3b8',
          'stroke-dasharray': '5 5',
          'stroke-width': 1.5,
        })
      );

      // Participant pill
      svg.appendChild(
        createSvgEl('rect', {
          x: x - 56,
          y: 16,
          width: 112,
          height: 30,
          rx: 5,
          fill: '#f1f5f9',
          stroke: '#0f172a',
          'stroke-width': 1.5,
        })
      );
      const txt = createSvgEl('text', {
        x,
        y: 35,
        'text-anchor': 'middle',
        'font-size': 11,
        'font-weight': '700',
        'font-family': 'monospace',
        fill: '#0f172a',
      });
      txt.textContent = node.label;
      svg.appendChild(txt);
    });

    // Time-sloped arrows per packet
    this.scene.packets.forEach((pkt, idx) => {
      const x1 = colX.get(pkt.from) ?? marginX;
      const x2 = colX.get(pkt.to) ?? marginX + colW;
      const y1 = topY + idx * rowStep + 14;
      const slopePx = 18;
      const y2 = y1 + slopePx;
      const color = PACKET_COLORS[pkt.kind];

      const g = createSvgEl('g', {
        'data-seq-packet': pkt.id,
        opacity: '0.2',
      });

      const endX = pkt.lost ? x1 + (x2 - x1) * 0.55 : x2;
      const endY = pkt.lost ? y1 + slopePx * 0.55 : y2;

      g.appendChild(
        createSvgEl('line', {
          x1,
          y1,
          x2: endX,
          y2: endY,
          stroke: color,
          'stroke-width': 2,
          'marker-end': pkt.lost ? '' : 'url(#seq-arrow)',
          'stroke-dasharray': pkt.lost ? '4 3' : 'none',
        })
      );

      if (pkt.lost) {
        const dropMark = createSvgEl('text', {
          x: endX,
          y: endY + 4,
          'text-anchor': 'middle',
          'font-size': 13,
          'font-weight': '700',
          fill: '#d93025',
        });
        dropMark.textContent = '×';
        g.appendChild(dropMark);
      }

      const labelText = pkt.encrypted ? `🔒 ${pkt.protocol}: ${pkt.label}` : `${pkt.protocol}: ${pkt.label}`;
      const lbl = createSvgEl('text', {
        x: (x1 + endX) / 2,
        y: (y1 + endY) / 2 - 7,
        'text-anchor': 'middle',
        'font-size': 11,
        'font-family': 'monospace',
        fill: '#0f172a',
      });
      lbl.textContent = labelText;
      g.appendChild(lbl);

      if (pkt.milestone) {
        g.appendChild(
          createSvgEl('rect', {
            x: x2 - 72,
            y: y2 + 6,
            width: 144,
            height: 18,
            rx: 9,
            fill: '#dcfce7',
            stroke: '#166534',
            'stroke-width': 1,
          })
        );
        const ms = createSvgEl('text', {
          x: x2,
          y: y2 + 18,
          'text-anchor': 'middle',
          'font-size': 10,
          'font-weight': '700',
          'font-family': 'monospace',
          fill: '#14532d',
        });
        ms.textContent = pkt.milestone;
        g.appendChild(ms);
      }

      svg.appendChild(g);
    });

    return svg;
  }

  private computeViewBox(bounds: Rect2D[]): Rect2D {
    if (bounds.length === 0) return { x: 0, y: 0, width: 960, height: 540 };
    const minX = Math.min(...bounds.map((b) => b.x)) - 90;
    const minY = Math.min(...bounds.map((b) => b.y)) - 90;
    const maxX = Math.max(...bounds.map((b) => b.x + b.width)) + 230;
    const maxY = Math.max(...bounds.map((b) => b.y + b.height)) + 100;
    return {
      x: Math.floor(minX),
      y: Math.floor(minY),
      width: Math.max(640, Math.ceil(maxX - minX)),
      height: Math.max(420, Math.ceil(maxY - minY)),
    };
  }

  private emitStepPackets(stepIndex: number): void {
    const stepPackets = this.scene.packets.filter((p) => p.stepIndex === stepIndex);
    for (const pkt of stepPackets) {
      if (this.reducedMotion) {
        this.markPacketShown(pkt);
        continue;
      }

      const polyline = this.edgePolylines.get(pkt.edgeId);
      if (!polyline || !this.packetLayer) {
        this.markPacketShown(pkt);
        continue;
      }

      const segmentLengths: number[] = [];
      let totalLength = 0;
      for (let i = 0; i < polyline.length - 1; i++) {
        const len = Math.hypot(polyline[i + 1].x - polyline[i].x, polyline[i + 1].y - polyline[i].y);
        segmentLengths.push(len);
        totalLength += len;
      }

      const node = createSvgEl('g', { 'data-flying-packet': pkt.id });
      node.appendChild(
        createSvgEl('circle', {
          r: 7,
          fill: PACKET_COLORS[pkt.kind],
          stroke: '#ffffff',
          'stroke-width': 2,
        })
      );
      this.packetLayer.appendChild(node);

      this.activeFlights.push({
        packet: pkt,
        polyline,
        segmentLengths,
        totalLength,
        elapsedMs: 0,
        durationMs: pkt.durationMs ?? 1200,
        node,
      });
    }
  }

  private markStepShownImmediately(stepIndex: number): void {
    const stepPackets = this.scene.packets.filter((p) => p.stepIndex === stepIndex);
    for (const pkt of stepPackets) {
      this.shownPacketIds.add(pkt.id);
    }
  }

  private markPacketShown(pkt: PacketEvent): void {
    if (!this.shownPacketIds.has(pkt.id)) {
      this.shownPacketIds.add(pkt.id);
      this.syncSequenceVisibility();
      this.callbacks.onPacketShown?.(pkt, this.shownPacketIds.size);
    }
  }

  private syncSequenceVisibility(): void {
    if (!this.seqSvg) return;
    const rows = this.seqSvg.querySelectorAll<SVGGElement>('[data-seq-packet]');
    rows.forEach((row) => {
      const id = row.getAttribute('data-seq-packet');
      row.setAttribute('opacity', id && this.shownPacketIds.has(id) ? '1' : '0.2');
    });
  }

  private clearFlights(): void {
    for (const flight of this.activeFlights) {
      flight.node.remove();
    }
    this.activeFlights = [];
  }

  private scheduleLoop(): void {
    if (this.rafId !== null) return;
    this.rafId = requestAnimationFrame((now) => this.tick(now));
  }

  private tick(now: number): void {
    this.rafId = null;
    const dt = Math.min(64, Math.max(0, now - this.lastTickMs));
    this.lastTickMs = now;

    const remaining: ActiveFlight[] = [];
    for (const flight of this.activeFlights) {
      flight.elapsedMs += dt * this.speed;
      const rawT = Math.min(1, flight.elapsedMs / flight.durationMs);
      const maxT = flight.packet.lost ? 0.55 : 1;
      const clampedT = Math.min(maxT, rawT);
      const pos = samplePolyline(flight.polyline, flight.segmentLengths, flight.totalLength, clampedT);

      flight.node.setAttribute('transform', `translate(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)})`);
      if (flight.packet.lost && rawT >= 0.55) {
        flight.node.setAttribute('opacity', String(Math.max(0, 1 - (rawT - 0.55) / 0.45)));
      }

      if (rawT < 1) {
        remaining.push(flight);
      } else {
        flight.node.remove();
        this.markPacketShown(flight.packet);
      }
    }

    this.activeFlights = remaining;

    if (this.isPlaying && this.activeFlights.length === 0) {
      if (this.currentStep + 1 < this.maxStepCount()) {
        this.currentStep += 1;
        this.emitStepPackets(this.currentStep);
        this.callbacks.onPlaybackChange?.(true, this.currentStep);
      } else {
        this.currentStep += 1;
        this.pause();
        return;
      }
    }

    if (this.activeFlights.length > 0 || this.isPlaying) {
      this.scheduleLoop();
    }
  }
}
