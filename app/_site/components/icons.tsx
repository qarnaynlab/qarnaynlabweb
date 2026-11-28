import type { CSSProperties, ReactNode } from "react";

/** The Split Q: two halves of the ring, cut on the diagonal. Pair with the proof dot. */
export const Q_PATH =
  "M173.73 185.04A90 90 0 0 1 46.96 58.27L76.88 88.19A48 48 0 0 0 143.81 155.12ZM58.27 46.96A90 90 0 0 1 185.04 173.73L155.12 143.81A48 48 0 0 0 88.19 76.88Z";

export function SplitQ({ ink = "#1E1A16", dot = "#1E8C8A", style, className }: { ink?: string; dot?: string; style?: CSSProperties; className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" style={style} className={className}>
      <path className="q-halves" d={Q_PATH} fill={ink} />
      <circle cx="200.85" cy="200.85" r="26" fill={dot} />
    </svg>
  );
}

/** SmartVerify's shield, as on its app icon. `gradientId` must be unique on the page when `gradient` is set. */
export function SvShield({ className, gradientId }: { className?: string; gradientId?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      {gradientId && (
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#566A4C" />
            <stop offset="1" stopColor="#34452B" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M50 6.5L86 20.5v27.5c0 22-14.5 37.5-36 45.5C28.5 85.5 14 70 14 48V20.5z"
        fill={gradientId ? `url(#${gradientId})` : "#455A3B"}
        stroke="#7D8F74"
        strokeWidth="2.2"
      />
      <path d="M33.5 52.5L45 63.5 69.5 37" fill="none" stroke="#fff" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="72" cy="26.5" r="7" fill="#F2A833" />
    </svg>
  );
}

/** A 24×24 line icon; its stroke comes from the parent's CSS. */
export function LineIcon({ children }: { children: ReactNode }) {
  return <svg viewBox="0 0 24 24">{children}</svg>;
}

export function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.92 1.3-1.92 2.63V21h-4z" />
    </svg>
  );
}

export function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77zm-1.08 16.2h1.7L7.4 4.73H5.58z" />
    </svg>
  );
}

/** A link that opens in a new tab and says so to screen readers. */
export function ExternalLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener">
      {children}
      <span className="sr"> (opens in a new tab)</span>
    </a>
  );
}
