"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { flattenAllies, type AlliesProps, type AllyLogo } from "../../types";

const WIPE_DURATION = 0.92;
const WIPE_TIMES = [0, 0.4, 1];
const DEFAULT_FRAME = "h-12 w-auto sm:h-14";
const INTERVAL = 3200;
const STAGGER = 0.11;

function LogoItem({
  logo,
  index,
  isWaving,
  totalCount,
  onDone,
  compact,
}: {
  logo: AllyLogo;
  index: number;
  isWaving: boolean;
  totalCount: number;
  onDone: () => void;
  compact: boolean;
}) {
  return (
    <motion.div
      animate={
        isWaving
          ? {
              clipPath: ["inset(0 0% 0 0)", "inset(0 100% 0 0)", "inset(0 0% 0 0)"],
              filter: ["blur(0px)", "blur(8px)", "blur(0px)"],
              opacity: [1, 0.2, 1],
            }
          : {
              clipPath: "inset(0 0% 0 0)",
              filter: "blur(0px)",
              opacity: 1,
            }
      }
      transition={
        isWaving
          ? {
              clipPath: {
                duration: WIPE_DURATION,
                times: WIPE_TIMES,
                ease: ["easeIn", [0.16, 1, 0.3, 1]],
                delay: index * STAGGER,
              },
              filter: {
                duration: WIPE_DURATION * 0.9,
                times: WIPE_TIMES,
                ease: "easeInOut",
                delay: index * STAGGER,
              },
              opacity: {
                duration: WIPE_DURATION * 0.85,
                times: WIPE_TIMES,
                ease: "easeInOut",
                delay: index * STAGGER,
              },
            }
          : { duration: 0.3, ease: "easeOut" }
      }
      onAnimationComplete={() => {
        if (isWaving && index === totalCount - 1) onDone();
      }}
      whileHover={{
        scale: 1.07,
        opacity: 1,
        filter: "blur(0px)",
        transition: { type: "spring", stiffness: 340, damping: 24 },
      }}
      className={compact ? "flex w-full min-w-0 items-center justify-center" : "flex items-center justify-center"}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo.src}
        alt={logo.alt}
        loading="lazy"
        decoding="async"
        className={
          compact
            ? "h-10 w-auto max-w-full object-contain"
            : `object-contain ${logo.frame ?? DEFAULT_FRAME}`
        }
      />
    </motion.div>
  );
}

function LogoSet({
  logos,
  waving,
  onDone,
  compact,
}: {
  logos: AllyLogo[];
  waving: boolean;
  onDone: () => void;
  compact: boolean;
}) {
  return (
    <>
      {logos.map((logo, index) => (
        <LogoItem
          key={logo.src}
          logo={logo}
          index={index}
          isWaving={waving}
          totalCount={logos.length}
          onDone={onDone}
          compact={compact}
        />
      ))}
    </>
  );
}

/** v2. The same logos sit in a centered cloud and a wipe runs across them. */
export function AlliesV2({ label, logos }: AlliesProps) {
  const flat = flattenAllies(logos);
  const reduce = useReducedMotion();
  const [waving, setWaving] = useState(false);

  useEffect(() => {
    if (reduce !== false) return;
    const id = setInterval(() => setWaving(true), INTERVAL);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <section aria-label={label} className="allies-band overflow-hidden px-4 py-8 sm:px-6">
      <p className="text-center text-micro uppercase tracking-wider text-ink-secondary dark:text-navy">
        {label}
      </p>

      <div className="mx-auto mt-5 hidden max-w-5xl items-center justify-center gap-x-8 gap-y-6 sm:flex sm:flex-wrap">
        <LogoSet logos={flat} waving={waving} onDone={() => setWaving(false)} compact={false} />
      </div>
      <div className="mx-auto mt-5 grid max-w-5xl grid-cols-3 place-items-center gap-x-3 gap-y-6 sm:hidden">
        <LogoSet logos={flat} waving={waving} onDone={() => setWaving(false)} compact />
      </div>
    </section>
  );
}
