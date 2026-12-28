"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE_EDITORIAL } from "@/lib/tokens";

export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      setShow(window.scrollY > 560);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
          exit={{ opacity: 0, y: 8, transition: { duration: 0.1, ease: EASE_EDITORIAL } }}
          className="group print-hide tactile-press fixed end-4 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-[var(--z-sticky)] grid h-11 w-11 cursor-pointer place-items-center rounded-sm border border-line-strong bg-surface text-ink shadow-sm hover:border-ink hover:bg-ink hover:text-bg sm:end-5"
        >
          <ArrowUp
            className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
