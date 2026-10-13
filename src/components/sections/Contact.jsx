import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  useGSAP(() => {
    gsap.from(".contact-reveal", {
      scrollTrigger: {
        trigger: "#contact",
        start: "top 70%",
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });
  });

  return (
    <section
      id="contact"
      className="py-32 px-6 md:px-12 bg-dark text-light flex flex-col items-center justify-center text-center border-t border-white/5"
    >
      <div className="max-w-4xl mx-auto contact-reveal">
        {/* Section Tag */}
        <span className="text-accent uppercase tracking-widest text-sm font-mono font-bold mb-8 block">
          FINAL // System Distribution
        </span>

        {/* Main Authority Headline */}
        <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
          Built for infrastructure. <br />
          <span className="text-gray-400 italic font-normal">
            Not for hire.
          </span>
        </h2>

        {/* Manifest Subtext */}
        <p className="text-gray-400 font-sans max-w-2xl mx-auto mb-12 text-base md:text-lg leading-relaxed">
          lxppyter operates strictly as an independent research initiative. We
          do not accept client projects or external consulting. Follow the
          primary research pipeline across official channels.
        </p>

        {/* Anonymous Primary Channels */}
        <div className="flex flex-wrap gap-6 md:gap-12 justify-center items-center font-mono text-sm md:text-base tracking-widest uppercase">
          <a
            href="https://github.com/lxppyter"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light hover:text-accent transition-colors border border-white/10 px-6 py-3 rounded-none bg-dark/50 hover:border-accent/40"
          >
            [ GitHub // Source ]
          </a>

          <a
            href="https://medium.com/@lxppyter"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light hover:text-accent transition-colors border border-white/10 px-6 py-3 rounded-none bg-dark/50 hover:border-accent/40"
          >
            [ Medium // Notes ]
          </a>

          <a
            href="https://www.linkedin.com/company/lxppyter"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light hover:text-accent transition-colors border border-white/10 px-6 py-3 rounded-none bg-dark/50 hover:border-accent/40"
          >
            [ LinkedIn // Organization ]
          </a>

          <a
            href="https://x.com/lxppyter"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light hover:text-accent transition-colors border border-white/10 px-6 py-3 rounded-none bg-dark/50 hover:border-accent/40"
          >
            [ X // Tweets ]
          </a>

          <a
            href="https://www.threads.com/@lxppyter"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light hover:text-accent transition-colors border border-white/10 px-6 py-3 rounded-none bg-dark/50 hover:border-accent/40"
          >
            [ Threads // Posts ]
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
