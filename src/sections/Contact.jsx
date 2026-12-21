import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { contactInfo, socials } from "../constants";

const Contact = () => {
  const text = `Got a role, a project or a question?
    My inbox is always open,
    let's talk.`;

  useGSAP(() => {
    gsap.from(".contact-item", {
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: "circ.out",
      scrollTrigger: { trigger: ".contact-item", start: "top 90%" },
    });
  }, []);

  return (
    <section
      id="contact"
      className="flex flex-col justify-between min-h-screen bg-black rounded-t-4xl"
    >
      <AnimatedHeaderSection
        subTitle={"You dream it, I code it"}
        title={"Contact"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      <div className="flex flex-col gap-10 px-6 pb-12 text-white md:px-10 font-light">
        <div className="contact-item">
          <p className="mb-2 text-xs tracking-[0.5rem] uppercase text-white/50">
            E-mail
          </p>
          <a
            href={`mailto:${contactInfo.email}`}
            className="text-lg sm:text-2xl tracking-wide break-all transition-colors duration-300 md:text-4xl lg:text-5xl hover:text-gold"
          >
            {contactInfo.email}
          </a>
        </div>

        <div className="contact-item">
          <p className="mb-2 text-xs tracking-[0.5rem] uppercase text-white/50">
            Phone
          </p>
          <a
            href={contactInfo.phoneHref}
            className="text-2xl tracking-wide transition-colors duration-300 md:text-3xl hover:text-gold"
          >
            {contactInfo.phone}
          </a>
        </div>

        <div className="contact-item">
          <p className="mb-2 text-xs tracking-[0.5rem] uppercase text-white/50">
            Based in
          </p>
          <p className="text-2xl md:text-3xl">{contactInfo.location}</p>
        </div>

        <div className="contact-item">
          <p className="mb-4 text-xs tracking-[0.5rem] uppercase text-white/50">
            Social media
          </p>
          <div className="flex flex-wrap gap-3">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 text-sm tracking-widest uppercase transition-colors duration-300 border rounded-full border-white/40 hover:bg-white hover:text-black"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>

        <p className="pt-8 text-xs tracking-widest uppercase border-t border-white/20 text-white/40">
          © {new Date().getFullYear()} Arnav Srivastava
        </p>
      </div>
    </section>
  );
};

export default Contact;
