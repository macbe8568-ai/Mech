import { motion } from "motion/react";
import { Compass, Sparkles, Sliders } from "lucide-react";
import { useState } from "react";

export default function Philosophy() {
  const [activeHighlight, setActiveHighlight] = useState<"heritage" | "precision" | "legacy" | null>(null);

  const highlights = {
    heritage: {
      title: "Absolute Reliability",
      description: "Utilizing industrial-grade GPS tracking matrices and multi-channel secure cloud software tailored to continuous duty cycles in Central India's hot climate.",
      icon: <Compass size={16} className="text-amber-500" />
    },
    precision: {
      title: "Real-Time Telemetry",
      description: "Configured with sub-second transmission limits, smart path smoothing algorithms, anti-jamming signals, and direct vehicle ignition isolation systems.",
      icon: <Sliders size={16} className="text-amber-500" />
    },
    legacy: {
      title: "Encrypted Security",
      description: "Military-grade AES encryption across video streaming signals, ensuring your business's surveillance captures and camera nodes stay entirely secure.",
      icon: <Sparkles size={16} className="text-amber-500" />
    }
  };

  return (
    <section
      className="py-24 sm:py-32 md:py-40 px-6 md:px-12 text-center max-w-screen-xl border-b border-black/5 mx-auto scroll-mt-20"
      id="philosophy"
    >
      <div className="max-w-4xl mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-neutral-400 block font-normal">
            The Philosophy
          </span>
          <p className="font-serif text-2.5xl sm:text-4xl md:text-5xl leading-tight text-neutral-950 font-light tracking-tight">
            We do not simply sell equipment. We orchestrate failsafe security grids that protect your commercial assets and logistics. Each installation is a synthesis of{" "}
            <span className="italic text-neutral-500 font-light">advanced hardware</span> and absolute software precision.
          </p>
        </motion.div>

        {/* Interactive Highlight Toggles */}
        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.2
              }
            }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left"
        >
          {(Object.keys(highlights) as Array<keyof typeof highlights>).map((key) => (
            <motion.button
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
              key={key}
              onClick={() => setActiveHighlight(activeHighlight === key ? null : key)}
              className={`p-6 border transition-all duration-300 relative group cursor-pointer ${
                activeHighlight === key
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-200 bg-white hover:border-neutral-400 text-neutral-900"
              }`}
              id={`phil-${key}-btn`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-neutral-400 group-hover:text-amber-500 transition-colors">
                  {key === "heritage" ? "I" : key === "precision" ? "II" : "III"}
                </span>
                {highlights[key].icon}
              </div>
              <h3 className="font-serif text-lg tracking-wide font-normal mb-1">
                {highlights[key].title}
              </h3>
              <p className="text-[10px] uppercase tracking-widest text-[#171717]/40 block group-hover:text-amber-400 transition-colors">
                {activeHighlight === key ? "Minimize" : "Explore properties"}
              </p>

              {/* Explorable drawer effect */}
              {activeHighlight === key && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 pt-4 border-t border-white/10 text-xs text-neutral-300 leading-relaxed font-light"
                >
                  {highlights[key].description}
                </motion.div>
              )}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
