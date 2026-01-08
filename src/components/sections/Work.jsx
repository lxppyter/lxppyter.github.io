import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';

import apiDevImg from '../../assets/projects/api-dev.png';
import uniemImg from '../../assets/projects/uniem.png';
import kisaguImg from '../../assets/projects/kisagu.png';
import bunelaImg from '../../assets/projects/bunela.png';
import algoOpsImg from '../../assets/projects/algo-ops.png';
import ottricImg from '../../assets/projects/ottric.png';

const projects = [
    {
        id: 1,
        title: "Uniem API",
        category: "API Development",
        stack: "JS • NodeJS • ExpressJS • MongoDB • JWT",
        image: apiDevImg,
        codeLink: "https://github.com/lxppyter/uniem-api-development",
        previewLink: "https://uniem.co/"
    },
    {
        id: 2,
        title: "Uniem SaaS",
        category: "Full-Stack SaaS Development",
        stack: "TS • NestJS • NextJS • PostgreSQL",
        image: uniemImg,
        codeLink: "https://github.com/lxppyter#-private-projects-showcase",
        previewLink: "https://github.com/lxppyter#-uniem-saas---the-comprehensive-social-learning-platform"
    },
    {
        id: 3,
        title: "Kisagu",
        category: "AI Security Platform",
        stack: "NextJS • TailwindCSS • GSAP • TS",
        image: kisaguImg,
        codeLink: "https://github.com/lxppyter/kisagu",
        previewLink: "https://kisagu.netlify.app"
    },
    {
        id: 4,
        title: "Bunela",
        category: "Word Learning App",
        stack: "NextJS • Framer • Zod • Express • MongoDB • TS",
        image: bunelaImg,
        codeLink: "https://github.com/lxppyter/bunela",
        previewLink: null
    },
    {
        id: 5,
        title: "AlgoOps",
        category: "DSA & Database",
        stack: "TS • Framer • Shiki • NextJS",
        image: algoOpsImg,
        codeLink: "https://github.com/lxppyter/algo-ops",
        previewLink: "https://algo-ops.netlify.app"
    },
    {
        id: 6,
        title: "Ottric.",
        category: "Security for Everyone",
        stack: "NextJS • Express • PostgreSQL • TS",
        image: ottricImg,
        codeLink: "https://github.com/lxppyter#-private-projects-showcase",
        previewLink: "https://github.com/lxppyter#%EF%B8%8F-ottric---software-supply-chain-security-platform"
    }
];

const Work = () => {
    const componentRef = useRef(null);
    const revealRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(null);

    useEffect(() => {
        // Move reveal image with cursor
        const moveReveal = (e) => {
            gsap.to(revealRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.5,
                ease: "power2.out"
            });
        };

        window.addEventListener('mousemove', moveReveal);
        return () => window.removeEventListener('mousemove', moveReveal);
    }, []);

    const handleMouseEnter = (index) => {
        setActiveIndex(index);
        gsap.to(revealRef.current, {
            scale: 1,
            opacity: 1,
            duration: 0.3,
            ease: "power2.out"
        });
    };

    const handleMouseLeave = () => {
        setActiveIndex(null);
        gsap.to(revealRef.current, {
            scale: 0.5,
            opacity: 0,
            duration: 0.3,
            ease: "power2.out"
        });
    };

    return (
        <section ref={componentRef} id="work" className="py-20 bg-dark text-light relative overflow-hidden">
            
            {/* Floating Reveal Image */}
            <div 
                ref={revealRef}
                className="fixed top-0 left-0 w-[640px] aspect-video rounded-none border-2 border-white overflow-hidden pointer-events-none z-30 opacity-0 -translate-x-1/2 -translate-y-1/2 hidden md:block bg-dark mix-blend-normal"
                style={{ transform: "translate(-50%, -50%) scale(0.5)" }}
            >
                {projects.map((project, index) => (
                     <img 
                        key={project.id}
                        src={project.image} 
                        alt={project.title}
                        className={`absolute inset-0 w-full h-full object-cover block ${activeIndex === index ? 'opacity-100' : 'opacity-0'}`}
                     />
                ))}
            </div>

            <div className="w-full">
                <div className="px-6 md:px-12 mb-6 border-b border-white/10 pb-4 flex justify-between items-end">
                     <h2 className="text-sm font-sans uppercase tracking-widest text-accent">Selected Work</h2>
                     <span className="text-sm font-mono text-gray-500">[ {projects.length} ]</span>
                </div>

                <div className="px-6 md:px-12 mb-8 flex justify-end">
                    <p className="font-serif italic text-white/50 text-right text-lg md:text-xl">
                        I forge systems that do not just function—they obey.
                    </p>
                </div>

                <div className="flex flex-col w-full border-t-2 border-white/20">
                    {projects.map((project, index) => (
                        <div 
                            key={project.id} 
                            className="group w-full py-12 md:py-20 border-b-2 border-white/20 hover:bg-white hover:text-dark transition-colors duration-0 cursor-none relative z-20 flex flex-col md:flex-row items-start md:items-center justify-between px-6 md:px-12"
                            onMouseEnter={() => handleMouseEnter(index)}
                            onMouseLeave={handleMouseLeave}
                        >
                            <span className="font-mono text-2xl md:text-3xl mb-4 md:mb-0 opacity-50 group-hover:opacity-100 transition-opacity">
                                {(index + 1).toString().padStart(2, '0')}
                            </span>
                            
                            <h3 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-none transition-transform duration-300 group-hover:translate-x-10 text-center md:text-left flex-1 mx-4 md:mx-12">
                                {project.title}
                            </h3>
                            
                            <div className="mt-4 md:mt-0 flex flex-col items-end opacity-100 transition-opacity duration-0 self-start md:self-center">
                                <span className="border border-current rounded-full px-4 py-1 font-mono text-xs uppercase tracking-wider mb-2">
                                    {project.category}
                                </span>
                                <span className="font-mono text-[10px] md:text-xs text-gray-500 uppercase tracking-widest mb-2">
                                    {project.stack}
                                </span>
                                <div className="flex gap-4">
                                    {project.codeLink ? (
                                        <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] md:text-xs uppercase tracking-widest hover:text-accent transition-colors z-20">
                                            [ Code ]
                                        </a>
                                    ) : (
                                        <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-gray-600 cursor-not-allowed hover:shake z-20" title="Code not available">
                                            [ Code ]
                                        </span>
                                    )}
                                    
                                    {project.previewLink ? (
                                        <a href={project.previewLink} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] md:text-xs uppercase tracking-widest hover:text-accent transition-colors z-20">
                                            [ Preview ]
                                        </a>
                                    ) : (
                                        <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-gray-600 cursor-not-allowed hover:shake z-20" title="Preview not available">
                                            [ Preview ]
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;
