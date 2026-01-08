import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
            y: e.clientY - rect.top
        });
    };

    return (
        <section id="about" ref={sectionRef} className="py-32 px-6 md:px-12 bg-dark/50" onMouseMove={handleMouseMove} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-4 flex flex-col justify-between">
                    <h2 className="text-sm font-sans uppercase tracking-widest text-accent mb-4">Who I am</h2>
                </div>
                <div className="md:col-span-8 relative group cursor-none" ref={textContainerRef}>
                    {/* Layer 1: Professional Bio (Bottom) */}
                    <div className="relative z-10">
                         <p className="text-3xl md:text-5xl font-serif leading-tight">
                            A designer and developer who operates with <span className="text-white italic">absolute control</span> over custom software and web systems, crafting digital products tailored precisely to their purpose.
                        </p>
                        <p className="text-lg text-gray-400 mt-12 max-w-2xl font-sans">
                            Combines <span className="text-white">strategic clarity</span>, <span className="text-white">visual discipline</span>, and <span className="text-white">technical authority</span> to transform abstract requirements into resilient, high-impact digital experiences. Works end-to-end, where intent becomes structure and systems simply function.
                        </p>
                    </div>

                    {/* Layer 2: Alternate Bio (Top - Masked) */}
                    <div 
                        className="absolute inset-0 z-20 pointer-events-none"
                        style={{
                            clipPath: isHovered 
                                ? `circle(200px at ${maskPosition.x}px ${maskPosition.y}px)` 
                                : `circle(0px at ${maskPosition.x}px ${maskPosition.y}px)`,
                        }}
                    >
                        <div 
                            className="w-full h-full bg-dark transition-transform duration-300 ease-out" 
                            style={{
                                transform: isHovered ? 'scale(1.05)' : 'scale(1)'
                            }}
                        > 
                             <p className="text-3xl md:text-5xl font-serif leading-tight text-accent">
                                Thrives in isolation, where complex database systems are shaped, stabilized, and optimized through <span className="text-accent italic">absolute technical control</span>.
                            </p>
                            <p className="text-lg text-accent mt-12 max-w-2xl font-sans font-bold">
                                Solves high-impact data problems with clarity, depth, and uncompromising precision, ensuring reliability, performance, and security at scale.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
