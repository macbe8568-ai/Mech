import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Layers, Globe, Star, Info, Hammer, Check } from "lucide-react";
import { MATERIALS } from "../data";
import { Material } from "../types";

export default function MaterialsSection() {
  const [selectedMat, setSelectedMat] = useState<Material>(MATERIALS[0]);
  
  // Custom System Assembler State
  const [chosenHardware, setChosenHardware] = useState<string>("mat-gps-tracker");
  const [chosenSoftware, setChosenSoftware] = useState<string>("mat-tracking-engine");
  const [chosenAccessory, setChosenAccessory] = useState<string>("mat-mounts");

  const hardwareOptions = MATERIALS.filter((m) => m.category === "hardware" || m.category === "security");
  const softwareOptions = MATERIALS.filter((m) => m.category === "software");
  const accessoryOptions = MATERIALS.filter((m) => m.category === "sensors" || m.id === "mat-mounts");

  // Lookup chosen materials for visualizer
  const activeHardware = MATERIALS.find((m) => m.id === chosenHardware) || MATERIALS[0];
  const activeSoftware = MATERIALS.find((m) => m.id === chosenSoftware) || MATERIALS[1];
  const activeAccessory = MATERIALS.find((m) => m.id === chosenAccessory) || MATERIALS[4];

  return (
    <section className="py-24 sm:py-32 bg-[#FFFFFF] border-y border-black/5 scroll-mt-24" id="materials">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center md:text-left max-w-2xl mb-16"
        >
          <span className="text-[10px] uppercase tracking-widest text-[#171717]/40 block mb-3 font-normal">
            Technology Sourcing
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight text-neutral-950 font-light leading-tight">
            Device &amp; Software Catalog
          </h2>
          <p className="font-serif italic text-base text-neutral-500 mt-2">
            Industrial-grade telemetry components, high-definition camera dome nodes, and encrypted firmware suites
          </p>
        </motion.div>

        {/* Master layout: interactive explorer & material detail card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Material Cards Toggle Grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <h3 className="text-xs uppercase tracking-widest font-normal text-neutral-400 mb-6 flex items-center gap-2">
              <Layers size={12} className="text-neutral-500" />
              <span>Select Core Component Profile</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MATERIALS.map((mat) => {
                const isSelected = selectedMat.id === mat.id;
                
                return (
                  <button
                    key={mat.id}
                    onClick={() => setSelectedMat(mat)}
                    className={`p-6 text-left border transition-all duration-300 flex flex-col justify-between aspect-[3/2] cursor-pointer focus:outline-none relative overflow-hidden group ${
                      isSelected
                        ? "border-neutral-950 bg-neutral-950 text-white"
                        : "border-neutral-200 bg-neutral-50 hover:border-neutral-400 text-neutral-900 hover:bg-neutral-100/50"
                    }`}
                    id={`mat-btn-${mat.id}`}
                  >
                    {/* Tiny Abstract Color Circle in bottom corner */}
                    <div className="absolute right-4 bottom-4 flex items-center justify-center">
                      <div
                        className="w-8 h-8 rounded-full border border-neutral-200/25 shadow-md flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{ backgroundColor: mat.colorHex }}
                      >
                        {isSelected && <Check size={12} className="text-neutral-900 mix-blend-difference" />}
                      </div>
                    </div>

                    <div>
                      <span className="text-[9px] uppercase font-mono tracking-widest block mb-2 text-neutral-400">
                        {mat.category} — {mat.origin.split(',')[1] || mat.origin}
                      </span>
                      <h4 className="font-serif text-xl sm:text-2xl font-light tracking-wide leading-tight mb-2">
                        {mat.name}
                      </h4>
                    </div>

                    <span className="text-[10px] tracking-widest uppercase opacity-60 font-light group-hover:opacity-100 transition-opacity">
                      {isSelected ? "Active profile" : "Details & properties →"}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Immersive Material Details Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-neutral-50 border border-neutral-200 p-8 md:p-10 sticky top-28"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMat.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-8 text-left"
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[10px] uppercase tracking-widest font-mono text-teal-600 bg-teal-500/10 px-2.5 py-0.5 font-medium">
                      {selectedMat.category}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest font-mono text-neutral-400">
                      ID: {selectedMat.id}
                    </span>
                  </div>
                  <h3 className="font-serif text-2.5xl md:text-3.5xl tracking-normal text-neutral-950 font-light">
                    {selectedMat.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-2 text-xs text-neutral-500 font-light">
                    <Globe size={13} className="text-neutral-400" />
                    <span>Sourcing Origin: <strong className="text-neutral-700">{selectedMat.origin}</strong></span>
                  </div>
                </div>

                {/* Aesthetic Visual Block */}
                <div className="relative h-24 border border-neutral-200/50 flex overflow-hidden">
                  <div
                    className="w-1/3 h-full border-r border-neutral-200/25"
                    style={{ backgroundColor: selectedMat.colorHex }}
                  />
                  <div
                    className="w-1/3 h-full border-r border-[#E5E5E5] opacity-80"
                    style={{ backgroundColor: selectedMat.colorHex }}
                  />
                  <div
                    className="w-1/3 h-full opacity-60"
                    style={{ backgroundColor: selectedMat.colorHex }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center mix-blend-difference text-white font-mono text-[10px] tracking-widest bg-black/10">
                    {selectedMat.name.toUpperCase()} / SPECS
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-800 flex items-center gap-2">
                    <Info size={12} className="text-neutral-400" />
                    <span>Deployment Specification</span>
                  </h4>
                  <p className="text-sm text-neutral-600 leading-relaxed font-light">
                    {selectedMat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-200 flex flex-wrap gap-x-6 gap-y-2 text-xs text-neutral-500 font-light">
                  <div className="flex items-center gap-1.5">
                    <Star size={12} className="text-amber-500 fill-amber-500" />
                    <span>Extreme Weather Safe</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star size={12} className="text-amber-500 fill-amber-500" />
                    <span>Failsafe Backups</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star size={12} className="text-amber-500 fill-amber-500" />
                    <span>Fully Certified</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Dynamic System Planner Component */}
        <div className="mt-24 border-t border-black/5 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visualizer Controls */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 text-left space-y-8"
            >
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#171717]/40 block mb-2 font-normal">
                  Interactive Lab
                </span>
                <h3 className="font-serif text-2xl md:text-3xl tracking-tight text-neutral-950 font-light leading-tight">
                  System Assembly Preview
                </h3>
                <p className="font-sans text-xs text-neutral-500 mt-2 font-light leading-relaxed">
                  Combine high-precision tracking hardware terminals, cloud SaaS console backends, and robust diagnostic fittings to plan your enterprise deployment structure.
                </p>
              </div>

              {/* Hardware Selection */}
              <div className="space-y-2.5">
                <label className="text-[10px] uppercase tracking-widest font-normal text-neutral-400 block">
                  CCTV or GPS Hardware Terminal
                </label>
                <div className="flex flex-wrap gap-2">
                  {hardwareOptions.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => setChosenHardware(h.id)}
                      className={`px-3 py-1.5 border text-xs cursor-pointer flex items-center gap-2 ${
                        chosenHardware === h.id
                          ? "border-neutral-900 bg-neutral-900 text-white"
                          : "border-neutral-200 bg-white hover:border-neutral-400 text-neutral-700"
                      }`}
                      id={`composition-hardware-${h.id}`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full border border-neutral-300" style={{ backgroundColor: h.colorHex }} />
                      <span>{h.name.split(' ').slice(1, 3).join(' ')}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Software Selection */}
              <div className="space-y-2.5">
                <label className="text-[10px] uppercase tracking-widest font-normal text-neutral-400 block">
                  Software Control License
                </label>
                <div className="flex flex-wrap gap-2">
                  {softwareOptions.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setChosenSoftware(s.id)}
                      className={`px-3 py-1.5 border text-xs cursor-pointer flex items-center gap-2 ${
                        chosenSoftware === s.id
                          ? "border-neutral-900 bg-neutral-900 text-white"
                          : "border-neutral-200 bg-white hover:border-neutral-400 text-neutral-700"
                      }`}
                      id={`composition-software-${s.id}`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full border border-neutral-300" style={{ backgroundColor: s.colorHex }} />
                      <span>{s.name.split(' ').slice(1, 3).join(' ')}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Accessory/Sensor Selection */}
              <div className="space-y-2.5">
                <label className="text-[10px] uppercase tracking-widest font-normal text-neutral-400 block">
                  Add-on Accessories &amp; Sensors
                </label>
                <div className="flex flex-wrap gap-2">
                  {accessoryOptions.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => setChosenAccessory(a.id)}
                      className={`px-3 py-1.5 border text-xs cursor-pointer flex items-center gap-2 ${
                        chosenAccessory === a.id
                          ? "border-neutral-900 bg-neutral-900 text-white"
                          : "border-neutral-200 bg-neutral-50 hover:border-neutral-400 text-neutral-700"
                      }`}
                      id={`composition-accessory-${a.id}`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full border border-neutral-300" style={{ backgroundColor: a.colorHex }} />
                      <span>{a.name.split(' ').slice(1, 3).join(' ')}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Visualizer Composite Rendering */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex justify-center"
            >
              <div className="w-full max-w-lg bg-neutral-50 border border-neutral-200/80 p-8 md:p-10 relative shadow-xs flex flex-col justify-between aspect-square">
                
                {/* Visualizer Frame */}
                <div className="space-y-6 flex-1 flex flex-col justify-center">
                  
                  {/* The Software Slab-Visual */}
                  <motion.div
                    animate={{ backgroundColor: activeSoftware?.colorHex }}
                    transition={{ duration: 0.5 }}
                    className="h-16 w-full shadow-sm relative overflow-hidden border border-neutral-200 flex items-center px-6"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#171717]/40 mix-blend-difference text-white">
                      Active SaaS Portal: {activeSoftware?.name}
                    </span>
                  </motion.div>

                  {/* The Hardware Device Base */}
                  <motion.div
                    animate={{ backgroundColor: activeHardware?.colorHex }}
                    transition={{ duration: 0.5 }}
                    className="h-44 w-full shadow-sm relative flex flex-col justify-between p-6 border border-neutral-900/10"
                  >
                    <span className="font-mono text-[9px] uppercase tracking-widest text-white/80">
                      System Terminal: {activeHardware?.name}
                    </span>

                    {/* Integrated custom floating sensor featuring Accessory selection */}
                    <div className="flex justify-center items-center w-full h-10 border-t border-b border-black/10 mt-4 relative">
                      {/* Pull handle detailing represent IoT mounting bracket */}
                      <motion.div
                        animate={{ backgroundColor: activeAccessory?.colorHex }}
                        transition={{ duration: 0.5 }}
                        className="h-2.5 w-32 shadow-sm rounded-xs border border-white/20 flex items-center justify-center relative"
                      >
                        <div className="absolute top-1/2 left-2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse" />
                        <div className="absolute top-1/2 right-2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse" />
                      </motion.div>
                    </div>
                  </motion.div>
                </div>

                {/* Specs label */}
                <div className="mt-8 pt-4 border-t border-neutral-200 text-left flex justify-between items-center">
                  <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                    <Hammer size={12} />
                    <span>REDUNDANCY RATIO: 99.9% LIVE</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-neutral-400">
                    SLA Technical Standard
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}
