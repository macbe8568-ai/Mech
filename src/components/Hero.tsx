import { motion } from "motion/react";

export default function Hero() {
  const handleScrollDown = () => {
    const philosophySection = document.getElementById("philosophy");
    if (philosophySection) {
      philosophySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-[#171717]" id="hero">
      {/* Immersive Background Image Container with Continuous Scale Transition */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <motion.img
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=1600"
          alt="Advanced GPS Fleet Tracking & CCTV surveillance by MechTech Solutions"
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Main Copy Area */}
      <div className="relative z-20 text-center text-white px-4 max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl md:text-7xl lg:text-8.5xl leading-none tracking-tight mb-8 font-light"
        >
          Precision Tech Systems <br />
          <span className="italic font-light text-neutral-300">Engineered to Protect</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans text-[11px] md:text-xs font-normal tracking-widest max-w-xl mx-auto text-white/70 uppercase"
        >
          Advanced GPS Fleet Tracking, High-Definition CCTV &amp; Security Automation — Jabalpur, MP
        </motion.p>

        {/* Dynamic Downward Pointer */}
        <motion.button
          onClick={handleScrollDown}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="absolute bottom-[-18vh] left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 cursor-pointer focus:outline-none group"
          aria-label="Scroll down to the philosophy"
        >
          <div className="h-12 w-[1px] bg-white/20 group-hover:bg-white/50 transition-colors duration-400" />
          <span className="text-[9px] uppercase tracking-widest font-light text-white/50 group-hover:text-white transition-colors duration-400">
            Scroll down
          </span>
        </motion.button>
      </div>

      {/* Decorative vertical rails reminiscent of architectural drafting drafts */}
      <div className="absolute left-6 md:left-12 bottom-12 z-20 hidden md:flex items-center gap-3">
        <span className="text-[10px] uppercase font-mono tracking-widest text-white/30">MECHTECH SOLUTIONS</span>
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500/80 animate-pulse" />
      </div>
      <div className="absolute right-6 md:right-12 bottom-12 z-20 hidden md:flex items-center gap-3">
        <span className="text-[10px] uppercase font-mono tracking-widest text-white/30">SECURE EST.</span>
      </div>
    </header>
  );
}
