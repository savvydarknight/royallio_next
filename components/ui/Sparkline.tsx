interface SparklineProps {
  up?: boolean;
  width?: number;
  height?: number;
  className?: string;
}

function generatePath(up: boolean, w: number, h: number): { line: string; fill: string } {
  // Deterministic points using sine — SSR safe, no randomness
  const n = 16;
  const pad = 2;
  const pts: { x: number; y: number }[] = [];

  for (let i = 0; i < n; i++) {
    const noise = Math.sin(i * 2.7 + (up ? 0.3 : 1.1)) * 5;
    const trend = (up ? 1 : -1) * (i / (n - 1)) * 18;
    const raw = 50 + trend + noise;
    const clamped = Math.max(5, Math.min(95, raw));
    pts.push({
      x: pad + (i / (n - 1)) * (w - pad * 2),
      y: pad + (h - pad * 2) * (1 - (clamped - 5) / 90),
    });
  }

  let line = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const cx = (pts[i - 1].x + pts[i].x) / 2;
    line += ` C ${cx} ${pts[i - 1].y} ${cx} ${pts[i].y} ${pts[i].x} ${pts[i].y}`;
  }

  const last = pts[pts.length - 1];
  const fill = `${line} L ${last.x} ${h} L ${pts[0].x} ${h} Z`;

  return { line, fill };
}

export function Sparkline({ up = true, width = 72, height = 34, className = "" }: SparklineProps) {
  const { line, fill } = generatePath(up, width, height);
  const color = up ? "#00D4AA" : "#FF4757";
  const gradId = `sg-${up ? "u" : "d"}-${width}`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fill} fill={`url(#${gradId})`} />
      <path d={line} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle
        cx={2 + (width - 4)}
        cy={generatePath(up, width, height).line.match(/[\d.]+/g)!.slice(-2)[1]}
        r="2.5"
        fill={color}
      />
    </svg>
  );
}

// Simpler version that just draws clean deterministic curves
export function SparklineSVG({
  up = true,
  width = 72,
  height = 34,
}: {
  up?: boolean;
  width?: number;
  height?: number;
}) {
  const color = up ? "#00D4AA" : "#FF4757";

  // Pre-computed curves — up trend and down trend
  const upPath = `M2 ${height - 6} C12 ${height - 8} 16 ${height - 14} 22 ${height - 18} C28 ${height - 22} 32 ${height - 18} 38 ${height - 22} C44 ${height - 26} 48 ${height - 24} 54 ${height - 28} C60 ${height - 32} 64 ${height - 30} ${width - 2} ${height - height + 3}`;
  const dnPath = `M2 3 C12 5 16 10 22 14 C28 18 32 14 38 18 C44 22 48 20 54 24 C60 28 64 26 ${width - 2} ${height - 4}`;
  const path = up ? upPath : dnPath;
  const fillPath = `${path} L ${width - 2} ${height} L 2 ${height} Z`;
  const gradId = `spk-${up ? "u" : "d"}-${width}-${height}`;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fillPath} fill={`url(#${gradId})`} />
      <path d={path} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx={width - 2} cy={up ? height - height + 3 : height - 4} r="2.5" fill={color} />
    </svg>
  );
}
