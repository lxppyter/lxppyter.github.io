import React from 'react';

const Footer = () => {
    const [time, setTime] = React.useState("");

    React.useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(now.toLocaleTimeString('en-US', { hour12: false, timeZone: 'UTC' }));
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <footer className="py-8 px-4 md:px-6 bg-dark text-gray-600 text-xs font-mono tracking-widest border-t border-gray-900/50">
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                
                {/* Left: Copyright */}
                <div className="flex justify-center md:justify-start">
                    <span>&copy; {new Date().getFullYear()} lxppyter. | All Rights Reserved.</span>
                </div>

                {/* Center: Warning */}
                <div className="flex justify-center text-center">
                    <span>PLEASE DO NOT COPY MY WORK. BE ORIGINAL.</span>
                </div>

                {/* Right: Telemetry */}
                <div className="flex justify-center md:justify-end">
                    <div className="flex gap-4 md:gap-8 items-center bg-gray-900/30 px-4 py-2 rounded-full border border-gray-800/50">
                        <span className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                            SYS: ONLINE
                        </span>
                        <span className="text-gray-500 hidden lg:inline">
                            LOC: UNIVERSE
                        </span>
                        <span className="text-gray-500">
                            UTC: {time}
                        </span>
                        <span className="text-gray-500 hidden xl:inline">
                            VER: 0x1.A-9
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
