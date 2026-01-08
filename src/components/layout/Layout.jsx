import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css'; 
import Navbar from './Navbar';
import CustomCursor from '../ui/CustomCursor';
import Preloader from '../ui/Preloader';

const Layout = ({ children }) => {
  const [isLoading, setIsLoading] = React.useState(true);

  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
// ... existing lenis config
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-dark text-light font-sans selection:bg-accent selection:text-dark">
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      <div className="grain-overlay"></div>
      <Navbar />
      <CustomCursor />
      <main className="w-full">
        {children}
      </main>
    </div>
  );
};

export default Layout;
