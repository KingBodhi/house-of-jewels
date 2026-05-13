import type { SVGProps } from 'react';

export function EyeOfFeather({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 60 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M30 6 C 12 18, 6 38, 30 58 C 54 38, 48 18, 30 6 Z" />
      <path d="M30 14 C 18 24, 14 38, 30 50 C 46 38, 42 24, 30 14 Z" />
      <path d="M30 22 C 22 30, 20 38, 30 44 C 40 38, 38 30, 30 22 Z" />
      <ellipse cx="30" cy="35" rx="3" ry="5" fill="currentColor" stroke="none" />
      <path d="M30 58 L 30 76" strokeWidth="0.5" />
      <path d="M27 64 Q 30 68, 33 64" strokeWidth="0.5" />
      <path d="M26 70 Q 30 74, 34 70" strokeWidth="0.5" />
    </svg>
  );
}

export function EyeOfFeatherPattern({
  id = 'eye-feather-pattern',
  className,
  ...props
}: SVGProps<SVGSVGElement> & { id?: string }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <pattern
          id={id}
          x="0"
          y="0"
          width="80"
          height="100"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(0)"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.5"
          >
            <path d="M40 8 C 22 20, 16 40, 40 60 C 64 40, 58 20, 40 8 Z" />
            <path d="M40 16 C 28 26, 24 40, 40 52 C 56 40, 52 26, 40 16 Z" />
            <path d="M40 24 C 32 32, 30 40, 40 46 C 50 40, 48 32, 40 24 Z" />
            <ellipse cx="40" cy="37" rx="2.5" ry="4" fill="currentColor" stroke="none" />
          </g>
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
            opacity="0.3"
          >
            <path d="M0 58 C -18 70, -24 90, 0 100" />
            <path d="M80 58 C 62 70, 56 90, 80 100" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
