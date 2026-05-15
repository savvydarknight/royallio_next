"use client";

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#04080F" />
      <polygon points="16,3 29,10 29,22 16,29 3,22 3,10" fill="none" stroke="#00D4AA" strokeWidth="1.2" />
      <polygon points="16,3 29,10 16,17 3,10" fill="rgba(0,212,170,0.09)" />
      <line x1="3" y1="10" x2="16" y2="17" stroke="#00D4AA" strokeWidth="1.2" />
      <line x1="29" y1="10" x2="16" y2="17" stroke="rgba(0,212,170,0.4)" strokeWidth="1.2" />
      <line x1="16" y1="17" x2="16" y2="29" stroke="#00D4AA" strokeWidth="1.2" />
      <circle cx="16" cy="3" r="1.8" fill="#00D4AA" />
      <circle cx="3" cy="10" r="1.3" fill="#00D4AA" opacity="0.45" />
      <circle cx="29" cy="10" r="1.3" fill="#00D4AA" opacity="0.45" />
    </svg>
  );
}

export function Logo({ size = 32 }: { size?: number }) {
  return (
    <a href="/" className="flex items-center gap-[10px] flex-shrink-0 group">
      <LogoMark size={size} />
      <div className="flex flex-col leading-none">
        <span
          className="font-display font-700 tracking-tight"
          style={{
            fontFamily: "var(--font-clash)",
            fontSize: "1.28rem",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            color: "var(--bone)",
          }}
        >
          Royallio
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.5rem",
            fontWeight: 500,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--bone-3)",
            marginTop: "2px",
          }}
        >
          Financial Intelligence
        </span>
      </div>
    </a>
  );
}
