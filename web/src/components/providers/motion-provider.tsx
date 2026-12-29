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
    const queued = consumeQueuedBeaconAction();
    if (!queued) return;

    const rafId = window.requestAnimationFrame(() => {
      dispatchBeaconAction(queued.action);
      if (queued.toast) {
        showBeaconToast(queued.toast);
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
