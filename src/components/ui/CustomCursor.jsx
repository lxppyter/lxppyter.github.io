import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
    const followerRef = useRef(null);
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        if (isHovering) {
            gsap.to(followerRef.current, {
                scale: 1.2,
                duration: 0.3,
                ease: "power2.out"
            });
        } else {
            gsap.to(followerRef.current, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        }
    }, [isHovering]);

    useEffect(() => {
        const moveCursor = (e) => {
             gsap.to(followerRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0, // Instant follow for native feel
             });
        };

        const handleMouseEnter = () => setIsHovering(true);
        const handleMouseLeave = () => setIsHovering(false);

        const targets = document.querySelectorAll('a, button, .cursor-hover');
        targets.forEach(el => {
            el.addEventListener('mouseenter', handleMouseEnter);
            el.addEventListener('mouseleave', handleMouseLeave);
        });

        window.addEventListener('mousemove', moveCursor);
        
        const observer = new MutationObserver(() => {
             const newTargets = document.querySelectorAll('a, button, .cursor-hover');
             newTargets.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
                el.addEventListener('mouseenter', handleMouseEnter);
                el.addEventListener('mouseleave', handleMouseLeave);
             });
        });
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
             targets.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
            observer.disconnect();
        };
    }, []);

    return (
        <div 
            ref={followerRef} 
            className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block" // Use top-left origin? No, standard cursor is top-left.
            style={{ transformOrigin: "top left" }}
        >
            {/* Custom Arrow SVG */}
            <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8 text-accent fill-accent" // Green filled
            >
                <path 
                    d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z" 
                    stroke="currentColor" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                />
            </svg>
        </div>
    );
};

export default CustomCursor;
