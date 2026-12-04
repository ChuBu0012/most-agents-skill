/**
 * Starter Template: DC/RC LED + Resistor Circuit Solver, Current Bead Flow & Multi-View Sync
 * Zero-dependency pure TypeScript module — compatible with Vanilla TS, React, or Three.js.
 *
 * ออกแบบใหม่ทั้งหมดเพื่อเป็นต้นแบบสำหรับ:
 * 1. Shared partId state ระหว่าง Solver ↔ 2D SVG Schematic ↔ 3D Stage
 * 2. Transient RC solver (exact exponential step + dt clamping + LED burn guard)
 * 3. Current flow bead driver แบบ phase accumulation บนเส้นทาง SVG และ Three.js InstancedMesh
 * 4. Optional Web Audio API tone feedback พร้อม visibilitychange auto-mute
 */

// ---------------------------------------------------------------------------
// 1. Shared Part Registry & Circuit State Types
// ---------------------------------------------------------------------------

export type PartId = 'supply' | 'switch' | 'resistor' | 'led' | 'capacitor';

export type LedColor = 'red' | 'amber' | 'green' | 'blue';

export interface CircuitParams {
  powerOn: boolean;
  supplyVolts: number;       // เช่น 5 V หรือ 9 V
  resistanceOhms: number;    // เช่น 220, 470, 1000 Ω
  capacitanceUf: number;     // 0 = วงจร DC ล้วน, > 0 = ต่อ C ขนาน LED เพื่อหน่วงเวลา
  ledColor: LedColor;
  reducedMotion: boolean;
}

export interface CircuitTelemetry {
  timeSec: number;
  nodeVolts: number;         // แรงดันที่โหนดหลังตัวต้านทาน (คร่อม LED / C)
  resistorCurrentMa: number; // กระแสไหลผ่านตัวต้านทาน (mA)
  ledCurrentMa: number;      // กระแสไหลผ่าน LED (mA)
  ledBrightness: number;     // 0..1 normalized brightness
  burned: boolean;           // true เมื่อกระแสเกินพิกัด ledMaxMa
  selectedPart: PartId | null;
  flowPace: number;          // ความเร็วเม็ดกระแสที่ normalize แล้ว
}

export interface CircuitHistoryPoint {
  t: number;
  v: number;
  iMa: number;
}

const LED_SPECS: Record<LedColor, { vf: number; maxMa: number; hex: string }> = {
  red: { vf: 1.9, maxMa: 30, hex: '#ef4444' },
  amber: { vf: 2.1, maxMa: 30, hex: '#f59e0b' },
  green: { vf: 2.2, maxMa: 25, hex: '#22c55e' },
  blue: { vf: 3.1, maxMa: 25, hex: '#3b82f6' },
};

// ---------------------------------------------------------------------------
// 2. DC / RC Transient Solver with dt Clamping & Burn Guard
// ---------------------------------------------------------------------------

export class LedCircuitSimulation {
  public params: CircuitParams;
  public telemetry: CircuitTelemetry;
  public readonly history: CircuitHistoryPoint[] = [];

  private readonly maxHistoryPoints = 240;
  private capVolts = 0;

  constructor(initial?: Partial<CircuitParams>) {
    this.params = {
      powerOn: true,
      supplyVolts: 5,
      resistanceOhms: 220,
      capacitanceUf: 0,
      ledColor: 'red',
      reducedMotion: false,
      ...initial,
    };

    this.telemetry = {
      timeSec: 0,
      nodeVolts: 0,
      resistorCurrentMa: 0,
      ledCurrentMa: 0,
      ledBrightness: 0,
      burned: false,
      selectedPart: null,
      flowPace: 0,
    };

    this.step(0);
  }

  public updateParams(patch: Partial<CircuitParams>): void {
    this.params = { ...this.params, ...patch };
    if (patch.powerOn === false && this.params.capacitanceUf === 0) {
      this.capVolts = 0;
    }
  }

  public reset(): void {
    this.capVolts = 0;
    this.telemetry.burned = false;
    this.telemetry.timeSec = 0;
    this.history.length = 0;
    this.step(0);
  }

  public selectPart(partId: PartId | null): void {
    this.telemetry.selectedPart = partId;
  }

  /**
   * อัปเดตสถานะวงจร 1 เฟรม (clamp dt <= 0.05s เพื่อความเสถียรของ RC transient)
   */
  public step(rawDtSec: number): CircuitTelemetry {
    const dt = Math.min(Math.max(rawDtSec, 0), 0.05);
    const { powerOn, supplyVolts, resistanceOhms, capacitanceUf, ledColor } = this.params;
    const spec = LED_SPECS[ledColor];
    const safeR = Math.max(resistanceOhms, 1);

    let nodeV = 0;
    let resistorMa = 0;
    let ledMa = 0;

    if (capacitanceUf > 0) {
      // โมเดล RC + แรงดันแคลมป์คร่อม LED แบบ piecewise
      const cFarads = capacitanceUf * 1e-6;
      const tau = safeR * cFarads;
      const targetV = powerOn ? supplyVolts : 0;

      if (dt > 0) {
        const decay = Math.exp(-dt / Math.max(tau, 1e-5));
        this.capVolts = targetV + (this.capVolts - targetV) * decay;
      }

      // ถ้าไม่ขาดและแรงดันเกิน Vf ตัว LED จะช่วยหน่วง/ดึงกระแสตามส่วนต่าง
      if (!this.telemetry.burned && this.capVolts > spec.vf) {
        const excessV = this.capVolts - spec.vf;
        ledMa = (excessV / safeR) * 1000;
        nodeV = spec.vf + Math.min(excessV * 0.25, 0.4);
      } else {
        nodeV = this.capVolts;
      }

      resistorMa = powerOn ? ((supplyVolts - nodeV) / safeR) * 1000 : 0;
    } else {
      // วงจร DC ล้วน: Switch + Resistor + LED
      if (powerOn && !this.telemetry.burned && supplyVolts > spec.vf) {
        ledMa = ((supplyVolts - spec.vf) / safeR) * 1000;
        resistorMa = ledMa;
        nodeV = spec.vf;
      } else if (powerOn && this.telemetry.burned) {
        // LED ขาดเป็นวงจรเปิด -> กระแสเป็น 0
        ledMa = 0;
        resistorMa = 0;
        nodeV = supplyVolts;
      }
    }

    if (ledMa > spec.maxMa) {
      this.telemetry.burned = true;
      ledMa = 0;
      resistorMa = 0;
    }

    const brightness = this.telemetry.burned
      ? 0
      : Math.min(1, Math.max(0, ledMa / 20));

    this.telemetry.timeSec += dt;
    this.telemetry.nodeVolts = nodeV;
    this.telemetry.resistorCurrentMa = resistorMa;
    this.telemetry.ledCurrentMa = ledMa;
    this.telemetry.ledBrightness = brightness;
    this.telemetry.flowPace = Math.min(2.5, Math.max(0, resistorMa / 25));

    if (dt > 0) {
      this.history.push({
        t: this.telemetry.timeSec,
        v: nodeV,
        iMa: resistorMa,
      });
      if (this.history.length > this.maxHistoryPoints) {
        this.history.shift();
      }
    }

    return this.telemetry;
  }
}

// ---------------------------------------------------------------------------
// 3. Path Sampler & Bead Flow Driver (2D SVG & 3D InstancedMesh Compatible)
// ---------------------------------------------------------------------------

export interface Vec3Point {
  x: number;
  y: number;
  z: number;
}

export interface PathSample {
  point: Vec3Point;
  tangent: Vec3Point;
}

/**
 * สุ่มตำแหน่งและเวกเตอร์ทิศทางตามความยาวสะสม u ∈ [0, 1] บนเส้นทาง Polyline
 */
export function samplePolyline(points: readonly Vec3Point[], u: number): PathSample {
  if (points.length === 0) {
    return { point: { x: 0, y: 0, z: 0 }, tangent: { x: 1, y: 0, z: 0 } };
  }
  if (points.length === 1) {
    return { point: { ...points[0] }, tangent: { x: 1, y: 0, z: 0 } };
  }

  const clampedU = ((u % 1) + 1) % 1;
  const segLengths: number[] = [];
  let totalLength = 0;

  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
    segLengths.push(len);
    totalLength += len;
  }

  if (totalLength === 0) {
    return { point: { ...points[0] }, tangent: { x: 1, y: 0, z: 0 } };
  }

  const targetDist = clampedU * totalLength;
  let acc = 0;

  for (let i = 0; i < segLengths.length; i++) {
    const len = segLengths[i];
    if (acc + len >= targetDist || i === segLengths.length - 1) {
      const localT = len > 0 ? (targetDist - acc) / len : 0;
      const a = points[i];
      const b = points[i + 1];
      const invLen = len > 0 ? 1 / len : 0;

      return {
        point: {
          x: a.x + (b.x - a.x) * localT,
          y: a.y + (b.y - a.y) * localT,
          z: a.z + (b.z - a.z) * localT,
        },
        tangent: {
          x: (b.x - a.x) * invLen,
          y: (b.y - a.y) * invLen,
          z: (b.z - a.z) * invLen,
        },
      };
    }
    acc += len;
  }

  return { point: { ...points[0] }, tangent: { x: 1, y: 0, z: 0 } };
}

export class CurrentBeadTrack {
  public readonly path: readonly Vec3Point[];
  public readonly beadCount: number;
  private phase = 0;

  constructor(path: readonly Vec3Point[], beadCount = 12) {
    this.path = path;
    this.beadCount = beadCount;
  }

  /**
   * สะสม phase ด้วย dt (ไม่คูณเวลาตรงๆ เพื่อกันเม็ดกระแสกระโดดเมื่อปรับค่า R)
   */
  public advance(flowPace: number, dtSec: number, reducedMotion: boolean): number[] {
    if (!reducedMotion && flowPace > 0.001) {
      this.phase = (this.phase + flowPace * dtSec * 0.45) % 1;
    }

    const positions: number[] = [];
    for (let i = 0; i < this.beadCount; i++) {
      positions.push((this.phase + i / this.beadCount) % 1);
    }
    return positions;
  }
}

// ---------------------------------------------------------------------------
// 4. Multi-View Sync Adapters (2D SVG + Three.js InstancedMesh Structural Hook)
// ---------------------------------------------------------------------------

/**
 * ซิงค์ค่าจาก Simulation ไปยัง SVG Schematic ที่มี data-part และ .bead-dot
 */
export function syncSvgSchematic(
  svgRoot: SVGSVGElement,
  sim: LedCircuitSimulation,
  track: CurrentBeadTrack,
  beadUnits: readonly number[]
): void {
  const { telemetry, params } = sim;
  const ledSpec = LED_SPECS[params.ledColor];

  // 1) ซิงค์สถานะเลือกชิ้นส่วน & สถานะขาด (burned)
  const partNodes = svgRoot.querySelectorAll<SVGGElement>('[data-part]');
  partNodes.forEach((node) => {
    const id = node.dataset.part as PartId | undefined;
    node.classList.toggle('is-selected', id === telemetry.selectedPart);
    node.classList.toggle('is-open', id === 'switch' && !params.powerOn);
    node.classList.toggle('is-burned', id === 'led' && telemetry.burned);
  });

  // 2) อัปเดตแสง LED บน SVG
  const ledGlow = svgRoot.querySelector<SVGElement>('[data-led-glow]');
  if (ledGlow) {
    ledGlow.style.opacity = telemetry.ledBrightness.toFixed(3);
    ledGlow.style.fill = ledSpec.hex;
  }

  // 3) อัปเดตป้ายตัวเลขสดบน Schematic
  const currentReadout = svgRoot.querySelector<SVGTextElement>('[data-readout="current"]');
  if (currentReadout) {
    currentReadout.textContent = telemetry.burned
      ? 'BURNED (OPEN)'
      : `${telemetry.resistorCurrentMa.toFixed(1)} mA`;
  }

  const voltageReadout = svgRoot.querySelector<SVGTextElement>('[data-readout="node-v"]');
  if (voltageReadout) {
    voltageReadout.textContent = `${telemetry.nodeVolts.toFixed(2)} V`;
  }

  // 4) ขับตำแหน่งเม็ดกระแส <circle class="bead-dot"> ตามเส้นทาง 2D (x, y)
  const beadCircles = svgRoot.querySelectorAll<SVGCircleElement>('.bead-dot');
  const active = !telemetry.burned && telemetry.flowPace > 0.01;

  beadCircles.forEach((circle, idx) => {
    const u = beadUnits[idx];
    if (u === undefined || !active) {
      circle.setAttribute('visibility', 'hidden');
      return;
    }
    const { point } = samplePolyline(track.path, u);
    circle.setAttribute('visibility', 'visible');
    circle.setAttribute('cx', point.x.toFixed(1));
    circle.setAttribute('cy', point.y.toFixed(1));
  });
}

/**
 * Structural interface สำหรับ Three.js InstancedMesh (ไม่ต้อง import 'three' ในไฟล์ template)
 */
export interface InstancedMeshLike {
  count: number;
  instanceMatrix: { needsUpdate: boolean };
  setMatrixAt(index: number, matrixElements: { elements: Float32Array }): void;
}

/**
 * คำนวณ 4x4 Translation+Scale matrix (column-major) และส่งเข้า Three.js InstancedMesh
 */
export function syncThreeInstancedBeads(
  mesh: InstancedMeshLike,
  track: CurrentBeadTrack,
  beadUnits: readonly number[],
  active: boolean,
  beadRadius = 0.06
): void {
  const count = Math.min(mesh.count, beadUnits.length);
  const scale = active ? beadRadius : 0;
  const mat = new Float32Array(16);

  for (let i = 0; i < count; i++) {
    const { point } = samplePolyline(track.path, beadUnits[i]);
    mat.fill(0);
    mat[0] = scale;
    mat[5] = scale;
    mat[10] = scale;
    mat[12] = point.x;
    mat[13] = point.y;
    mat[14] = point.z;
    mat[15] = 1;
    mesh.setMatrixAt(i, { elements: mat });
  }

  mesh.instanceMatrix.needsUpdate = true;
}

// ---------------------------------------------------------------------------
// 5. Optional Web Audio API Tone & Fault Alert Feedback
// ---------------------------------------------------------------------------

export function createCircuitAudioFeedback(): {
  unlockAndPlay: (freqHz: number, gainLevel?: number) => void;
  mute: () => void;
  dispose: () => void;
} {
  let ctx: AudioContext | null = null;
  let osc: OscillatorNode | null = null;
  let gain: GainNode | null = null;

  const mute = (): void => {
    if (ctx && gain) {
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
    }
  };

  const onVisibilityChange = (): void => {
    if (document.hidden) mute();
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', onVisibilityChange);
  }

  const unlockAndPlay = (freqHz: number, gainLevel = 0.06): void => {
    if (typeof window === 'undefined') return;

    if (!ctx) {
      const AudioCtor = window.AudioContext;
      if (!AudioCtor) return;
      ctx = new AudioCtor();
      osc = ctx.createOscillator();
      gain = ctx.createGain();
      osc.type = 'square';
      gain.gain.value = 0;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
    }

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    if (osc && gain) {
      osc.frequency.setTargetAtTime(freqHz, ctx.currentTime, 0.01);
      gain.gain.setTargetAtTime(gainLevel, ctx.currentTime, 0.015);
    }
  };

  const dispose = (): void => {
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    }
    osc?.stop();
    void ctx?.close();
    ctx = null;
    osc = null;
    gain = null;
  };

  return { unlockAndPlay, mute, dispose };
}
