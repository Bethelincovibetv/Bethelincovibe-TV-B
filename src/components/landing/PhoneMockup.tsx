import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export interface PhoneTiltAngle {
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
}

interface PhoneMockupProps {
  children: React.ReactNode;
  tiltAngle?: number | PhoneTiltAngle;
  floating?: boolean;
  className?: string;
  screenClassName?: string;
  floatingCard?: React.ReactNode;
  floatingCardPosition?: "top-right" | "bottom-left" | "top-left" | "bottom-right";
  widthClassName?: string;
}

export function PhoneMockup({
  children,
  tiltAngle = -10,
  floating = true,
  className = "",
  screenClassName = "",
  floatingCard,
  floatingCardPosition = "bottom-left",
  widthClassName = "w-[272px] sm:w-[292px]",
}: PhoneMockupProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const baseTilt: PhoneTiltAngle =
    typeof tiltAngle === "number"
      ? { rotateX: 4, rotateY: tiltAngle, rotateZ: 0 }
      : {
          rotateX: tiltAngle.rotateX ?? 4,
          rotateY: tiltAngle.rotateY ?? -10,
          rotateZ: tiltAngle.rotateZ ?? 0,
        };

  // Mouse hover parallax tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 160, damping: 22 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 160, damping: 22 });

  // Scroll parallax tilt
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const scrollTiltOffset = useTransform(scrollYProgress, [0, 1], [4, -4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX * 10);
    mouseY.set(-normY * 8);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const rotateY = useTransform(
    smoothMouseX,
    (mx) => (prefersReducedMotion ? 0 : (baseTilt.rotateY ?? 0) + mx)
  );
  const rotateX = useTransform(
    [smoothMouseY, scrollTiltOffset],
    ([my, sy]) =>
      prefersReducedMotion
        ? 0
        : (baseTilt.rotateX ?? 0) + (my as number) + (sy as number) * 0.4
  );

  const badgePosClasses: Record<
    NonNullable<PhoneMockupProps["floatingCardPosition"]>,
    string
  > = {
    "top-right": "-top-4 -right-3 sm:-right-8",
    "bottom-left": "bottom-8 -left-3 sm:-left-10",
    "top-left": "-top-4 -left-3 sm:-left-8",
    "bottom-right": "bottom-8 -right-3 sm:-right-10",
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative mx-auto select-none ${widthClassName} ${className}`}
      style={{ perspective: "1200px" }}
    >
      <motion.div
        style={{
          transformStyle: "preserve-3d",
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          rotateZ: prefersReducedMotion ? 0 : baseTilt.rotateZ ?? 0,
        }}
        animate={
          floating && !prefersReducedMotion
            ? { y: [0, -8, 0] }
            : undefined
        }
        transition={
          floating && !prefersReducedMotion
            ? { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
        className="relative"
      >
        {/* Subtle side hardware buttons */}
        <div
          aria-hidden="true"
          className="absolute -left-[3px] top-24 h-7 w-[3px] rounded-l bg-neutral-700"
        />
        <div
          aria-hidden="true"
          className="absolute -left-[3px] top-36 h-11 w-[3px] rounded-l bg-neutral-700"
        />
        <div
          aria-hidden="true"
          className="absolute -right-[3px] top-28 h-14 w-[3px] rounded-r bg-neutral-700"
        />

        {/* iPhone Outer Frame */}
        <div className="relative rounded-[42px] bg-[#141418] p-[10px] shadow-[0_28px_65px_-18px_rgba(15,15,24,0.35),0_0_0_1px_rgba(255,255,255,0.12)_inset]">
          {/* Inner Screen */}
          <div
            className={`relative flex flex-col overflow-hidden rounded-[32px] bg-white text-[#111827] shadow-inner ${screenClassName}`}
          >
            {/* Status bar */}
            <div className="relative z-20 flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[11px] font-semibold tracking-tight text-neutral-900">
              <span className="tabular-nums">9:41</span>

              {/* Dynamic Island */}
              <div
                aria-hidden="true"
                className="h-[18px] w-[76px] rounded-full bg-[#141418] flex items-center justify-end pr-2"
              >
                <span className="h-2 w-2 rounded-full bg-[#262635] ring-1 ring-white/10" />
              </div>

              {/* Signal / Wi-Fi / Battery */}
              <div aria-hidden="true" className="flex items-center gap-1 text-neutral-900">
                <svg className="h-2.5 w-3.5" viewBox="0 0 16 11" fill="currentColor">
                  <rect x="0" y="7" width="2.5" height="4" rx="0.7" />
                  <rect x="4" y="5" width="2.5" height="6" rx="0.7" />
                  <rect x="8" y="3" width="2.5" height="8" rx="0.7" />
                  <rect x="12" y="0.5" width="2.5" height="10.5" rx="0.7" />
                </svg>
                <svg className="h-2.5 w-3" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M1.5 3.5C4.8 0.8 9.2 0.8 12.5 3.5" />
                  <path d="M3.8 6C5.7 4.4 8.3 4.4 10.2 6" />
                  <circle cx="7" cy="8.5" r="1" fill="currentColor" stroke="none" />
                </svg>
                <svg className="h-2.5 w-5" viewBox="0 0 22 11" fill="none">
                  <rect x="0.75" y="1" width="17.5" height="9" rx="2.2" stroke="currentColor" strokeWidth="1.2" />
                  <rect x="2.5" y="2.75" width="13.5" height="5.5" rx="1" fill="currentColor" />
                  <path d="M19.5 3.8V7.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            {/* Screen Content */}
            <div className="flex-1 flex flex-col">{children}</div>

            {/* Home Indicator */}
            <div aria-hidden="true" className="pt-2 pb-2 flex justify-center bg-white">
              <div className="h-1 w-24 rounded-full bg-neutral-900/20" />
            </div>
          </div>
        </div>

        {/* Floating notification card */}
        {floatingCard && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transform: "translateZ(40px)" }}
            className={`absolute z-30 ${badgePosClasses[floatingCardPosition]}`}
          >
            {floatingCard}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
