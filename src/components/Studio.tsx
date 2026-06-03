import { motion } from "motion/react";
import { Compass, Calendar, Award, MapPin } from "lucide-react";
import { useState } from "react";

export default function Studio() {
  const [activeStoryTab, setActiveStoryTab] = useState<"origins" | "awards" | "philosophy">("origins");

  return (
    <section
      className="py-24 sm:py-32 px-6 md:px-12 bg-white border-y border-black/5 scroll-mt-24 text-left"
      id="studio"
    >
      <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Left Side: Tech Lab Portrait Visual */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-5/12 aspect-[3/4] overflow-hidden relative bg-neutral-100 group border border-neutral-200"
        >
          <div className="absolute inset-0 bg-neutral-900/10 z-10 transition-colors group-hover:bg-transparent duration-500" />
          <img
            src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=1200"
            alt="MechTech Solutions Testing Lab Jabalpur"
            className="w-full h-full object-cover grayscale-[25%] group-hover:grayscale-0 transition-all duration-[2.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-103"
            referrerPolicy="no-referrer"
          />
          {/* Coordinates sticker */}
          <div className="absolute bottom-6 left-6 z-20 px-3.5 py-1.5 bg-neutral-950/90 text-white text-[9px] uppercase tracking-widest font-mono border border-black/10">
            JABALPUR — Vijaynagar / MP
          </div>
        </motion.div>

        {/* Right Side: Narrative and Interactive Stories */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-7/12 space-y-10"
        >
          <div className="space-y-4">
            <span className="text-[10px] uppercase tracking-widest text-[#171717]/40 font-normal block">
              The Company
            </span>
            <h2 className="font-serif text-3.5xl md:text-5xl leading-tight tracking-tight font-light text-[#171717] max-w-xl">
              "Technology that responds to the scale of your assets, and the{" "}
              <span className="italic text-neutral-500 font-light">safety of those who rely on them.</span>"
            </h2>
          </div>

          {/* Interactive Navigation Details within Studio section */}
          <div className="border-b border-black/5 flex items-center gap-6">
            <button
               onClick={() => setActiveStoryTab("origins")}
               className={`pb-3 text-xs uppercase tracking-widest transition-all cursor-pointer focus:outline-none ${
                 activeStoryTab === "origins"
                   ? "font-medium text-neutral-950 border-b-2 border-neutral-950"
                   : "font-light text-neutral-400 hover:text-neutral-700"
               }`}
            >
              Origins
            </button>
            <button
               onClick={() => setActiveStoryTab("awards")}
               className={`pb-3 text-xs uppercase tracking-widest transition-all cursor-pointer focus:outline-none ${
                 activeStoryTab === "awards"
                   ? "font-medium text-neutral-950 border-b-2 border-neutral-950"
                   : "font-light text-neutral-400 hover:text-neutral-700"
               }`}
            >
              Milestones
            </button>
            <button
               onClick={() => setActiveStoryTab("philosophy")}
               className={`pb-3 text-xs uppercase tracking-widest transition-all cursor-pointer focus:outline-none ${
                 activeStoryTab === "philosophy"
                   ? "font-medium text-neutral-950 border-b-2 border-neutral-950"
                   : "font-light text-neutral-400 hover:text-neutral-700"
               }`}
            >
              Our Promise
            </button>
          </div>

          {/* Story Container Grid */}
          <div className="min-h-[160px]">
            {activeStoryTab === "origins" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4 text-left"
              >
                <div className="flex items-center gap-2 mb-2 bg-teal-500/10 border border-teal-500/20 px-3 py-1.5 w-fit rounded-sm">
                  <span className="text-teal-700 font-bold text-xs">★ 4.9</span>
                  <span className="text-neutral-500 text-[10px] uppercase tracking-wider font-mono">
                    298 Verified Reviews
                  </span>
                </div>
                <p className="font-sans text-sm text-[#171717]/60 leading-relaxed max-w-xl font-light">
                  Located near Shivsagar Hospital, beside Shivani Plywood in Vijaynagar, Jabalpur, <strong>MechTech Solutions</strong> is Central India's premier high-tech enterprise for GPS vehicle tracking, CCTV surveillance, and secure IT grid integration. Operating on core values of high-speed packet transmission, continuous uptime, and relentless security protection, we defend regional commercial fleets.
                </p>
                <p className="font-sans text-sm text-[#171717]/60 leading-relaxed max-w-xl font-light">
                  Our lab features live telemetry simulations and high-definition IP video management hubs. We integrate enterprise-grade micro-controllers, multi-frequency GPS transponders, and bulletproof local server backup storage to ensure your corporate security grid operates without compromise.
                </p>
              </motion.div>
            )}

            {activeStoryTab === "awards" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                <div className="flex gap-4 items-start">
                  <Award size={18} className="text-amber-500 mt-1 shrink-0" />
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-800">
                      Telemetry Integrator of the Year
                    </h4>
                    <span className="text-[10px] uppercase font-mono text-neutral-400 block mb-1">
                      Central India Tech Forum
                    </span>
                    <p className="text-xs text-neutral-500 font-light leading-relaxed">
                      Lauded for state-of-the-art dual-frequency GPS receivers and high precision route mapping software.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Compass size={18} className="text-amber-500 mt-1 shrink-0" />
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-800">
                      Top Fleet Management Specialist
                    </h4>
                    <span className="text-[10px] uppercase font-mono text-neutral-400 block mb-1">
                      Madhya Pradesh Trade Expo
                    </span>
                    <p className="text-xs text-neutral-500 font-light leading-relaxed">
                      Exhibited live remote fuel sensor analytics and vehicle diagnostic adapters for bulk transports.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start animate-delay-100">
                  <Calendar size={18} className="text-amber-500 mt-1 shrink-0" />
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-800">
                      Vijaynagar Headquarters
                    </h4>
                    <span className="text-[10px] uppercase font-mono text-neutral-400 block mb-1">
                      Operating Hours
                    </span>
                    <p className="text-xs text-neutral-500 font-light leading-relaxed">
                      Open daily Wednesday – Tuesday, 10:00 am – 9:00 pm (Sunday Closed) to assist fleet managers and retail buyers.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start animate-delay-100">
                  <MapPin size={18} className="text-amber-500 mt-1 shrink-0" />
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-800">
                      Certified Sourcing
                    </h4>
                    <span className="text-[10px] uppercase font-mono text-neutral-400 block mb-1">
                      Global Component Sourcing
                    </span>
                    <p className="text-xs text-neutral-500 font-light leading-relaxed">
                      Sourcing industrial GPS transponders and high-aperture Sony sensor domes directly for absolute precision.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeStoryTab === "philosophy" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <p className="font-sans text-sm text-[#171717]/60 leading-relaxed max-w-xl font-light">
                  We commit to executing only high-standard custom fleet deployments and critical corporate surveillance installs. This ensures our certified engineers can personally monitor transmission pings, vehicle ignition relay safety loops, and high-speed local network loads to maintain maximum uptime.
                </p>
                <div className="pt-4 flex items-center gap-6">
                  <div>
                    <span className="text-xs font-bold text-neutral-900 block">M. K. Patel</span>
                    <span className="text-[10px] uppercase text-neutral-400 font-mono tracking-widest block">
                      PRINCIPAL SYSTEMS ARCHITECT &amp; OWNER
                    </span>
                  </div>
                  <div className="w-px h-8 bg-neutral-200" />
                  <div>
                    <span className="text-xs font-bold text-neutral-900 block">R. Sharma</span>
                    <span className="text-[10px] uppercase text-neutral-400 font-mono tracking-widest block">
                      LEAD TELEMETRY &amp; GPS SPECIALIST
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
