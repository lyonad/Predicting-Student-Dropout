"use client";

import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import {
  consumeQueuedBeaconAction,
  dispatchBeaconAction,
  showBeaconToast,
} from "@/lib/beacon";

/**
 * Root client provider enforcing global `prefers-reduced-motion: reduce` across
 * all Motion v15 transitions and replaying one-shot cross-route Beacon actions
 * queued from off-monograph routes (such as HTTP 404).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;
    let cancelled = false;
    let rafInner = 0;

    // Double-rAF guarantees child sections have mounted their listeners and
    // prevents React StrictMode's mount/cleanup/remount cycle from dropping
    // the one-shot sessionStorage payload before dispatch executes.
    const rafOuter = window.requestAnimationFrame(() => {
      if (cancelled) return;
      rafInner = window.requestAnimationFrame(() => {
        if (cancelled) return;
        const queued = consumeQueuedBeaconAction();
        if (!queued) return;
        dispatchBeaconAction(queued.action);
        if (queued.toast) {
          showBeaconToast(queued.toast);
        }
      });
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafOuter);
      if (rafInner) window.cancelAnimationFrame(rafInner);
    };
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
