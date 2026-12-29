type CountUpProps = {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
};

/**
 * Static stat renderer.
 *
 * We previously started at 0 and counted up when scrolled into view, which
 * caused the proof band to flash/change width on mobile. The verified numbers
 * are now shown immediately and never reset.
 */
export function CountUp({ value, suffix = "", className = "" }: CountUpProps) {
  return (
    <span className={className}>
      {value}
      {suffix}
    </span>
  );
}
