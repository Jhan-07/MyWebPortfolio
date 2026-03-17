import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../ui/animations";
import timeline from "../../data/timeline";

function TerminalLine({ text, delay, light }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    const t = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 18);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(t);
  }, [text, delay]);

  return (
    <span className={light ? "text-zinc-700" : "text-zinc-300"}>{displayed}</span>
  );
}

export default function Education({ light }) {
  return (
    <section id="education" className={`py-32 px-8 md:px-20 transition-colors duration-500 ${light ? "bg-zinc-50" : "bg-black"}`}>
      <motion.div variants={fadeUp()} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-20">
        <div className={`font-mono text-[10px] tracking-[0.35em] uppercase mb-2 ${light ? "text-zinc-400" : "text-zinc-600"}`}>04 / Education</div>
        <h2 className={`text-5xl md:text-7xl font-black tracking-tight ${light ? "text-black" : "text-white"}`} style={{ fontFamily: "'Georgia', serif" }}>
          Academic Background<br /><span className={light ? "text-zinc-400" : "text-zinc-700"}>& Certificates.</span>
        </h2>
      </motion.div>

      {/* Terminal window */}
      <motion.div variants={fadeUp(0.2)} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className={`rounded-none border font-mono text-sm ${light ? "border-zinc-200 bg-white" : "border-zinc-800 bg-zinc-950"}`}>

        {/* Terminal top bar */}
        <div className={`flex items-center gap-2 px-4 py-3 border-b ${light ? "border-zinc-200 bg-zinc-100" : "border-zinc-800 bg-zinc-900"}`}>
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
          <span className={`ml-4 text-[10px] tracking-widest uppercase ${light ? "text-zinc-400" : "text-zinc-600"}`}>
            ~/education/records.sh
          </span>
        </div>

        {/* Terminal body */}
        <div className="p-8 space-y-8">
          {/* Intro line */}
          <div className={`text-[11px] ${light ? "text-zinc-400" : "text-zinc-600"}`}>
            $ cat academic_records.json
          </div>

          {timeline.map((item, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.15 }}
              className={`group border-l-2 pl-6 transition-colors duration-200 ${light ? "border-zinc-200 hover:border-black" : "border-zinc-800 hover:border-white"}`}>

              {/* Prompt line */}
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-[11px] ${light ? "text-zinc-400" : "text-zinc-600"}`}>
                  [{String(i + 1).padStart(2,"0")}]
                </span>
                <span className="text-green-500 text-[11px]">▶</span>
                <span className={`text-[11px] tracking-widest uppercase ${light ? "text-zinc-400" : "text-zinc-500"}`}>
                  {item.year}
                </span>
              </div>

              {/* Degree */}
              <div className={`text-lg font-black mb-1 tracking-tight ${light ? "text-black" : "text-white"}`}
                style={{ fontFamily: "'Georgia', serif" }}>
                {item.degree}
              </div>

              {/* School */}
              <div className={`text-[11px] mb-2 ${light ? "text-zinc-500" : "text-zinc-500"}`}>
                <span className={light ? "text-zinc-300" : "text-zinc-700"}>school: </span>
                {item.school}
              </div>

              {/* Note */}
              <div className={`text-[11px] ${light ? "text-zinc-400" : "text-zinc-600"}`}>
                <span className={light ? "text-zinc-300" : "text-zinc-700"}>note: </span>
                <span className="text-green-500/80">{item.note}</span>
              </div>
            </motion.div>
          ))}

          {/* Closing line */}
          <div className={`flex items-center gap-2 text-[11px] ${light ? "text-zinc-400" : "text-zinc-600"}`}>
            <span>$</span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className={`inline-block w-2 h-3 ${light ? "bg-zinc-400" : "bg-zinc-500"}`}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}