import { lazy, Suspense, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Link } from "react-scroll";
import NodeField from "../components/NodeField";
import Terminal from "../components/Terminal";

// Loaded separately so the page text appears before the 3D model.
const PlanetScene = lazy(() => import("../components/PlanetScene"));

const Hero = () => {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.6 })
        .from(
          ".hero-name span",
          { yPercent: 110, duration: 1, stagger: 0.12 },
          "-=0.2"
        )
        .from(".hero-copy", { y: 30, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(".hero-cta", { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.5")
        .from(".hero-terminal", { y: 60, opacity: 0, duration: 1 }, "-=0.9");
    },
    { scope: rootRef }
  );

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative flex flex-col justify-center min-h-screen px-6 pt-28 pb-16 overflow-hidden md:px-10"
    >
      <NodeField />
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Suspense fallback={null}>
          <PlanetScene />
        </Suspense>
      </div>

      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <p className="hero-eyebrow flex items-center gap-3 mb-8 text-xs tracking-[0.4rem] uppercase md:text-sm">
            <span className="inline-block w-8 h-px bg-black" />
            Full-Stack · Security
          </p>

          <h1
            className="hero-name font-normal leading-[0.85] tracking-tight uppercase"
            style={{ fontSize: "clamp(3.5rem, 9vw, 8.5rem)" }}
          >
            <span className="block overflow-hidden">
              <span className="block">Arnav</span>
            </span>
            <span className="block overflow-hidden">
              <span className="block">
                Srivastava<span className="text-gold">.</span>
              </span>
            </span>
          </h1>

          <p className="hero-copy max-w-xl mt-8 text-lg font-light leading-relaxed md:text-2xl text-black/70">
            I build full-stack web and mobile applications, and I care about
            keeping them secure: from authentication and access control in the
            code to defending and investigating the networks they run on.
          </p>

          <div className="flex flex-wrap gap-3 mt-10">
            <Link
              to="projects"
              smooth
              duration={1000}
              href="#projects"
              className="hero-cta px-7 py-4 text-sm tracking-widest text-white uppercase transition-colors duration-300 bg-black rounded-full cursor-pointer hover:bg-gold hover:text-black"
            >
              See my work
            </Link>
            <Link
              to="contact"
              smooth
              duration={1000}
              href="#contact"
              className="hero-cta px-7 py-4 text-sm tracking-widest uppercase transition-colors duration-300 border border-black rounded-full cursor-pointer hover:bg-black hover:text-white"
            >
              Get in touch
            </Link>
          </div>
        </div>

        <div className="hero-terminal">
          <Terminal />
        </div>
      </div>
    </section>
  );
};

export default Hero;
