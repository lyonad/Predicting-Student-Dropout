import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "ink-primary"
  | "ink-outline"
  | "icon";

export type ButtonSize = "sm" | "md" | "touch";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "border border-ink bg-ink text-bg hover:border-ink-2 hover:bg-ink-2",
  secondary:
    "border border-line-strong bg-surface text-ink hover:border-ink hover:bg-bg-2",
  ghost:
    "border border-transparent bg-transparent text-ink-2 hover:border-line hover:bg-bg-2/70 hover:text-ink",
  "ink-primary":
    "border border-ink-fg bg-ink-fg text-ink-bg hover:border-ink-fg-2 hover:bg-ink-fg-2",
  "ink-outline":
    "border border-ink-border-strong bg-ink-surface text-ink-fg hover:border-ink-fg hover:bg-ink-surface-2",
  icon:
    "grid place-items-center border border-line-strong bg-surface text-ink-2 hover:border-ink hover:bg-bg-2 hover:text-ink",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "min-h-10 px-3 py-2 text-xs gap-1.5 sm:min-h-8 sm:py-1.5",
  md: "min-h-11 px-4 py-2 text-[13px] gap-2 sm:min-h-10",
  touch: "h-11 min-w-11 px-3 text-xs gap-1.5",
};

const ICON_SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "h-10 w-10 p-0 sm:h-8 sm:w-8",
  md: "h-11 w-11 p-0 sm:h-10 sm:w-10",
  touch: "h-11 w-11 p-0",
};

export function buttonClasses({
  variant = "secondary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    "tactile-press inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm font-medium whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-45",
    VARIANT_STYLES[variant],
    variant === "icon" ? ICON_SIZE_STYLES[size] : SIZE_STYLES[size],
    className,
  );
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant = "secondary",
  size = "md",
  type = "button",
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...rest}
    />
  );
}
