interface HandUnderlineProps {
  /** "load": desenha ao carregar; "reveal": desenha quando o bloco aparece. */
  trigger?: "load" | "reveal";
  className?: string;
}

/** Traço irregular, como um sublinhado feito à caneta. */
export function HandUnderline({
  trigger = "load",
  className = "",
}: HandUnderlineProps) {
  return (
    <svg
      aria-hidden="true"
      className={`hand-underline--${trigger} pointer-events-none absolute -bottom-[0.12em] left-0 h-[0.28em] w-full text-primary ${className}`}
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 300 16"
    >
      <path
        d="M3 11.5C46 6.8 92 4.6 139 5.4c44 .8 86 3 128 1.6 10-.3 20-1 30-2"
        pathLength={1}
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.6"
      />
    </svg>
  );
}
