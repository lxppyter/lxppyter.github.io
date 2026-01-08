import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FloatingNotice = () => {
    const noticeRef = useRef(null);
    const textRef = useRef(null);
    const expandedTextRef = useRef(null);
    
    const fullText = "* I only take on fully scoped, standalone projects.";

    // Effect to start with scrambled text when language changes or on mount
    const [displayText, setDisplayText] = React.useState(fullText.split("").map(() => "#!<.-_^,$&{}]()[{+%/"[Math.floor(Math.random() * 6)]).join(""));
    const [isScrambling, setIsScrambling] = React.useState(true);

    // Scramble Effect
    React.useEffect(() => {
        setIsScrambling(true); // Restart scrambling on language change
        let iterations = 0;
        
        // Delay start by 2 seconds (increased from 1s)
        const timer = setTimeout(() => {
            const interval = setInterval(() => {
                setDisplayText(
                    fullText
                        .split("")
                        .map((letter, index) => {
                            if (index < iterations) {
                                return fullText[index];
                            }
                            return "#!<.-_^,$&{}]()[{+%/"[Math.floor(Math.random() * 6)];
                        })
                        .join("")
                );

                if (iterations >= fullText.length) {
                    clearInterval(interval);
                    setIsScrambling(false);
                }

                iterations += 1 / 2; 
            }, 50);

            return () => clearInterval(interval);
        }, 700); // 0.7 seconds delay

        return () => clearTimeout(timer);
    }, [fullText]); // Dependency on fullText (which changes with language)

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 5, // High scrub for heavy inertia
            }
        });

        // Current: Top Center

        // Phase 1: Move to Bottom Right (Slower transition)
        tl.to(noticeRef.current, {
            top: "85vh",
            left: "90vw",
            xPercent: -100,
            duration: 5, // Extended duration
            ease: "power1.inOut"
        });

        // HOLD Phase 1 (Stay at Bottom Right for a while)
        tl.to({}, { duration: 2 }); 

        // Phase 2: Move to Top Left (Slower transition)
        tl.to(noticeRef.current, {
            top: "10vh",
            left: "5vw",
            xPercent: 0,
            duration: 5, // Extended duration
            ease: "power1.inOut"
        });

        // HOLD Phase 2 (Stay at Top Left for a while)
        tl.to({}, { duration: 2 });

        // Phase 3: Move to Bottom Center (Slower transition)
        tl.to(noticeRef.current, {
            top: "82vh", 
            left: "50%",
            xPercent: -50,
            duration: 5, // Extended duration
            ease: "power1.inOut"
        });

        // Phase 4: Expansion at Bottom
        tl.to(expandedTextRef.current, {
            height: "auto",
            opacity: 1,
            marginTop: "12px",
            duration: 0.5,
            ease: "power2.out"
        }, ">-0.2"); // Overlap slightly with movement

    }, { scope: noticeRef });

    return (
        <div 
            ref={noticeRef} 
            className="fixed top-[5vh] left-1/2 -translate-x-1/2 z-50 pointer-events-none mix-blend-difference flex flex-col items-center whitespace-nowrap"
        >
            <div className={`transition-all duration-300 ${isScrambling ? 'bg-red-500/20' : 'bg-red-500/10'} border border-red-500/50 backdrop-blur-sm px-4 py-3 rounded-lg max-w-[90vw] md:max-w-lg text-center`}>
                <p 
                    ref={textRef}
                    className="font-mono text-[10px] md:text-xs text-red-500 animate-pulse uppercase tracking-widest"
                >
                    {displayText}
                </p>
                <div ref={expandedTextRef} className="h-0 opacity-0 overflow-hidden text-red-400 font-serif italic text-xs leading-relaxed whitespace-normal">
                    My work is reserved for clients who understand the value of clear scope, decisive execution, and independent delivery.
                </div>
            </div>
        </div>
    );
};

export default FloatingNotice;
