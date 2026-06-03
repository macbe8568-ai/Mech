import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, MapPin, ChevronLeft, ChevronRight, CheckCircle2, Layers } from "lucide-react";
import { Project, Material } from "../types";
import { MATERIALS } from "../data";
import { useState } from "react";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectMaterial: (material: Material) => void;
}

export default function ProjectDetailModal({ project, onClose, onSelectMaterial }: ProjectDetailModalProps) {
  if (!project) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const projectMaterials = MATERIALS.filter((mat) => project.materials.includes(mat.id));

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % project.gallery.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-100 overflow-y-auto" id="project-modal">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Outer Container */}
        <div className="flex min-h-screen items-center justify-center p-4 md:p-8 lg:p-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-6xl bg-white text-neutral-900 overflow-hidden shadow-2xl relative flex flex-col lg:flex-row rounded-none border border-neutral-100"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-50 p-2 text-neutral-400 hover:text-neutral-900 bg-[#FAFAFA]/90 backdrop-blur-sm transition-all focus:outline-none hover:scale-105"
              aria-label="Close modal"
              id="close-modal-btn"
            >
              <X size={20} strokeWidth={1.5} />
            </button>

            {/* Left: Interactive Visual Gallery */}
            <div className="w-full lg:w-7/12 bg-neutral-950 relative aspect-[4/3] lg:aspect-auto min-h-[350px] lg:min-h-[600px] flex items-center justify-center group overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageIndex}
                  src={project.gallery[activeImageIndex]}
                  alt={`${project.title} detailed gallery`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>

              {/* Slider Controls */}
              {project.gallery.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 p-3 bg-black/40 text-white backdrop-blur-xs hover:bg-black/70 transition-colors cursor-pointer rounded-none focus:outline-none opacity-0 group-hover:opacity-100"
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={18} strokeWidth={1.5} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 p-3 bg-black/40 text-white backdrop-blur-xs hover:bg-black/70 transition-colors cursor-pointer rounded-none focus:outline-none opacity-0 group-hover:opacity-100"
                    aria-label="Next image"
                  >
                    <ChevronRight size={18} strokeWidth={1.5} />
                  </button>

                  {/* Indicator Dots */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
                    {project.gallery.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`transition-all duration-300 h-1.5 rounded-full ${
                          idx === activeImageIndex ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* Decorative Location Overlay for gallery */}
              <div className="absolute top-6 left-6 px-4 py-2 bg-black/35 backdrop-blur-md border border-white/10 text-white text-[10px] uppercase tracking-widest font-light">
                {project.category}
              </div>
            </div>

            {/* Right: Immersive Project Specifications */}
            <div className="w-full lg:w-5/12 p-8 md:p-12 flex flex-col justify-between bg-white max-h-[80vh] lg:max-h-none overflow-y-auto">
              <div className="space-y-8">
                <div>
                  <span className="text-xs uppercase tracking-widest text-neutral-400 font-light block mb-2">{project.location}</span>
                  <h2 className="font-serif text-3xl md:text-4xl text-neutral-900 tracking-tight font-light">{project.title}</h2>
                  <p className="font-serif italic text-base text-neutral-500 mt-1">{project.subtitle}</p>
                </div>

                {/* Scope & Year Metadata */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-neutral-100">
                  <div className="flex items-center gap-3">
                    <MapPin size={16} className="text-neutral-400" />
                    <div>
                      <span className="text-[10px] uppercase font-light text-neutral-400 block">Territory</span>
                      <span className="text-xs font-medium text-neutral-800">{project.location.split(',')[1] || "Jabalpur"}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar size={16} className="text-neutral-400" />
                    <div>
                      <span className="text-[10px] uppercase font-light text-neutral-400 block">Completed</span>
                      <span className="text-xs font-medium text-neutral-800">{project.year}</span>
                    </div>
                  </div>
                </div>

                {/* Immersive Narrative */}
                <div className="space-y-4">
                  <h4 className="text-xs uppercase tracking-widest font-medium text-neutral-800">Deployment Narrative</h4>
                  <p className="text-sm text-neutral-600 leading-relaxed font-light">{project.description}</p>
                </div>

                {/* Spatial / Custom highlights */}
                <div className="space-y-4">
                  <h4 className="text-xs uppercase tracking-widest font-medium text-neutral-800">Technical Details</h4>
                  <ul className="space-y-2.5">
                    {project.architectureHighlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-neutral-600 font-light">
                        <CheckCircle2 size={14} className="text-neutral-400 mt-0.5 shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Materials of Choice */}
                <div className="space-y-4 pt-2">
                  <div className="flex items-center gap-2">
                    <Layers size={14} className="text-neutral-400" />
                    <h4 className="text-xs uppercase tracking-widest font-medium text-neutral-800">Integrated Components</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {projectMaterials.map((mat) => (
                      <button
                        key={mat.id}
                        onClick={() => {
                          onSelectMaterial(mat);
                        }}
                        className="flex items-center gap-2 px-3 py-1.5 border border-neutral-200 hover:border-neutral-800 hover:bg-neutral-50 transition-all text-xs font-light text-neutral-700 cursor-pointer"
                        id={`modal-material-${mat.id}`}
                      >
                        {mat.colorHex && (
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-neutral-200 shrink-0"
                            style={{ backgroundColor: mat.colorHex }}
                          />
                        )}
                        <span>{mat.name}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-neutral-400 italic">
                    *Click component to view parameters and sourcing origin.
                  </p>
                </div>
              </div>

              {/* Bottom booking inquiry connection */}
              <div className="mt-12 pt-6 border-t border-neutral-100">
                <a
                  href="#commission"
                  onClick={onClose}
                  className="w-full py-4.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs uppercase tracking-widest font-medium text-center block transition-all"
                >
                  Inquire For Similar Integration
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
