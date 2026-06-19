import type { IconProps } from "./icon.types";

export function DatabaseIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      {...props}
    >
      <ellipse cx="12" cy="5" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M4.5 5v7c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V5m-15 7v7c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-7"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}
