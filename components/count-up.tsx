"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

type CountUpProps = {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
};

const format = (value: number) => Math.round(value).toLocaleString("en-US");

/**
 * Count-up animation that never hides the section or resets on re-entry.
 *
 * - Server-rendered HTML already contains the final number (no blank/zero flash before JS).
 * - When the stat first scrolls into view, the visible number counts from 0 to its final
 *   value in place. The DOM node is updated directly, so React does not re-render per frame.
 * - A fixed-width grid slot reserves the final digit width, so counting causes no layout shift.
 * - Screen readers get the final value immediately via a stable sr-only label.
 * - Runs once, respects prefers-reduced-motion, and leaves the final number in place.
 */
export function CountUp({ value, suffix = "", duration = 1.35, className = "" }: CountUpProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrapRef, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const started = useRef(false);

  useEffect(() => {
    if (!inView || reduce || started.current) return;
    started.current = true;

    const el = numberRef.current;
    if (!el) return;

    if (value === 0) {
      el.textContent = "0";
      return;
    }

    el.textContent = "0";
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        el.textContent = format(latest);
      },
      onComplete: () => {
        el.textContent = format(value);
      },
    });

    return () => controls.stop();
  }, [duration, inView, reduce, value]);

  return (
    <span ref={wrapRef} className={className}>
      <span className="sr-only">
        {format(value)}
        {suffix}
      </span>
      <span aria-hidden="true">
        <span className="inline-grid tabular-nums align-bottom">
          <span ref={numberRef} className="col-start-1 row-start-1 text-right">
            {format(value)}
          </span>
          <span className="invisible col-start-1 row-start-1">{format(value)}</span>
        </span>
        {suffix}
      </span>
    </span>
  );
}
