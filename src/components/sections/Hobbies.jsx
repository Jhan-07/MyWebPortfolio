import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "../ui/animations";
import hobbies from "../../data/hobbies";

function calculateGap(width) {
  const minWidth = 1024, maxWidth = 1456, minGap = 60, maxGap = 86;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth) return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export default function Hobbies({ light }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(1200);
  const imageContainerRef = useRef(null);
  const autoplayRef = useRef(null);
  const total = hobbies.length;

  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current)
        setContainerWidth(imageContainerRef.current.offsetWidth);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    autoplayRef.current = setInterval(() => {
      setActiveIndex((p) => (p + 1) % total);
    }, 5000);
    return () => clearInterval(autoplayRef.current);
  }, [total]);

  const handlePrev = useCallback(() => {
    clearInterval(autoplayRef.current);
    setActiveIndex((p) => (p - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    clearInterval(autoplayRef.current);
    setActiveIndex((p) => (p + 1) % total);
  }, [total]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handlePrev, handleNext]);

  function getImageStyle(index) {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.8;
    const isActive = index === activeIndex;
    const isLeft = (activeIndex - 1 + total) % total === index;
    const isRight = (activeIndex + 1) % total === index;

    if (isActive) return {
      zIndex: 3, opacity: 1, pointerEvents: "auto",
      transform: "translateX(0px) translateY(0px) scale(1) rotateY(0deg)",
      transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
    };
    if (isLeft) return {
      zIndex: 2, opacity: 1, pointerEvents: "auto",
      transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`,
      transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
    };
    if (isRight) return {
      zIndex: 2, opacity: 1, pointerEvents: "auto",
      transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`,
      transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
    };
    return { zIndex: 1, opacity: 0, pointerEvents: "none", transition: "all 0.8s cubic-bezier(.4,2,.3,1)" };
  }

  const active = hobbies[activeIndex];

  return (
    <section
      id="hobbies"
      className={`py-32 px-8 md:px-20 transition-colors duration-500 ${light ? "bg-zinc-100" : "bg-zinc-950"}`}>

      {/* Header */}
      <motion.div variants={fadeUp()} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-20">
        <div className={`font-mono text-[10px] tracking-[0.35em] uppercase mb-2 ${light ? "text-zinc-400" : "text-zinc-600"}`}>
          05 / Hobbies
        </div>
        <h2
          className={`text-5xl md:text-7xl font-black tracking-tight transition-colors duration-500 ${light ? "text-black" : "text-white"}`}
          style={{ fontFamily: "'Georgia', serif" }}>
          Outside<br />
          <span className={light ? "text-zinc-400" : "text-zinc-700"}>the editor.</span>
        </h2>
      </motion.div>

      {/* Circular showcase */}
      <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center max-w-6xl">

        {/* ── Left: Stacked images ── */}
        <div
          ref={imageContainerRef}
          className="relative w-full h-80 md:h-[420px]"
          style={{ perspective: "1000px" }}>
          {hobbies.map((h, i) => (
            <motion.img
              key={h.id}
              src={h.image}
              alt={h.label}
              onClick={() => setActiveIndex(i)}
              className="absolute w-full h-full object-cover object-center cursor-pointer"
              style={{
                borderRadius: "0px",
                boxShadow: light
                  ? "0 10px 40px rgba(0,0,0,0.12)"
                  : "0 10px 40px rgba(0,0,0,0.5)",
                ...getImageStyle(i),
              }}
            />
          ))}
        </div>

        {/* ── Right: Content ── */}
        <div className="flex flex-col justify-between h-full min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}>

              {/* Accent tag */}
              <div className={`font-mono text-[10px] tracking-[0.3em] uppercase mb-4 ${light ? "text-zinc-400" : "text-zinc-600"}`}>
                {active.accent}
              </div>

              {/* Title */}
              <h3
                className={`text-4xl md:text-5xl font-black tracking-tight mb-4 transition-colors duration-500 ${light ? "text-black" : "text-white"}`}
                style={{ fontFamily: "'Georgia', serif" }}>
                {active.label}
              </h3>

              {/* Divider */}
              <div className={`w-12 h-px mb-6 ${light ? "bg-zinc-300" : "bg-zinc-700"}`} />

              {/* Note — word-by-word blur reveal */}
              <p className={`font-mono text-sm leading-7 ${light ? "text-zinc-500" : "text-zinc-400"}`}>
                {active.note.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ filter: "blur(8px)", opacity: 0, y: 4 }}
                    animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: "easeOut", delay: 0.02 * i }}
                    style={{ display: "inline-block", marginRight: "4px" }}>
                    {word}
                  </motion.span>
                ))}
              </p>

              {/* Progress dots */}
              <div className="flex gap-2 mt-8">
                {hobbies.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === activeIndex
                        ? light ? "w-6 h-1.5 bg-black" : "w-6 h-1.5 bg-white"
                        : light ? "w-1.5 h-1.5 bg-zinc-300" : "w-1.5 h-1.5 bg-zinc-700"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Arrow buttons */}
          <div className="flex gap-4 mt-10">
            <button
              onClick={handlePrev}
              data-hover
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors duration-200 border ${
                light
                  ? "border-zinc-200 bg-white hover:bg-black hover:border-black group"
                  : "border-zinc-700 bg-zinc-900 hover:bg-white hover:border-white group"
              }`}>
              <span className={`text-sm transition-colors duration-200 ${
                light ? "text-black group-hover:text-white" : "text-white group-hover:text-black"
              }`}>←</span>
            </button>
            <button
              onClick={handleNext}
              data-hover
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors duration-200 border ${
                light
                  ? "border-zinc-200 bg-white hover:bg-black hover:border-black group"
                  : "border-zinc-700 bg-zinc-900 hover:bg-white hover:border-white group"
              }`}>
              <span className={`text-sm transition-colors duration-200 ${
                light ? "text-black group-hover:text-white" : "text-white group-hover:text-black"
              }`}>→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}