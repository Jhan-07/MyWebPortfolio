import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import useTypewriter from "../../hooks/useTypewriter";
import EtherealShadow from "../ui/Etherealshadow";

const ROLES = ["WEB DEVELOPER", "GRAPHIC DESIGNER", "MUSIC ENTHUSIAST"];

export default function Hero({ light }) {
  const displayed = useTypewriter(ROLES);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setBlink(b => !b), 530);
    return () => clearInterval(t);
  }, []);

  const shadowColor = light
    ? "rgba(160, 160, 160, 0.55)"
    : "rgba(100, 100, 100, 0.45)";

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex flex-col justify-center overflow-hidden transition-colors duration-500 ${light ? "bg-white" : "bg-black"}`}>

      {/* Ethereal Shadow Background */}
      <div className="absolute inset-0 z-0">
        <EtherealShadow
          color={shadowColor}
          sizing="fill"
          animation={{ scale: 70, speed: 80 }}
          noise={{ opacity: 0.4, scale: 1.2 }}
        />
      </div>

      {/* Grid texture */}
      <div
        className={`absolute inset-0 z-[1] ${light ? "opacity-[0.04]" : "opacity-[0.03]"}`}
        style={{
          backgroundImage: "linear-gradient(#888 1px,transparent 1px),linear-gradient(90deg,#888 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Large BG DEV text */}
      <div
        className={`absolute bottom-0 right-0 z-[1] text-[20vw] font-black leading-none select-none pointer-events-none pr-4 transition-colors duration-500 ${light ? "text-zinc-800/60" : "text-zinc-400/80"}`}
        style={{ fontFamily: "'Georgia', serif" }}>
        A
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full flex flex-col justify-center min-h-screen py-32 px-8 md:px-20">

        <motion.div
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-10">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className={`font-mono text-xs tracking-widest uppercase ${light ? "text-zinc-500" : "text-zinc-400"}`}>
            Available for work
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 48 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={`text-[clamp(3rem,9vw,8rem)] font-black leading-[0.95] tracking-tight mb-4 transition-colors duration-500 ${light ? "text-black" : "text-white"}`}
          style={{ fontFamily: "'Georgia', serif" }}>
          JHAN
          <br />
          <span className={`text-[clamp(1rem,3vw,2.5rem)] leading-none block mt-2 transition-colors duration-500 ${light ? "text-zinc-400" : "text-zinc-500"}`}>
            JOHN ALDRIN G. PENAFLOR
          </span>
        </motion.h1>

        <div className="flex items-center mb-10">
          <span className={`font-mono text-sm mr-2 tracking-widest ${light ? "text-zinc-400" : "text-zinc-500"}`}>~/</span>
          <span className={`font-mono text-sm md:text-base tracking-[0.2em] transition-colors duration-500 ${light ? "text-zinc-600" : "text-zinc-300"}`}>
            {displayed}
          </span>
          <motion.span
            animate={{ opacity: blink ? 1 : 0 }}
            transition={{ duration: 0 }}
            className={`font-mono text-sm md:text-base ml-0.5 ${light ? "text-zinc-600" : "text-zinc-300"}`}>
            ▌
          </motion.span>
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="flex flex-wrap gap-4">
          <a href="#projects" data-hover
            className={`px-6 py-3 font-mono text-xs tracking-widest uppercase transition-colors duration-300 ${light ? "bg-black text-white hover:bg-zinc-800" : "bg-white text-black hover:bg-zinc-200"}`}>
            View Work
          </a>
          <a href="#contact" data-hover
            className={`px-6 py-3 font-mono text-xs tracking-widest uppercase transition-colors duration-300 border ${light ? "border-zinc-300 text-zinc-600 hover:border-black hover:text-black" : "border-zinc-700 text-zinc-300 hover:border-zinc-400 hover:text-white"}`}>
            Get In Touch
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-10 left-8 z-10 flex items-center gap-3">
        <div className={`w-px h-16 bg-gradient-to-b from-transparent ${light ? "to-zinc-400" : "to-zinc-500"}`} />
        <span className={`font-mono text-[10px] tracking-widest uppercase ${light ? "text-zinc-400" : "text-zinc-500"}`}>scroll</span>
      </motion.div>
    </section>
  );
}