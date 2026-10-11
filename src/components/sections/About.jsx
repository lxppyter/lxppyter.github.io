import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const [maskPosition, setMaskPosition] = React.useState({ x: 0, y: 0 });
  const textContainerRef = useRef(null);
  const [isHovered, setIsHovered] = React.useState(false);

  const handleMouseMove = (e) => {
    if (!textContainerRef.current) return;
    const rect = textContainerRef.current.getBoundingClientRect();
    setMaskPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-32 px-6 md:px-12 bg-dark/50"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Left Column: Title & Subtitle */}
        <div className="md:col-span-4 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-sans uppercase tracking-widest text-accent mb-4">
              About lxppyter
            </h2>
            <p className="text-xs font-mono text-gray-500 uppercase tracking-wider">
              Manifesto // Ground Truth
            </p>
          </div>
          <div className="hidden md:block">
            <span className="text-xs font-mono text-gray-600">
              // Just the source.
            </span>
          </div>
        </div>

        {/* Right Column: Combined Manifesto (Base + Hover Layers) */}
        <div
          className="md:col-span-8 relative group cursor-none"
          ref={textContainerRef}
        >
          {/* LAYER 1: Base State (Full Manifesto) */}
          <div className="relative z-10 space-y-12">
            {/* 01. The Degradation */}
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
                01 / The Decay of Understanding
              </h3>
              <p className="text-2xl md:text-3xl font-serif leading-tight mb-4">
                Modern engineering is surrendering its intellectual autonomy to{" "}
                <span className="text-white italic">automated convenience</span>
                .
              </p>
              <p className="text-base text-gray-400 font-sans leading-relaxed">
                A quiet erosion occurs when execution is favored over
                comprehension. As black-box systems produce outputs on demand,
                the discipline to debug, trace, and reason from first principles
                vanishes. Delegating cognition yields superficial operation
                without structural intuition—creating brittle practitioners who
                falter the moment reality deviates from pre-packaged patterns.
              </p>
            </div>

            {/* 02. The Position */}
            <div className="pt-8 border-t border-white/5">
              <h3 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
                02 / The Principle
              </h3>
              <p className="text-2xl md:text-3xl font-serif leading-tight mb-4">
                We do not reject tools. We reject the{" "}
                <span className="text-white italic">abdication of thought</span>
                .
              </p>
              <p className="text-base text-gray-400 font-sans leading-relaxed">
                Automation exists to accelerate execution, not to replace
                architectural judgment. True authority is not attained by
                generating syntactically correct outputs, but by enduring the
                friction of mastering fundamental inputs. We stand firmly
                against complete cognitive delegation: when a system thinks for
                you, your capacity to diagnose core failure modes ceases to
                exist.
              </p>
            </div>

            {/* 03. The Stance */}
            <div className="pt-8 border-t border-white/5">
              <h3 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
                03 / The Standard
              </h3>
              <p className="text-2xl md:text-3xl font-serif leading-tight mb-4">
                Stripping away abstraction. Returning to ground truth.{" "}
                <span className="text-white italic">Just the source.</span>
              </p>
              <p className="text-base text-gray-400 font-sans leading-relaxed mb-4">
                lxppyter operates beyond pre-digested summaries and high-level
                noise. We bypass opinionated frameworks to dissect the
                underlying mechanics directly at their point of origin—examining
                raw specifications, internal execution models, and empirical
                behavior.
              </p>
              <ul className="text-sm font-mono text-gray-300 space-y-2 pl-4 border-l border-accent/40">
                <li>— Dissecting specifications line by line.</li>
                <li>— Tracing execution behavior at the lowest layer.</li>
                <li>— Verifying theory through empirical measurement.</li>
              </ul>
            </div>
          </div>

          {/* LAYER 2: Perfectly Matched & Balanced Hover State */}
          <div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              clipPath: isHovered
                ? `circle(220px at ${maskPosition.x}px ${maskPosition.y}px)`
                : `circle(0px at ${maskPosition.x}px ${maskPosition.y}px)`,
            }}
          >
            <div
              className="w-full h-full bg-dark transition-transform duration-300 ease-out space-y-12"
              style={{ transform: isHovered ? "scale(1.01)" : "scale(1)" }}
            >
              {/* Hover 01 */}
              <div>
                <h3 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
                  01 / The Reality
                </h3>
                <p className="text-2xl md:text-3xl font-serif leading-tight text-accent mb-4">
                  Borrowed intelligence breeds{" "}
                  <span className="text-accent italic">fragile command</span>{" "}
                  and inevitable collapse.
                </p>
                <p className="text-base text-accent font-sans font-bold leading-relaxed">
                  Relying on answers you cannot derive leaves you helpless when
                  complex architectures fracture. When systems operate outside
                  routine parameters, black-box dependency guarantees paralysis.
                  True mastery demands absolute clarity over how every layer
                  executes under stress.
                </p>
              </div>

              {/* Hover 02 */}
              <div className="pt-8 border-t border-accent/20">
                <h3 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
                  02 / The Command
                </h3>
                <p className="text-2xl md:text-3xl font-serif leading-tight text-accent mb-4">
                  Mastery demands total ownership of the{" "}
                  <span className="text-accent italic">
                    underlying execution
                  </span>
                  .
                </p>
                <p className="text-base text-accent font-sans font-bold leading-relaxed">
                  True expertise lies in dissecting mechanics, not copying
                  generated solutions. Outsourcing reasoning guarantees
                  technical decay. Authority is forged by confronting the
                  friction of complex systems, understanding every constraint,
                  and owning failure modes completely.
                </p>
              </div>

              {/* Hover 03 */}
              <div className="pt-8 border-t border-accent/20">
                <h3 className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
                  03 / The Imperative
                </h3>
                <p className="text-2xl md:text-3xl font-serif leading-tight text-accent mb-4">
                  Uncompromising precision,{" "}
                  <span className="text-accent italic">extracted</span> from
                  primary truth.
                </p>
                <p className="text-base text-accent font-sans font-bold leading-relaxed mb-4">
                  No superficial advice. No high-level abstractions. We rebuild
                  engineering intuition straight from original specifications
                  and core system mechanics—delivering pure, unadulterated
                  technical truth with absolute authority.
                </p>
                <ul className="text-sm font-mono text-accent space-y-2 pl-4 border-l border-accent">
                  <li>— Uncompromising adherence to primary specs.</li>
                  <li>— Deep-dive analysis of core execution limits.</li>
                  <li>— Empirical verification of system behavior.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
