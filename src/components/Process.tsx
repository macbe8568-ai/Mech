import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, HelpCircle, CheckCircle2, ChevronDown, ChevronUp } from "lucide-react";
import { PROCESS_STEPS } from "../data";

export default function Process() {
  const [expandedStep, setExpandedStep] = useState<string | null>("step-1");

  const toggleStep = (id: string) => {
    setExpandedStep(expandedStep === id ? null : id);
  };

  return (
    <section
      id="process"
      className="py-24 sm:py-32 px-6 md:px-12 max-w-[1920px] mx-auto border-b border-black/5 bg-[#FAFAFA] scroll-mt-24 text-left"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        
        {/* Left Side: Explanatory Title Block */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 flex flex-col justify-between"
        >
          <div className="space-y-6">
            <span className="text-[10px] uppercase tracking-widest text-[#171717]/40 block font-normal">
              Methodology
            </span>
            <h2 className="font-serif text-3.5xl sm:text-4.5xl md:text-5xl tracking-tight font-light leading-tight">
              Systems &amp; <br />
              <span className="italic text-neutral-500 font-light">Engineering</span>
            </h2>
            <p className="font-sans text-xs text-neutral-500 leading-relaxed max-w-sm font-light">
              We manage every project as a strict, four-stage engineering sequence. This process ensures perfect alignment of tracking parameters and robust camera layouts.
            </p>
          </div>

          {/* Sourced coordinates badge */}
          <div className="hidden lg:flex items-center gap-2.5 pt-8">
            <HelpCircle size={14} className="text-neutral-400" />
            <span className="text-[10px] uppercase tracking-wider font-mono text-neutral-400">
              AVERAGE DEPLOYMENT TERM: 1–3 BUSINESS DAYS
            </span>
          </div>
        </motion.div>

        {/* Right Side: Stepped timeline list */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-8 space-y-4"
        >
          {PROCESS_STEPS.map((step) => {
            const isExpanded = expandedStep === step.id;

            return (
              <div
                key={step.id}
                className={`border-b border-black/10 pb-6 pt-2 transition-all duration-300 ${
                  isExpanded ? "bg-white/40 px-6 border-l-2 border-neutral-900 shadow-xs" : "px-0"
                }`}
                id={`process-step-${step.id}`}
              >
                <button
                  onClick={() => toggleStep(step.id)}
                  className="w-full flex items-start justify-between text-left focus:outline-none cursor-pointer group"
                >
                  <div className="flex gap-6 md:gap-10">
                    {/* Index / Step Number */}
                    <span className="font-serif text-3xl font-light tracking-tight text-neutral-300 italic group-hover:text-amber-500 transition-colors">
                      {step.stepNumber}
                    </span>
                    
                    {/* Title and Short Intro */}
                    <div className="space-y-2">
                      <h3 className="text-xs uppercase tracking-widest font-semibold text-neutral-800">
                        {step.title}
                      </h3>
                      <p className="font-sans text-sm text-[#171717]/60 max-w-xl leading-relaxed font-light">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Collapse / Expand Pointer Icon */}
                  <div className="text-neutral-300 group-hover:text-neutral-600 transition-colors mt-1">
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </button>

                {/* Animated disclosure */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pl-14 md:pl-20 pr-4 pt-6 pb-2 space-y-4">
                        <span className="text-[10px] uppercase tracking-widest text-[#171717]/40 block font-normal">
                          Phase Deliverables &amp; Milestones
                        </span>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {step.details.map((detail, idx) => (
                            <motion.li
                              key={idx}
                              initial={{ x: -10, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: idx * 0.1 }}
                              className="flex items-start gap-3"
                            >
                              <CheckCircle2 size={13} className="text-amber-500 mt-1 shrink-0" />
                              <span className="text-xs text-neutral-600 font-light leading-relaxed">
                                {detail}
                              </span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
