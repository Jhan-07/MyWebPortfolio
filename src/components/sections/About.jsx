import { motion } from "framer-motion";
import { fadeUp, stagger } from "../ui/animations";

export default function About({ light }) {
  return (
    <section
      id="about"
      className={`min-h-screen flex items-center px-8 md:px-20 py-32 transition-colors duration-500 ${light ? "bg-zinc-100" : "bg-zinc-950"}`}>
      <div className="max-w-6xl w-full grid md:grid-cols-[1fr_2fr] gap-16 md:gap-24">

        {/* ── LEFT: Photo + meta ── */}
        <motion.div variants={fadeUp()} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className={`font-mono text-[10px] tracking-[0.35em] uppercase mb-4 ${light ? "text-zinc-400" : "text-zinc-600"}`}>
            01 / About
          </div>
          <div className={`w-12 h-px mb-8 ${light ? "bg-zinc-300" : "bg-zinc-700"}`} />

          {/* Developer photo */}
          <div className="relative w-full h-90" data-hover>
            {/* Corner brackets */}
            <div className={`absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 z-10 ${light ? "border-zinc-400" : "border-zinc-500"}`} />
            <div className={`absolute -top-2 -right-2 w-5 h-5 border-t-2 border-r-2 z-10 ${light ? "border-zinc-400" : "border-zinc-500"}`} />
            <div className={`absolute -bottom-2 -left-2 w-5 h-5 border-b-2 border-l-2 z-10 ${light ? "border-zinc-400" : "border-zinc-500"}`} />
            <div className={`absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 z-10 ${light ? "border-zinc-400" : "border-zinc-500"}`} />

            <img
              src="/MyPic2.jpg"
              alt="John Aldrin G. Penaflor"
              className="w-full h-full object-cover object-top grayscale"
            />

            {/* Scanlines */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.18) 2px,rgba(0,0,0,0.18) 4px)" }}
            />

            {/* Bottom fade */}
            <div className={`absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t ${light ? "from-zinc-100" : "from-zinc-950"} to-transparent`} />
          </div>

          {/* Meta info */}
          <div className={`mt-10 font-mono text-xs leading-6 ${light ? "text-zinc-500" : "text-zinc-600"}`}>
            <div>Based in <span className={light ? "text-zinc-700" : "text-zinc-400"}>Antipolo City, PH</span></div>
            <div>Open to <span className={light ? "text-zinc-700" : "text-zinc-400"}>Remote / Hybrid</span></div>
            <div className={`mt-4 text-[10px] ${light ? "text-zinc-400" : "text-zinc-700"}`}>↳ Est. 2026</div>
          </div>
        </motion.div>

        {/* ── RIGHT: Bio ── */}
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-8">
          <motion.p
            variants={fadeUp()}
            className={`text-3xl md:text-4xl font-black leading-[1.1] tracking-tight transition-colors duration-500 ${light ? "text-black" : "text-white"}`}
            style={{ fontFamily: "'Georgia', serif" }}>
            Identify , Innovate , Integrate
          </motion.p>
          <motion.p variants={fadeUp()} className={`text-lg leading-8 font-light ${light ? "text-zinc-600" : "text-zinc-400"}`}>
            A pursuing IT student in Polytechnic University of the Philippines Sta.Mesa, ready to dive in the IT industry with the skills and knowledge gained through academic and professional field with industrial standards. 
            </motion.p>
          <motion.p variants={fadeUp()} className={`leading-7 ${light ? "text-zinc-500" : "text-zinc-500"}`}>
            I identify complexity, integrate solutions, and innovate with purpose. Currently a student focused on building high-performance side projects, I am obsessed with the intersection of clean code and thoughtful design. I don't just write scripts; I build systems that bridge the gap between intent and response.
          </motion.p>

          {/* Stats */}
          <motion.div variants={fadeUp()} className="grid grid-cols-3 gap-4 pt-4">
            {[["3rd","Year Student"],["5","Projects"],["∞","Coffee"]].map(([n, l]) => (
              <div key={l} className={`border p-4 transition-colors duration-500 ${light ? "border-zinc-200" : "border-zinc-800"}`}>
                <div className={`text-2xl font-black transition-colors duration-500 ${light ? "text-black" : "text-white"}`} style={{ fontFamily: "'Georgia', serif" }}>{n}</div>
                <div className={`font-mono text-[10px] tracking-widest uppercase mt-1 ${light ? "text-zinc-400" : "text-zinc-600"}`}>{l}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
        
      </div>
    </section>
  );
}
