import type { IconProps } from "./icon.types";

export function GitIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      {...props}
    >
      <path
        d="m11.1 3.4-7.7 7.7a1.3 1.3 0 0 0 0 1.8l7.7 7.7a1.3 1.3 0 0 0 1.8 0l7.7-7.7a1.3 1.3 0 0 0 0-1.8l-7.7-7.7a1.3 1.3 0 0 0-1.8 0Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
      <path
        d="m8.5 7.5 7 7M8.5 7.5h4.2M15.5 14.5v2.8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
      <circle cx="8.5" cy="7.5" r="1.4" fill="var(--card)" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="15.5" cy="14.5" r="1.4" fill="var(--card)" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="15.5" cy="17.5" r="1.4" fill="var(--card)" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
