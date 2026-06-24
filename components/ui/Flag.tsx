// Shared country badge — single source of truth.
// Replaces flag emoji (🇰🇪 etc.), which render as plain "KE" letters on
// some Android/keyboard combos, with a crisp, theme-consistent badge.

const COUNTRY_COLORS: Record<string, { bg: string; fg: string }> = {
  KE: { bg: "#00853F", fg: "#EDE8DC" }, // Kenya
  ZA: { bg: "#007A4D", fg: "#EDE8DC" }, // South Africa
  EG: { bg: "#C09300", fg: "#04080F" }, // Egypt
  NG: { bg: "#008751", fg: "#EDE8DC" }, // Nigeria
  GH: { bg: "#CE1126", fg: "#EDE8DC" }, // Ghana
  MA: { bg: "#C1272D", fg: "#EDE8DC" }, // Morocco
  GB: { bg: "#00247D", fg: "#EDE8DC" }, // UK
  US: { bg: "#3C3B6E", fg: "#EDE8DC" }, // USA
  JP: { bg: "#BC002D", fg: "#EDE8DC" }, // Japan
  DE: { bg: "#FFCE00", fg: "#04080F" }, // Germany
  CN: { bg: "#DE2910", fg: "#EDE8DC" }, // China
  CD: { bg: "#007FFF", fg: "#EDE8DC" }, // DR Congo
  SN: { bg: "#00853F", fg: "#EDE8DC" }, // Senegal
  ET: { bg: "#078930", fg: "#EDE8DC" }, // Ethiopia
  TZ: { bg: "#1EB53A", fg: "#04080F" }, // Tanzania
  CI: { bg: "#FF8200", fg: "#04080F" }, // Côte d'Ivoire
  UG: { bg: "#FCDC04", fg: "#04080F" }, // Uganda
  ZW: { bg: "#FFD200", fg: "#04080F" }, // Zimbabwe
  BW: { bg: "#75AADB", fg: "#04080F" }, // Botswana
  ZM: { bg: "#198A00", fg: "#EDE8DC" }, // Zambia
  CH: { bg: "#D52B1E", fg: "#EDE8DC" }, // Switzerland
  FR: { bg: "#0055A4", fg: "#EDE8DC" }, // France
  HK: { bg: "#DE2910", fg: "#EDE8DC" }, // Hong Kong
  IN: { bg: "#FF9933", fg: "#04080F" }, // India
};

const DEFAULT_COLOR = { bg: "var(--ink-5)", fg: "var(--bone-2)" };

export function Flag({
  code,
  size = 20,
  style,
}: {
  code: string;
  size?: number;
  style?: React.CSSProperties;
}) {
  const c = COUNTRY_COLORS[code.toUpperCase()] || DEFAULT_COLOR;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size * 0.72,
        borderRadius: 3,
        background: c.bg,
        color: c.fg,
        fontFamily: "var(--font-mono)",
        fontSize: size * 0.34,
        fontWeight: 700,
        letterSpacing: "0.02em",
        flexShrink: 0,
        ...style,
      }}
    >
      {code.toUpperCase()}
    </span>
  );
}
