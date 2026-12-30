import Image from "next/image";
import Link from "next/link";

type WordmarkProps = {
  href?: string | null;
  className?: string;
  size?: "sm" | "md" | "lg";
  /** Kept for API compatibility; the logo always renders in its supplied colours. */
  tone?: "light" | "dark";
  withTag?: boolean;
};

const heights = {
  sm: "h-12 md:h-[58px]",
  md: "h-14 md:h-16",
  lg: "h-[66px] md:h-[82px]",
};

/**
 * Official Conbray lockup, cropped from the supplied brand artwork without
 * redrawing, recolouring or rearranging any element. The cream background is
 * part of the supplied logo and matches the site paper token.
 */
export function Wordmark({
  href = "/",
  className = "",
  size = "sm",
}: WordmarkProps) {
  const logo = (
    <Image
      src="/images/brand/conbray-lockup.png"
      alt="Conbray — creators X brands"
      width={1371}
      height={624}
      priority={size === "sm"}
      fetchPriority={size === "sm" ? "high" : undefined}
      sizes={
        size === "sm"
          ? "(min-width: 768px) 132px, 108px"
          : size === "md"
            ? "200px"
            : "230px"
      }
      className={`w-auto max-w-none object-contain ${heights[size]} ${className}`}
    />
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label="Conbray — creators X brands, home"
        className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
      >
        {logo}
      </Link>
    );
  }

  return logo;
}
