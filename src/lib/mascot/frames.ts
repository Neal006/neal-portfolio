import sprite from "./sprite.json";

/* Original pixel-art mascot: a mini Neal (hair, round glasses, cream suit, black shirt). One character per pixel. */
export const PALETTE: Record<string, string> = {
  o: "#f3eee4", // outline, so dark hair reads on the dark screen
  k: "#1b1411",
  K: "#4a3728",
  s: "#bd7d55",
  S: "#9a5f3c",
  g: "#22272c",
  l: "#bfe0d4",
  w: "#ffffff",
  m: "#6e2f27",
  j: "#e6decf",
  J: "#bdb39f",
  t: "#15151c",
  p: "#d6cdbb",
  P: "#ada38f",
  b: "#4a3324",
};

export type FrameName = "idle" | "blink" | "walkA" | "walkB" | "wave";

type Grid = string[][];
const grid = (rows: string[]): Grid => rows.map((row) => row.split(""));

/** Right arm raised with the thumb, index and little finger out. */
function raiseArm(g: Grid): Grid {
  for (let y = 18; y <= 25; y++) for (const x of [19, 20]) g[y][x] = ".";
  const paint = (c: string, xs: number[], ys: number[]) => {
    for (const y of ys) for (const x of xs) g[y][x] = c;
  };
  paint("j", [19], [15, 16, 17, 18, 19]);
  paint("J", [20], [15, 16, 17, 18, 19]);
  paint("j", [20], [13, 14, 15]);
  paint("J", [21], [13, 14, 15]);
  paint("s", [20, 21, 22], [11, 12]); // palm
  paint("s", [19], [11]); // thumb
  paint("s", [20, 22], [9, 10]); // index and little finger
  return g;
}

/** Adds a 1px outline around the figure (and a 1px margin for it). */
function outline(g: Grid): string[] {
  const h = g.length + 2;
  const w = g[0].length + 2;
  const at = (x: number, y: number) => g[y - 1]?.[x - 1] ?? ".";
  return Array.from({ length: h }, (_, y) =>
    Array.from({ length: w }, (_, x) => {
      if (at(x, y) !== ".") return at(x, y);
      return [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].some((c) => c !== ".") ? "o" : ".";
    }).join(""),
  );
}

function compose(name: FrameName): string[] {
  const head = [...sprite.head];
  if (name === "blink") head[sprite.blinkRow[0] as number] = sprite.blinkRow[1] as string;
  const legs = name === "walkA" ? sprite.walkA : name === "walkB" ? sprite.walkB : sprite.stand;
  const g = grid([...head, ...sprite.torso, ...legs]);
  return outline(name === "wave" ? raiseArm(g) : g);
}

export const FRAMES: Record<FrameName, string[]> = {
  idle: compose("idle"),
  blink: compose("blink"),
  walkA: compose("walkA"),
  walkB: compose("walkB"),
  wave: compose("wave"),
};

/** One SVG path per colour, merging horizontal runs of pixels. */
export function toPaths(rows: string[]): { fill: string; d: string }[] {
  const d = new Map<string, string>();
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      const c = row[x];
      let n = 1;
      while (row[x + n] === c) n++;
      if (c !== ".") d.set(c, (d.get(c) ?? "") + `M${x} ${y}h${n}v1h-${n}z`);
      x += n;
    }
  });
  return [...d].map(([c, path]) => ({ fill: PALETTE[c], d: path }));
}
