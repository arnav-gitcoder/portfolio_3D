import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const marqueeItems = [
  "Full-Stack",
  "Network Defense",
  "REST APIs",
  "Ethical Hacking",
  "Mobile Apps",
  "Forensics",
];

const ContactSummary = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from(".contact-summary-line", {
      y: 80,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: "circ.out",
      scrollTrigger: { trigger: containerRef.current, start: "top 70%" },
    });
  }, []);

  const row = [...marqueeItems, ...marqueeItems];

  return (
    <section
      ref={containerRef}
      className="flex flex-col items-center justify-between min-h-[80vh] gap-12 py-20 overflow-hidden"
    >
      <div className="w-full overflow-hidden whitespace-nowrap">
        <div
          className="flex w-max animate-marquee marquee-text-responsive font-light uppercase"
          style={{ "--gap": "3rem", gap: "3rem" }}
        >
          {row.map((item, i) => (
            <span key={i} className="flex items-center gap-12">
              {item}
              <span className="inline-block w-3 h-3 rounded-full bg-gold" />
            </span>
          ))}
        </div>
      </div>

      <div className="px-6 font-light text-center contact-text-responsive leading-snug">
        <p className="contact-summary-line">
          "Let's build something
        </p>
        <p className="contact-summary-line">
          <span className="font-normal">secure</span>,{" "}
          <span className="italic">fast</span> &amp;
        </p>
        <p className="contact-summary-line">
          <span className="text-gold">useful</span> together"
        </p>
      </div>

      <div className="w-full overflow-hidden whitespace-nowrap">
        <div
          className="flex w-max animate-marquee marquee-text-responsive font-light uppercase text-black/40"
          style={{ "--gap": "3rem", gap: "3rem", animationDirection: "reverse" }}
        >
          {row.map((item, i) => (
            <span key={i} className="flex items-center gap-12">
              Open to development & security roles
              <span className="inline-block w-3 h-3 rounded-full bg-black/40" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSummary;
