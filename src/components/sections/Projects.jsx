import { motion, useMotionValue } from "framer-motion";
import { fadeUp, stagger } from "../ui/animations";
import projects from "../../data/projects";

function ProjectCard({ p, index, light }) {
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);

  function handleMouse(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    rotX.set(-(e.clientY - rect.top  - rect.height / 2) / 15);
    rotY.set( (e.clientX - rect.left - rect.width  / 2) / 15);
  }
  function reset() { rotX.set(0); rotY.set(0); }

  return (
    <motion.div variants={fadeUp(index * 0.1)} style={{ perspective: 800 }}
      onMouseMove={handleMouse} onMouseLeave={reset}>
      <motion.div
        style={{ rotateX: rotX, rotateY: rotY }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`group border p-8 h-full flex flex-col transition-colors duration-300 ${light ? "border-zinc-200 bg-zinc-50 hover:border-zinc-400" : "border-zinc-800 bg-zinc-950 hover:border-zinc-600"}`}>

        <div className="flex items-start justify-between mb-6">
          <span className={`font-mono text-[10px] tracking-widest uppercase ${light ? "text-zinc-400" : "text-zinc-700"}`}>{p.year}</span>
          <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <a href={p.live} data-hover className={`font-mono text-[10px] tracking-widest uppercase border-b pb-0.5 ${light ? "text-zinc-500 hover:text-black border-zinc-300" : "text-zinc-400 hover:text-white border-zinc-700"}`}>Live ↗</a>
            <a href={p.code} data-hover className={`font-mono text-[10px] tracking-widest uppercase border-b pb-0.5 ${light ? "text-zinc-500 hover:text-black border-zinc-300" : "text-zinc-400 hover:text-white border-zinc-700"}`}>Code ↗</a>
          </div>
        </div>

        <h3 className={`text-2xl font-black mb-3 tracking-tight transition-colors duration-500 ${light ? "text-black" : "text-white"}`} style={{ fontFamily: "'Georgia', serif" }}>
          {p.title}
        </h3>
        <p className={`text-sm leading-6 mb-6 flex-1 ${light ? "text-zinc-500" : "text-zinc-500"}`}>{p.desc}</p>

        <div className="flex flex-wrap gap-2">
          {p.tags.map(t => (
            <span key={t} className={`font-mono text-[10px] tracking-widest uppercase border px-2 py-1 ${light ? "border-zinc-200 text-zinc-500" : "border-zinc-800 text-zinc-600"}`}>
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects({ light }) {
  return (
    <section
      id="projects"
      className={`py-32 px-8 md:px-20 transition-colors duration-500 ${light ? "bg-zinc-100" : "bg-zinc-950"}`}>

      <motion.div variants={fadeUp()} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-16">
        <div className={`font-mono text-[10px] tracking-[0.35em] uppercase mb-2 ${light ? "text-zinc-400" : "text-zinc-600"}`}>03 / Projects</div>
        <h2 className={`text-5xl md:text-7xl font-black tracking-tight transition-colors duration-500 ${light ? "text-black" : "text-white"}`} style={{ fontFamily: "'Georgia', serif" }}>
          Mini<br /><span className={light ? "text-zinc-400" : "text-zinc-700"}>Projects.</span>
        </h2>
      </motion.div>

      <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-4">
        {projects.map((p, i) => <ProjectCard key={p.id} p={p} index={i} light={light} />)}
      </motion.div>
    </section>
  );
}
