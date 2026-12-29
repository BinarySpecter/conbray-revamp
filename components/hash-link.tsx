"use client";

import type { ComponentProps, MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type HashLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

/**
 * Next's <Link> ignores a click when the destination hash is already in the URL
 * (for example scrolling back to top and pressing "Work" again). HashLink keeps
 * hash navigation within the homepage predictable by scrolling every time, while
 * still letting Next handle navigation from other routes.
 */
export function HashLink({ href, onClick, children, ...rest }: HashLinkProps) {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const [rawPath, rawHash] = href.split("#");
    const isHomeTarget = rawPath === "/" || rawPath === "";
    if (!isHomeTarget || !rawHash || pathname !== "/") return;

    const target = document.getElementById(rawHash);
    if (!target) return;

    event.preventDefault();
    if (window.location.hash !== `#${rawHash}`) {
      window.history.pushState(null, "", `/#${rawHash}`);
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
