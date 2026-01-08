import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Preloader = ({ onComplete }) => {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const [displayText, setDisplayText] = useState("INITIALIZING");
    const [progress, setProgress] = useState(0);

    React.useEffect(() => {
        const interval = setInterval(() => {
            const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+-=[]{}|;:,.<>?";
            const target = "INITIALIZING";
            
            setDisplayText(current => {
                if (current === target) {
                    clearInterval(interval);
                    return target;
                }
                
                return target.split('').map((char, index) => {
                    if (Math.random() < (progress / 100)) {
                        return target[index];
                    }
                    return chars[Math.floor(Math.random() * chars.length)];
                }).join('');
            });
        }, 50);

        return () => clearInterval(interval);
    }, [progress]);

    // Scramble Text Effect hooked to progress
    useGSAP(() => {
        const tl = gsap.timeline({
            onComplete: onComplete
        });

        // Counter Animation
        const counter = { val: 0 };
        tl.to(counter, {
            val: 100,
            duration: 2,
            ease: "power2.inOut",
            onUpdate: () => {
                setProgress(Math.floor(counter.val));
            }
        });

        // Slide Up
        tl.to(textRef.current, {
            y: -50,
            opacity: 0,
            duration: 0.5,
            ease: "power2.in"
        });

        tl.to(containerRef.current, {
            yPercent: -100,
            duration: 1,
            ease: "power4.inOut"
        });

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="fixed inset-0 bg-dark z-[10000] flex flex-col justify-between p-4 md:p-8 cursor-wait overflow-hidden">
            {/* Scanline Overlay */}
            <div className="absolute inset-0 pointer-events-none z-10 opacity-20" 
                 style={{ 
                    backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
                    backgroundSize: '100% 2px, 3px 100%'
                 }}
            />

            {/* Header */}
            <div className="flex justify-between items-start border-b border-white/20 pb-4 relative z-20">
                <div className="flex flex-col">
                    <span className="font-mono text-xs md:text-sm font-bold text-white/70 uppercase tracking-tighter">System Boot // v.2.0.4</span>
                    <span className="font-mono text-xs md:text-sm text-green-500 uppercase tracking-widest mt-1">Memory Check: OK</span>
                </div>
                <div className="flex gap-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse delay-75"></div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-150"></div>
                </div>
            </div>

            {/* Central Big Text with Glitch Effect */}
            <div ref={textRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center z-20">
                 <h1 className="text-[12vw] font-black font-sans leading-none tracking-tighter text-white select-none relative inline-block mix-blend-difference animate-pulse">
                    {displayText}
                 </h1>
            </div>

            {/* Footer / Progress */}
            <div className="w-full relative z-20">
                <div className="flex justify-between items-end mb-2">
                     <span className="font-mono text-6xl md:text-8xl font-black text-white/90 tracking-tighter leading-none">
                        {progress < 10 ? `0${progress}` : progress}%
                     </span>
                     <span className="font-mono text-xs font-bold text-white/50 uppercase mb-2 animate-pulse">
                        Initializing...
                     </span>
                </div>
                
                <div className="w-full h-1 bg-white/10">
                    <div 
                        className="h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" 
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>
        </div>
    );

};

export default Preloader;
