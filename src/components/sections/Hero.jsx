import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const containerRef = useRef(null);
    const text1Ref = useRef(null);
    const text2Ref = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        // Initial Reveal
        tl.fromTo(".hero-char", {
            y: 400,
            opacity: 0,
            rotateZ: 20
        }, {
            y: 0,
            opacity: 1,
            rotateZ: 0,
            duration: 1.5,
            stagger: 0.05,
            ease: "power4.out",
        });

        // Scroll Parallax / Kinetic Effect
        gsap.to(text1Ref.current, {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 1,
            },
            xPercent: 20,
            autoAlpha: 0.5
        });

        gsap.to(text2Ref.current, {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 1,
            },
            xPercent: -20,
            autoAlpha: 0.5
        });

    }, { scope: containerRef });

    const splitText = (text) => {
        return text.split("").map((char, index) => (
            <span key={index} className="hero-char inline-block">{char}</span>
        ));
    };

    return (
        <section ref={containerRef} className="h-screen flex flex-col justify-center overflow-hidden relative">
             {/* Abstract Background Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-accent/20 rounded-full blur-[100px] animate-pulse pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center justify-center">
                <div ref={text1Ref} className="overflow-hidden whitespace-nowrap">
                    <h1 className="text-[15vw] leading-[0.8] font-serif font-bold tracking-tighter mix-blend-difference text-white">
                        {splitText("CREATIVE")}
                    </h1>
                </div>
                <div ref={text2Ref} className="overflow-hidden whitespace-nowrap">
                    <h1 className="text-[15vw] leading-[0.8] font-serif font-bold tracking-tighter opacity-80 text-transparent stroke-white stroke-2" style={{ WebkitTextStroke: "2px white" }}>
                        {splitText("DEVELOPER")}
                    </h1>
                </div>
                
                <p className="mt-8 text-lg md:text-2xl font-serif italic text-white/60 text-center max-w-3xl mix-blend-difference">
                    A sovereign creator who bends abstract chaos into absolute order.
                </p>
            </div>

            <div className="absolute bottom-12 left-6 md:left-12 flex justify-between w-[calc(100%-3rem)] md:w-[calc(100%-6rem)] mix-blend-difference text-white">
                <span className="font-sans text-sm uppercase tracking-widest">Based in Universe</span>
                <span className="font-sans text-sm uppercase tracking-widest animate-bounce">Scroll</span>
            </div>
        </section>
    );
};

export default Hero;
