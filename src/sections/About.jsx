import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { certifications, coursework, experience } from "../constants";

const About = () => {
  const text = `Curious about how systems work,
  how to build them well,
  and how to keep them safe.`;
  const aboutText = `I work where software development and cybersecurity meet. I enjoy building applications end to end, and I enjoy investigating problems just as much: reading the evidence in logs, packets and files to work out what really happened.
  I care about technology that is reliable and clear to use, and I would rather describe my work accurately than make it sound impressive.
  Beyond the code:
🎮 Competitive gamer, with a few medals from gaming competitions.
🏋️ Finding strength in discipline, one workout at a time.
📺 Equally invested in a great web series finale and a last-minute winner in a sports match.`;
  const imgRef = useRef(null);
  useGSAP(() => {
    gsap.to("#about", {
      scale: 0.95,
      scrollTrigger: {
        trigger: "#about",
        start: "bottom 80%",
        end: "bottom 20%",
        scrub: true,
        markers: false,
      },
      ease: "power1.inOut",
    });

    gsap.set(imgRef.current, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
    });
    gsap.to(imgRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 2,
      ease: "power4.out",
      scrollTrigger: { trigger: imgRef.current },
    });
  });
  return (
    <section id="about" className="min-h-screen bg-black rounded-b-4xl">
      <AnimatedHeaderSection
        subTitle={"Code with purpose, Built to scale"}
        title={"About"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      <div className="flex flex-col items-center justify-between gap-16 px-10 pb-16 text-xl font-light tracking-wide lg:flex-row md:text-2xl lg:text-3xl text-white/60">
        <img
          ref={imgRef}
          src="images/main.jpg"
          alt="Arnav Srivastava"
          className="w-md rounded-3xl"
        />
        <AnimatedTextLines text={aboutText} className={"w-full"} />
      </div>
      <div className="grid gap-12 px-10 pb-20 text-white lg:grid-cols-3">
        <div>
          <p className="mb-6 text-xs tracking-[0.5rem] uppercase text-white/50">
            Security coursework
          </p>
          {coursework.map((course) => (
            <div key={course} className="py-4 border-t border-white/30">
              <h3 className="text-xl md:text-2xl">{course}</h3>
            </div>
          ))}
        </div>
        <div>
          <p className="mb-6 text-xs tracking-[0.5rem] uppercase text-white/50">
            Experience
          </p>
          {experience.map((item) => (
            <div key={item.name} className="py-4 border-t border-white/30">
              <h3 className="text-xl md:text-2xl">{item.name}</h3>
              <p className="mt-1 leading-relaxed text-white/60">{item.detail}</p>
            </div>
          ))}
        </div>
        <div>
          <p className="mb-6 text-xs tracking-[0.5rem] uppercase text-white/50">
            Certifications
          </p>
          {certifications.map((cert) => (
            <div key={cert.name} className="py-4 border-t border-white/30">
              <h3 className="text-xl md:text-2xl">{cert.name}</h3>
              <p className="mt-1 text-white/60">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
