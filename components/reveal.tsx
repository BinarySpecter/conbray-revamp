import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Kept for API compatibility; scroll-triggered reveals are intentionally disabled. */
  delay?: number;
  y?: number;
  amount?: number;
  as?: "div" | "section" | "li" | "article" | "span" | "p";
};

/**
 * Static section wrapper.
 *
 * Earlier versions started every section at opacity: 0 and waited for an
 * IntersectionObserver before fading it in. On phones, fast momentum scroll
 * (and Safari delaying observer callbacks) left whole blocks blank until the
 * scroll settled, then everything animated in at once. Content is now always
 * rendered visible; above-the-fold motion lives in CSS keyframes and
 * interaction-driven motion (CLICK deck, video, process thread).
 */
export function Reveal({ children, className = "", as = "div" }: RevealProps) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}
