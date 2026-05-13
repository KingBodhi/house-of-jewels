import type { SVGProps } from 'react';

export function CrestMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M60 18 C 35 38, 28 65, 60 90 C 92 65, 85 38, 60 18 Z" />
      <path d="M60 26 C 42 42, 38 62, 60 80 C 82 62, 78 42, 60 26 Z" />
      <path d="M60 34 C 48 46, 46 60, 60 70 C 74 60, 72 46, 60 34 Z" />
      <ellipse cx="60" cy="56" rx="4" ry="7" fill="currentColor" stroke="none" />

      <path d="M40 28 Q 28 18, 18 22 Q 24 30, 38 32" />
      <path d="M80 28 Q 92 18, 102 22 Q 96 30, 82 32" />

      <path d="M48 20 Q 42 10, 36 8 Q 38 16, 46 22" />
      <path d="M72 20 Q 78 10, 84 8 Q 82 16, 74 22" />

      <path d="M60 90 L 60 116" strokeWidth="0.6" />
      <path d="M50 96 Q 60 104, 70 96" strokeWidth="0.6" />
      <path d="M48 104 Q 60 112, 72 104" strokeWidth="0.6" />
      <path d="M46 112 Q 60 120, 74 112" strokeWidth="0.6" />

      <path d="M60 122 L 60 128" strokeWidth="0.6" />
      <circle cx="60" cy="132" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
