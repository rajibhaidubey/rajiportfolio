import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function AmbientChrome() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const [pointer, setPointer] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setPointer({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setPointer((prev) => ({ ...prev, visible: false }));
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-cyan-glow via-electric to-violet"
      />
      {pointer.visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(520px circle at ${pointer.x}px ${pointer.y}px, oklch(0.64 0.22 256 / 8%), transparent 68%)`,
          }}
        />
      )}
    </>
  );
}