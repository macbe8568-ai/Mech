import { motion, AnimatePresence } from "motion/react";
import { X, Globe, ShieldCheck, Map, Eye } from "lucide-react";
import { Material } from "../types";

interface MaterialModalProps {
  material: Material | null;
  onClose: () => void;
}

export default function MaterialModal({ material, onClose }: MaterialModalProps) {
  if (!material) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-110 overflow-y-auto" id="material-modal">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Center Wrapper */}
        <div className="flex min-h-screen items-center justify-center p-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-md bg-white text-neutral-900 border border-neutral-100 p-8 shadow-2xl relative"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-1.5 text-neutral-400 hover:text-neutral-900 bg-neutral-50 hover:bg-neutral-100 transition-colors cursor-pointer"
              aria-label="Close details"
            >
              <X size={16} strokeWidth={1.5} />
            </button>

            {/* Header properties */}
            <div className="space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#2DD4BF] font-mono font-semibold block mb-2">
                  Component Tech Specs
                </span>
                <h3 className="font-serif text-2.5xl text-neutral-950 font-light leading-tight">
                  {material.name}
                </h3>
                <span className="text-xs text-neutral-500 font-light italic capitalize">
                  Industrial {material.category} module
                </span>
              </div>

              {/* Texture Color Palette Block */}
              <div
                className="h-20 w-full border border-neutral-200"
                style={{ backgroundColor: material.colorHex }}
                title={`${material.name} tactile approximation`}
              />

              {/* Geographic Sourcing */}
              <div className="space-y-2 py-4 border-y border-neutral-100 text-left">
                <div className="flex items-center gap-3 text-xs text-neutral-600">
                  <Globe size={14} className="text-neutral-400" />
                  <span>Geographic Origin: <strong className="text-neutral-900 font-medium">{material.origin}</strong></span>
                </div>
                <div className="flex items-center gap-3 text-xs text-neutral-600">
                  <ShieldCheck size={14} className="text-neutral-400" />
                  <span>Industrial Proof: <strong className="text-neutral-900 font-medium">Extreme Weather Proofed</strong></span>
                </div>
                <div className="flex items-center gap-3 text-xs text-neutral-600">
                  <Map size={14} className="text-neutral-400" />
                  <span>Sourcing Protocol: <strong className="text-neutral-900 font-medium font-mono">100% Certified</strong></span>
                </div>
              </div>

              {/* Sourcing Narrative Details */}
              <div className="space-y-2">
                <span className="text-[9px] uppercase tracking-widest font-mono text-neutral-400 block font-light">
                  Component Specification &amp; Application
                </span>
                <p className="text-xs text-neutral-600 leading-relaxed font-light">
                  {material.description}
                </p>
              </div>

              {/* Consultation connection CTA */}
              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-white text-[11px] uppercase tracking-widest font-normal transition-all"
                >
                  Return to Library
                </button>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
