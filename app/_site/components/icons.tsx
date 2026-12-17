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

/** HarvestValue's mark: two bars and a crossbar on a leaf-green tile. */
export function HvMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#2A6B3F" />
      <rect x="13" y="11" width="6" height="26" rx="1.5" fill="#fff" />
      <rect x="29" y="11" width="6" height="26" rx="1.5" fill="#fff" />
      <rect x="19" y="19.4" width="10" height="3.2" fill="#fff" />
      <rect x="19" y="25.4" width="10" height="3.2" fill="#fff" />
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

export function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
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
