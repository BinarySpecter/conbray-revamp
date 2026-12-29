import Link from "next/link";

type WordmarkProps = {
  href?: string | null;
  className?: string;
  size?: "sm" | "md" | "lg";
  tone?: "light" | "dark";
  withTag?: boolean;
};

const sizes = {
  sm: "text-[1.35rem] md:text-[1.5rem]",
  md: "text-[1.75rem] md:text-[2rem]",
  lg: "text-[2.25rem] md:text-[3rem]",
};

/**
 * Conbray's block-built wordmark. The orange blocks at the head and tail
 * echo the original CO / AY lockup while staying crisp at every size.
 */
export function Wordmark({
  href = "/",
  className = "",  size = "sm",
  tone = "light",
  withTag = false,
}: WordmarkProps) {
  const content = (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span
        className={`inline-flex items-stretch font-display font-extrabold uppercase leading-none tracking-[-0.055em] ${sizes[size]} ${
          tone === "dark" ? "text-paper" : "text-ink"
        }`}
      >
        <span className="bg-signal px-[0.17em] pb-[0.07em] pt-[0.02em] text-ink">CO</span>
        <span className="px-[0.035em] pb-[0.07em] pt-[0.02em]">NB</span>
        <span className="px-[0.035em] pb-[0.07em] pt-[0.02em]">R</span>
        <span className="bg-signal px-[0.17em] pb-[0.07em] pt-[0.02em] text-ink">AY</span>
      </span>
      {withTag ? (
        <span
          className={`mt-[0.38em] font-mono text-[0.56rem] uppercase tracking-[0.2em] ${
            tone === "dark" ? "text-paper/65" : "text-ink/60"
          }`}
        >
          Creators <span className="text-signal">×</span> Brands
        </span>
      ) : null}
    </span>
  );

  if (href) {
    return (
      <Link href={href} aria-label="Conbray — home" className="inline-flex shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
        {content}
      </Link>
    );
  }

  return content;
}
