import { useReveal } from "./hooks/useReveal.js";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import MeteorField from "./components/effects/MeteorField.jsx";
import CursorGlow from "./components/effects/CursorGlow.jsx";
import Enhancements from "./components/effects/Enhancements.jsx";
import Marquee from "./components/effects/Marquee.jsx";
import About from "./components/sections/About.jsx";
import Experience from "./components/sections/Experience.jsx";
import Products from "./components/sections/Products.jsx";
import Skills from "./components/sections/Skills.jsx";
import Certs from "./components/sections/Certs.jsx";
import Contact from "./components/sections/Contact.jsx";

export default function App() {
  useReveal();
  return (
    <>
      <ScrollProgress />
      <MeteorField />
      <CursorGlow />
      <Enhancements />
      <Nav />
      <Hero />
      <Marquee />
      <main>
        <About />
        <Experience />
        <Products />
        <Skills />
        <Certs />
        <Contact />
      </main>
    </>
  );
}
