import { useState } from "react";

// UI primitives
import GlowCursor    from "./components/ui/GlowCursor";
import ScrollProgress from "./components/ui/ScrollProgress";
import Navbar        from "./components/ui/Navbar";

// Page sections
import Hero      from "./components/sections/Hero";
import About     from "./components/sections/About";
import TechStack from "./components/sections/TechStack";
import Projects  from "./components/sections/Projects";
import Education from "./components/sections/Education";
import Hobbies   from "./components/sections/Hobbies";
import Contact   from "./components/sections/Contact";

// Hooks
import useScrollSpy from "./hooks/useScrollSpy";

const SECTION_IDS = ["hero","about","stack","projects","education","hobbies","contact"];

export default function App() {
  const [light, setLight] = useState(false); // false = dark (default), true = light
  const active = useScrollSpy(SECTION_IDS);

  return (
    <div
      className={`transition-colors duration-500 ${light ? "bg-white" : "bg-black"}`}
      style={{ cursor: "none" }}>

      <GlowCursor    light={light} />
      <ScrollProgress light={light} />
      <Navbar active={active} light={light} toggleLight={() => setLight(l => !l)} />

      <Hero      light={light} />
      <About     light={light} />
      <TechStack light={light} />
      <Projects  light={light} />
      <Education light={light} />
      <Hobbies   light={light} />
      <Contact   light={light} />
    </div>
  );
}
