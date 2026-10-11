import React from "react";

const Footer = () => {
  const [time, setTime] = React.useState("");

  React.useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", { hour12: false, timeZone: "UTC" }),
      );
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
          <span>
            &copy; {new Date().getFullYear()} lxppyter. | All Rights Reserved.
          </span>
        </div>

        {/* Center: Warning */}
        <div className="flex justify-center text-center text-white">
          <span>
            All specifications, research, and technical assets are proprietary
            to lxppyter. Derive your own reasoning.
          </span>
        </div>

        {/* Right: Telemetry */}
        <div className="flex justify-center md:justify-end">
          <div className="flex gap-4 md:gap-6 items-center bg-dark/80 px-4 py-2 rounded-none border border-white/10 font-mono text-xs tracking-widest text-gray-400">
            <span className="flex items-center gap-2 text-white font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
              STATUS: ACTIVE_RESEARCH
            </span>
            <span className="text-gray-600 hidden lg:inline">|</span>
            <span className="text-gray-400">UTC: {time}</span>
            <span className="text-gray-600 hidden xl:inline">|</span>
            <span className="text-gray-500 hidden xl:inline">
              [ JUST THE SOURCE ]
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
