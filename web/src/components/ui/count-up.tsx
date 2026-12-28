type Props = {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

/** Renders exact tabular numbers immediately with zero slot-machine delay. */
export function CountUp({ to, decimals = 0, prefix = "", suffix = "", className }: Props) {
  const formatted =
    prefix +
    to.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }) +
    suffix;

  return (
    <span className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {formatted}
    </span>
  );
}
