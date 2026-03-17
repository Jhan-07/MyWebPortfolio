import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, stagger } from "../ui/animations";

const EMAIL = "aldrinpenaflor07@gmail.com";
const RESUME_FILE = "/JOHN%20ALDRIN%20GRENCIO%20PE%C3%91AFLOR_Resume%20NEW%202026.docx.pdf";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "@jhan-07",
    url: "https://github.com/Jhan-07",
    note: "Code, experiments, and shipped projects.",
    Icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    handle: "in/jhanaldrn",
    url: "https://www.linkedin.com/in/jhanaldrn",
    note: "Professional timeline, experience, and updates.",
    Icon: LinkedInIcon,
  },
  {
    label: "Facebook / Meta",
    handle: "@Penaflor Aldrin",
    url: "https://www.facebook.com/aldrin.penaflor.37",
    note: "Thoughts, process notes, and works in progress.",
    Icon: FacebookIcon,
  },
];

const QUICK_FACTS = [
  ["Based In", "Antipolo City, PH"],
  ["Availability", "Open to internships and freelance work"],
  ["Focus", "Web development, UI systems, and visual design"],
];

function IconFrame({ light, children }) {
  return (
    <div
      className={`flex h-12 w-12 items-center justify-center border transition-colors duration-500 ${light ? "border-zinc-200 bg-white text-black" : "border-zinc-800 bg-black text-white"}`}
    >
      {children}
    </div>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5">
      <path d="M3 6.75h18v10.5H3z" />
      <path d="m4.5 8.25 7.5 6 7.5-6" />
    </svg>
  );
}

function PreviewIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5">
      <path d="M2.75 12s3.4-6 9.25-6 9.25 6 9.25 6-3.4 6-9.25 6-9.25-6-9.25-6Z" />
      <circle cx="12" cy="12" r="2.75" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 .75a11.25 11.25 0 0 0-3.555 21.923c.563.104.77-.244.77-.542 0-.27-.01-.985-.015-1.934-3.133.68-3.794-1.509-3.794-1.509-.513-1.303-1.252-1.65-1.252-1.65-1.025-.7.078-.686.078-.686 1.133.08 1.73 1.163 1.73 1.163 1.007 1.727 2.642 1.228 3.286.939.102-.73.394-1.228.716-1.51-2.5-.285-5.13-1.25-5.13-5.563 0-1.228.438-2.232 1.157-3.018-.115-.284-.5-1.432.11-2.985 0 0 .944-.302 3.093 1.153A10.77 10.77 0 0 1 12 6.214c.955.004 1.917.129 2.817.378 2.147-1.455 3.09-1.153 3.09-1.153.612 1.553.227 2.701.112 2.985.72.786 1.155 1.79 1.155 3.018 0 4.323-2.635 5.275-5.143 5.554.404.348.764 1.033.764 2.082 0 1.504-.014 2.717-.014 3.087 0 .3.203.65.777.54A11.25 11.25 0 0 0 12 .75Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M5.372 3A2.372 2.372 0 1 0 5.37 7.744 2.372 2.372 0 0 0 5.372 3ZM3.324 8.78h4.096V21H3.324V8.78Zm6.664 0h3.928v1.668h.055c.547-1.037 1.882-2.132 3.874-2.132 4.143 0 4.909 2.728 4.909 6.275V21h-4.093v-5.72c0-1.364-.025-3.117-1.9-3.117-1.902 0-2.193 1.486-2.193 3.02V21H9.988V8.78Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M18.901 2.25h2.994l-6.54 7.476L23.05 21.75h-6.024l-4.719-6.172-5.4 6.172H3.91l6.996-8-7.38-11.5h6.178l4.266 5.64 4.931-5.64Zm-1.05 17.706h1.66L8.8 3.95H7.02l10.83 16.006Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M22 12.07C22 6.48 17.52 2 12 2S2 6.48 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22C18.34 21.25 22 17.09 22 12.07Z" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export default function Contact({ light }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard?.writeText(EMAIL).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section
      id="contact"
      className={`relative overflow-hidden py-32 px-8 md:px-20 min-h-[80vh] flex items-center transition-colors duration-500 ${light ? "bg-white" : "bg-black"}`}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className={`absolute -right-10 top-10 h-64 w-64 rounded-full blur-3xl ${light ? "bg-amber-100/90" : "bg-zinc-900"}`} />
        <div className={`absolute -left-16 bottom-0 h-72 w-72 rounded-full blur-3xl ${light ? "bg-zinc-100" : "bg-zinc-950"}`} />
        <div
          className={`absolute inset-0 ${light ? "opacity-[0.05]" : "opacity-[0.04]"}`}
          style={{
            backgroundImage: "linear-gradient(#7a7a7a 1px, transparent 1px), linear-gradient(90deg, #7a7a7a 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl w-full">

        <motion.div variants={fadeUp()} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-4">
          <div className={`font-mono text-[10px] tracking-[0.35em] uppercase mb-2 ${light ? "text-zinc-400" : "text-zinc-600"}`}>06 / Contact</div>
        </motion.div>

        <motion.h2
          variants={fadeUp(0.1)} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className={`text-[clamp(3rem,8vw,7rem)] font-black leading-[0.9] tracking-tight mb-16 transition-colors duration-500 ${light ? "text-black" : "text-white"}`}
          style={{ fontFamily: "'Georgia', serif" }}>
          Contact<br />
          <span className={light ? "text-zinc-400" : "text-zinc-700"}>Me</span>
        </motion.h2>

        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">

          <motion.div
            variants={fadeUp()}
            className={`relative overflow-hidden border p-8 md:p-10 transition-colors duration-500 ${light ? "border-zinc-200 bg-zinc-50" : "border-zinc-800 bg-zinc-950"}`}>
            <div className={`absolute inset-x-0 top-0 h-px ${light ? "bg-gradient-to-r from-transparent via-zinc-500/30 to-transparent" : "bg-gradient-to-r from-transparent via-zinc-400/20 to-transparent"}`} />

            <div className="flex h-full flex-col justify-between gap-10">
              <div className="max-w-2xl">
                <div className={`mb-4 font-mono text-[10px] tracking-[0.35em] uppercase ${light ? "text-zinc-400" : "text-zinc-600"}`}>
                  Open for collaboration
                </div>
                <h3
                  className={`mb-5 text-4xl md:text-5xl font-black leading-[1] tracking-tight transition-colors duration-500 ${light ? "text-black" : "text-white"}`}
                  style={{ fontFamily: "'Georgia', serif" }}>
                  Build something
                  <br />
                  deliberate.
                </h3>
                <p className={`max-w-xl text-base leading-7 ${light ? "text-zinc-600" : "text-zinc-400"}`}>
                  I am looking for work where clean implementation, strong visual direction, and thoughtful UX all matter,
                  open for collaboration.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={copy}
                  data-hover
                  className={`inline-flex items-center gap-3 px-5 py-3 font-mono text-[11px] tracking-[0.22em] uppercase transition-colors duration-300 ${light ? "bg-black text-white hover:bg-zinc-800" : "bg-white text-black hover:bg-zinc-200"}`}>
                  <MailIcon />
                  {copied ? "Email Copied" : "Copy Email"}
                </button>
                <a
                  href={RESUME_FILE}
                  target="_blank"
                  rel="noreferrer"
                  data-hover
                  className={`inline-flex items-center gap-3 border px-5 py-3 font-mono text-[11px] tracking-[0.22em] uppercase transition-colors duration-300 ${light ? "border-zinc-300 text-zinc-700 hover:border-black hover:text-black" : "border-zinc-700 text-zinc-300 hover:border-zinc-400 hover:text-white"}`}>
                  <PreviewIcon />
                  View Resume
                </a>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {QUICK_FACTS.map(([label, value]) => (
                  <div
                    key={label}
                    className={`border p-4 transition-colors duration-500 ${light ? "border-zinc-200 bg-white/80" : "border-zinc-800 bg-black/50"}`}>
                    <div className={`mb-2 font-mono text-[10px] tracking-widest uppercase ${light ? "text-zinc-400" : "text-zinc-600"}`}>{label}</div>
                    <div className={`text-sm leading-6 ${light ? "text-zinc-700" : "text-zinc-300"}`}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={stagger} className="grid grid-cols-1 gap-4">
            <motion.button
              type="button"
              variants={fadeUp()}
              onClick={copy}
              data-hover
              className={`group border p-6 text-left transition-colors duration-300 ${light ? "border-zinc-200 bg-white hover:border-zinc-400" : "border-zinc-800 bg-zinc-950 hover:border-zinc-600"}`}>
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <IconFrame light={light}>
                    <MailIcon />
                  </IconFrame>
                  <div>
                    <div className={`font-mono text-[10px] tracking-widest uppercase ${light ? "text-zinc-400" : "text-zinc-600"}`}>Primary Email</div>
                    <div className={`mt-1 text-xl font-black transition-colors duration-500 ${light ? "text-black" : "text-white"}`} style={{ fontFamily: "'Georgia', serif" }}>
                      {EMAIL}
                    </div>
                  </div>
                </div>
                <span className={`mt-1 text-sm ${light ? "text-zinc-300 group-hover:text-black" : "text-zinc-700 group-hover:text-zinc-300"}`}>
                  <ArrowUpRightIcon />
                </span>
              </div>
              <div className={`text-sm leading-6 ${light ? "text-zinc-500" : "text-zinc-500"}`}>
                Use this for project inquiries, collaboration, or freelance work.
              </div>
              <div className={`mt-5 font-mono text-[11px] tracking-wide ${light ? "text-zinc-400" : "text-zinc-600"}`}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={copied ? "copied" : "click"}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}>
                    {copied ? "Copied to clipboard" : "Click to copy email"}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.button>

            {SOCIAL_LINKS.map((link) => (
              <motion.a
                key={link.label}
                variants={fadeUp()}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                data-hover
                className={`group border p-6 transition-colors duration-300 ${light ? "border-zinc-200 bg-white hover:border-zinc-400" : "border-zinc-800 bg-zinc-950 hover:border-zinc-600"}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <IconFrame light={light}>
                      <link.Icon />
                    </IconFrame>
                    <div>
                      <div className={`font-mono text-[10px] tracking-widest uppercase ${light ? "text-zinc-400" : "text-zinc-600"}`}>{link.label}</div>
                      <div className={`mt-1 text-lg font-black transition-colors duration-500 ${light ? "text-black" : "text-white"}`} style={{ fontFamily: "'Georgia', serif" }}>
                        {link.handle}
                      </div>
                      <p className={`mt-2 max-w-xs text-sm leading-6 ${light ? "text-zinc-500" : "text-zinc-500"}`}>{link.note}</p>
                    </div>
                  </div>
                  <span className={`mt-1 text-sm ${light ? "text-zinc-300 group-hover:text-black" : "text-zinc-700 group-hover:text-zinc-300"}`}>
                    <ArrowUpRightIcon />
                  </span>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.div
          variants={fadeUp()} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className={`mt-24 pt-8 border-t flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${light ? "border-zinc-100" : "border-zinc-900"}`}>
          <span className={`font-mono text-[10px] tracking-widest uppercase ${light ? "text-zinc-400" : "text-zinc-700"}`}>
            © 2026 John Aldrin G. Penaflor · Built with React + Framer Motion
          </span>
          <span className={`font-mono text-[10px] tracking-widest uppercase ${light ? "text-zinc-300" : "text-zinc-800"}`}>
            Designed in the dark ▌
          </span>
        </motion.div>
      </div>
    </section>
  );
}
