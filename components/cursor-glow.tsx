"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CursorGlow() {
  const x = useMotionValue(-160);
  const y = useMotionValue(-160);
  const springX = useSpring(x, { damping: 35, stiffness: 260, mass: 0.8 });
  const springY = useSpring(y, { damping: 35, stiffness: 260, mass: 0.8 });

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      x.set(event.clientX - 88);
      y.set(event.clientY - 88);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="cursor-glow pointer-events-none fixed left-0 top-0 z-50 h-44 w-44 rounded-full"
      style={{ x: springX, y: springY }}
    />
  );
}
