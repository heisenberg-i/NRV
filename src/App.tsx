import { CustomCursor } from "./components/CustomCursor";
import { Nav } from "./components/Nav";
import { ScrollProgress } from "./components/ScrollProgress";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Difference } from "./sections/Difference";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Intro } from "./sections/Intro";
import { Process } from "./sections/Process";
import { Projects } from "./sections/Projects";
import { Services } from "./sections/Services";
import { TradeMarquee } from "./sections/TradeMarquee";

export default function App() {
  return (
    <>
      <a
        href="#intro"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:bg-bone focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <Intro />
        <TradeMarquee />
        <Services />
        <Projects />
        <Difference />
        <Process />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
