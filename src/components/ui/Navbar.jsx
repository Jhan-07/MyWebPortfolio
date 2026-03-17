import { motion } from "framer-motion";

const LINKS  = ["hero","about","stack","projects","education","hobbies","contact"];
const LABELS = ["Home","About","Stack","Work","Education","Hobbies","Contact"];

export default function Navbar({ active, light, toggleLight }) {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-5 transition-colors duration-500"
      style={{
        backdropFilter: "blur(12px)",
        background: light ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.7)",
      }}>

      <span className={`font-mono text-xs tracking-[0.3em] uppercase transition-colors duration-500 ${light ? "text-zinc-500" : "text-zinc-400"}`}>
        ./portfolio
      </span>

      <ul className="hidden md:flex gap-8">
        {LINKS.map((id, i) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`font-mono text-[11px] tracking-widest uppercase transition-colors duration-200 ${
                active === id
                  ? light ? "text-black" : "text-white"
                  : light ? "text-zinc-400 hover:text-black" : "text-zinc-500 hover:text-zinc-200"
              }`}>
              {LABELS[i]}
            </a>
          </li>
        ))}
      </ul>

      {/* Light / Dark toggle */}
      <button
        onClick={toggleLight}
        data-hover
        title="Toggle theme"
        className={`w-10 h-5 rounded-full relative transition-colors duration-500 border ${light ? "bg-black border-zinc-300" : "bg-zinc-800 border-zinc-700"}`}>
        <motion.div
          animate={{ x: light ? 20 : 2 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
          className={`absolute top-0.5 w-4 h-4 rounded-full transition-colors duration-500 ${light ? "bg-white" : "bg-zinc-300"}`}
        />
      </button>
    </nav>
  );
}
