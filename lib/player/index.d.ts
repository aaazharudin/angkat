export class ExercisePlayer {
  constructor(canvas: HTMLCanvasElement, options: { data: string; onFrame?: (frame: number) => void });
  library: { meta: { gear: Record<string, string>; sh: Record<string, number | string> } | null; onBytes: ((n: number) => void) | null };
  request: AbortController | null;
  speed: number;
  readonly frames: number;
  load(id: string, sex: string, opacity?: number[]): Promise<boolean>;
  play(): void;
  pause(): void;
  seek(frame: number): void;
  select(muscle: number): void;
  compare(mistake: { id: string; region: string } | null, wrong?: boolean): void;
  setColors(accent: string, background: string | null): void;
}
