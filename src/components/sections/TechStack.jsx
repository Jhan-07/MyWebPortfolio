import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../ui/animations";
import tech from "../../data/tech";

function TechBadge({ item, light }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={{ scale: hovered ? 1.3 : 1, zIndex: hovered ? 10 : 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className="relative flex-shrink-0 cursor-default"
      style={{ transformOrigin: "center" }}>
      <div className="flex flex-col items-center justify-center gap-2 px-5 py-4 w-24 h-24">

        {/* Icon — full color, no filter */}
        <img
          src={item.icon}
          alt={item.label}
          className="w-15 h-15 object-contain"
        />

        {/* Label */}
        <motion.span
          animate={{
            color: hovered
              ? light ? "#000000" : "#ffffff"
              : light ? "#52525b" : "#71717a",
          }}
          transition={{ duration: 0.15 }}
          className="font-mono text-[9px] tracking-widest uppercase text-center leading-tight">
          {item.label}
        </motion.span>
      </div>
    </motion.div>
  );
}

export default function TechStack({ light }) {
  return (
    <section
      id="stack"
      className={`py-32 overflow-hidden transition-colors duration-500 ${light ? "bg-zinc-50" : "bg-black"}`}>

      <div className="px-8 md:px-20 mb-16">
        <motion.div variants={fadeUp()} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className={`font-mono text-[10px] tracking-[0.35em] uppercase mb-2 ${light ? "text-zinc-400" : "text-zinc-600"}`}>
            02 / Tech Stack
          </div>
          <h2
            className={`text-5xl md:text-7xl font-black tracking-tight transition-colors duration-500 ${light ? "text-black" : "text-white"}`}
            style={{ fontFamily: "'Georgia', serif" }}>
            Tools of<br />
            <span className={light ? "text-zinc-400" : "text-zinc-700"}>the trade.</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee row 1 — left */}
      <div className="relative mb-6 overflow-visible">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="flex gap-4 whitespace-nowrap w-max"
          style={{ willChange: "transform" }}>
          {tech.map((t, i) => (
            <div key={i} className="flex items-center gap-4">
              <TechBadge item={t} light={light} />
              <span className={`text-xs ${light ? "text-zinc-300" : "text-zinc-800"}`}>◆</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Marquee row 2 — right */}
      <div className="relative overflow-visible">
        <motion.div
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          className="flex gap-4 whitespace-nowrap w-max"
          style={{ willChange: "transform" }}>
          {[...tech].reverse().map((t, i) => (
            <div key={i} className="flex items-center gap-4">
              <TechBadge item={t} light={light} />
              <span className={`text-xs ${light ? "text-zinc-200" : "text-zinc-900"}`}>◆</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}