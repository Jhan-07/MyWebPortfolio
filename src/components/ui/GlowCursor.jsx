import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function GlowCursor({ light }) {
  const x  = useMotionValue(-200);
  const y  = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 120, damping: 28 });
  const sy = useSpring(y, { stiffness: 120, damping: 28 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    const over = (e) => { if (e.target.closest("a,button,[data-hover]")) setHovered(true); };
    const out  = ()  => setHovered(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mouseout",  out);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mouseout",  out);
    };
  }, []);

  // Dark mode = white glow, Light mode = dark glow
  const color = light ? "bg-zinc-900" : "bg-white";

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[999]"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}>

      {/* Soft outer halo */}
      <motion.div
        animate={{ width: hovered ? 120 : 80, height: hovered ? 120 : 80, opacity: hovered ? 0.18 : 0.1 }}
        transition={{ type: "spring", stiffness: 180, damping: 28 }}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${color}`}
        style={{ filter: "blur(20px)" }}
      />

      {/* Mid glow */}
      <motion.div
        animate={{ width: hovered ? 56 : 28, height: hovered ? 56 : 28, opacity: hovered ? 0.5 : 0.35 }}
        transition={{ type: "spring", stiffness: 200, damping: 26 }}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${color}`}
        style={{ filter: "blur(7px)" }}
      />

      {/* Sharp inner dot */}
      <motion.div
        animate={{ width: hovered ? 8 : 5, height: hovered ? 8 : 5 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${color}`}
      />
    </motion.div>
  );
}
