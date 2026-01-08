import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
            ease: "power3.out"
        });
    });

    return (
        <section id="contact" className="py-32 px-6 md:px-12 bg-dark text-light flex flex-col items-center justify-center text-center">
            <div className="max-w-4xl mx-auto contact-reveal">
                <span className="text-accent uppercase tracking-widest text-sm font-bold mb-8 block">Next Steps</span>
                <h2 className="text-5xl md:text-7xl font-serif mb-12 leading-tight">
                    Have a project in mind? <br/> Let's build something.
                </h2>
                <div className="flex flex-col md:flex-row gap-8 md:gap-16 justify-center items-center">
                    <a href="https://www.upwork.com/freelancers/~01cb8d5ad5d6dc9571" target="_blank" rel="noopener noreferrer" className="text-2xl md:text-3xl font-mono uppercase tracking-widest hover:text-accent transition-colors">
                        [ Upwork ]
                    </a>
                    <a href="https://x.com/lxppyter" target="_blank" rel="noopener noreferrer" className="text-2xl md:text-3xl font-mono uppercase tracking-widest hover:text-accent transition-colors">
                        [ X ]
                    </a>
                    <a href="https://www.linkedin.com/in/lxppyter" target="_blank" rel="noopener noreferrer" className="text-2xl md:text-3xl font-mono uppercase tracking-widest hover:text-accent transition-colors">
                        [ LinkedIn ]
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
