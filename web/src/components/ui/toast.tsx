"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  BEACON_TOAST_EVENT,
  type BeaconToastPayload,
  type BeaconToastTone,
} from "@/lib/beacon";
import { EASE_EDITORIAL } from "@/lib/tokens";
import { cn } from "@/lib/utils";

type ToastEntry = {
  id: number;
  message: string;
  detail?: string;
  tone: BeaconToastTone;
};

const TONE_PIP: Record<BeaconToastTone, string> = {
  info: "bg-ink-accent-blue",
  success: "bg-ink-accent-emerald",
  error: "bg-ink-accent-crimson",
};

/**
 * Global archival toast stack subscribed to `BEACON_TOAST_EVENT`.
 * Positioned top-end below the sticky navigation bar so it never overlaps `BackToTop`.
 */
export function ToastProvider() {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const seqRef = useRef(0);
  const timersRef = useRef<Map<number, number>>(new Map());

  useEffect(() => {
    const timers = timersRef.current;

    const onToast = (e: Event) => {
      const payload = (e as CustomEvent<BeaconToastPayload>).detail;
      if (!payload?.message) return;

      const id = ++seqRef.current;
      const entry: ToastEntry = {
        id,
        message: payload.message,
        detail: payload.detail,
        tone: payload.tone ?? "info",
      };

      setToasts((prev) => [...prev.slice(-2), entry]);

      const timeout = window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
        timers.delete(id);
      }, 3400);
      timers.set(id, timeout);
    };

    window.addEventListener(BEACON_TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(BEACON_TOAST_EVENT, onToast);
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();
    };
  }, []);

  const dismiss = (id: number) => {
    const t = timersRef.current.get(id);
    if (t !== undefined) {
      window.clearTimeout(t);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="print-hide pointer-events-none fixed top-[68px] end-4 z-[var(--z-toast)] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 sm:end-6"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            role={t.tone === "error" ? "alert" : "status"}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
            exit={{ opacity: 0, y: -5, transition: { duration: 0.11, ease: EASE_EDITORIAL } }}
            style={{ boxShadow: "var(--shadow-md), var(--shadow-ink-specular)" }}
            className="pointer-events-auto flex items-start gap-2.5 rounded-sm border border-ink-border-strong bg-ink-bg px-3.5 py-2.5 text-ink-fg"
          >
            <span
              aria-hidden="true"
              className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-xs", TONE_PIP[t.tone])}
            />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] leading-snug font-medium text-ink-fg">{t.message}</p>
              {t.detail && (
                <p className="mt-0.5 font-mono text-[11px] leading-snug text-ink-fg-muted">
                  {t.detail}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss notification"
              className="-me-1 grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-sm text-ink-fg-muted transition-colors hover:bg-ink-surface-2 hover:text-ink-fg sm:h-7 sm:w-7"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
