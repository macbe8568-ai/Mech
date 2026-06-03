import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Filter, Compass } from "lucide-react";
import { PROJECTS } from "../data";
import { Project } from "../types";

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
}

export default function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const [filter, setFilter] = useState<"all" | "gps" | "surveillance">("all");
  const [showArchive, setShowArchive] = useState(false);

  // Split into featured (matching prompt's top 3) and archive/extra
  const primaryProjectIds = ["proj-fleet", "proj-tower", "proj-mansion"];
  
  const displayedProjects = PROJECTS.filter((proj) => {
    // Top-level matching
    const isPrimary = primaryProjectIds.includes(proj.id);
    const matchesFilter =
      filter === "all" ||
      (filter === "gps" && proj.category.toLowerCase().includes("gps")) ||
      (filter === "surveillance" && proj.category.toLowerCase().includes("surveillance"));

    if (showArchive) {
      return matchesFilter;
    } else {
      return isPrimary && matchesFilter;
    }
  });

  return (
    <section className="py-24 md:py-32 md:px-12 max-w-[1920px] mx-auto px-4 scroll-mt-24" id="projects">
      {/* Upper header controls with elegant scroll-entrance animation */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
      >
        <div>
          <span className="text-[10px] uppercase tracking-widest text-[#171717]/40 block mb-3 font-normal">
            Operational History
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight text-neutral-950 font-light leading-tight">
            Featured Systems
          </h2>
          <p className="font-serif italic text-base text-neutral-500 mt-1">
            Engineered software integrations and reliable tech security setups in Jabalpur, MP
          </p>
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center gap-2 border-b border-black/5 pb-2 md:pb-0">
          <Filter size={12} className="text-neutral-400 mr-2 shrink-0" />
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 text-[10px] uppercase tracking-widest transition-all cursor-pointer ${
              filter === "all"
                ? "font-medium text-neutral-900 border-b-2 border-neutral-900"
                : "font-light text-neutral-400 hover:text-neutral-700"
            }`}
          >
            All Deployments
          </button>
          <button
            onClick={() => setFilter("gps")}
            className={`px-4 py-2 text-[10px] uppercase tracking-widest transition-all cursor-pointer ${
              filter === "gps"
                ? "font-medium text-neutral-900 border-b-2 border-neutral-900"
                : "font-light text-neutral-400 hover:text-neutral-700"
            }`}
          >
            GPS Fleet Tracking
          </button>
          <button
            onClick={() => setFilter("surveillance")}
            className={`px-4 py-2 text-[10px] uppercase tracking-widest transition-all cursor-pointer ${
              filter === "surveillance"
                ? "font-medium text-neutral-900 border-b-2 border-neutral-900"
                : "font-light text-neutral-400 hover:text-neutral-700"
            }`}
          >
            Surveillance Systems
          </button>
        </div>
      </motion.div>

      {/* Projects Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 relative">
        <AnimatePresence mode="popLayout">
          {displayedProjects.map((project, index) => {
            // Replicate the staggered margin-top offset requested by the template for Project 2 and Project 4
            const isOffset = index % 2 !== 0;

            return (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative aspect-[4/3] overflow-hidden bg-[#E5E5E5] custom-project-card cursor-pointer ${
                  isOffset ? "md:mt-16" : ""
                }`}
                onClick={() => onSelectProject(project)}
                id={`project-card-${project.id}`}
              >
                {/* Background Image holding ReferrerPolicy */}
                <img
                  src={project.image}
                  className="w-full h-full object-cover transition-transform duration-[1.8s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-106"
                  alt={`Advanced integration setup for ${project.title}`}
                  referrerPolicy="no-referrer"
                />

                {/* Dark Vignette Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/20 to-transparent opacity-40 group-hover:opacity-100 transition-all duration-600" />

                {/* Floating Micro-Badge */}
                <div className="absolute top-6 left-6 px-3 py-1 bg-black/45 backdrop-blur-md border border-white/10 text-[9px] uppercase tracking-widest text-neutral-200 opacity-80 group-hover:opacity-100 transition-opacity">
                  {project.location.split(',')[0]}
                </div>

                {/* Corner Trigger Icon */}
                <div className="absolute top-6 right-6 w-9 h-9 flex items-center justify-center bg-white/15 backdrop-blur-md text-white border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-[-10px] group-hover:translate-y-0 rounded-none">
                  <ArrowUpRight size={16} strokeWidth={1.5} />
                </div>

                {/* Floating Content Box */}
                <div className="absolute bottom-8 left-8 right-8 text-white transition-all duration-500 transform translate-y-3 group-hover:translate-y-0 text-left">
                  <h3 className="font-serif text-2.5xl sm:text-3.5xl italic tracking-tight font-light text-white">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1.5 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    <span className="text-[10px] uppercase tracking-widest font-light text-white/80">
                      {project.subtitle}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-amber-500" />
                    <span className="text-[10px] uppercase tracking-widest font-mono text-white/50">
                      {project.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Dynamic "View Archive" Card inside Grid matching design */}
          {!showArchive && filter === "all" && (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center aspect-[4/3] md:mt-16 border border-black/5 bg-[#FAFAFA] hover:bg-neutral-900 hover:text-white transition-all duration-600 p-8 text-center"
              id="view-archive-card"
            >
              <button
                onClick={() => setShowArchive(true)}
                className="group flex flex-col items-center gap-5 w-full h-full justify-center focus:outline-none cursor-pointer"
              >
                <Compass size={32} strokeWidth={1} className="text-amber-500 animate-spin-slow group-hover:scale-110 transition-transform" />
                <span className="font-serif text-3xl italic tracking-tight font-light text-neutral-900 group-hover:text-white transition-colors duration-500">
                  View Deployments
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#171717]/40 group-hover:text-neutral-400 font-light border-b border-neutral-200 group-hover:border-neutral-700 pb-1.5 transition-colors">
                  Explore full telemetry &amp; hardware deployments
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Collapse Archive Control if Expanded */}
      {showArchive && (
        <div className="text-center mt-12">
          <button
            onClick={() => {
              setShowArchive(false);
              const projectsSection = document.getElementById("projects");
              if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="px-6 py-3 border border-neutral-900 text-neutral-900 text-xs uppercase tracking-widest font-normal hover:bg-neutral-900 hover:text-white transition-colors cursor-pointer"
            id="close-archive-btn"
          >
            Show Less Projects
          </button>
        </div>
      )}
    </section>
  );
}
