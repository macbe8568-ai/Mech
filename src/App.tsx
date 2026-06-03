import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import FeaturedProjects from "./components/FeaturedProjects";
import Testimonial from "./components/Testimonial";
import Process from "./components/Process";
import MaterialsSection from "./components/MaterialsSection";
import Studio from "./components/Studio";
import ConsultationForm from "./components/ConsultationForm";
import Footer from "./components/Footer";
import ProjectDetailModal from "./components/ProjectDetailModal";
import MaterialModal from "./components/MaterialModal";
import { Project, Material } from "./types";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);

  const handleOpenBooking = () => {
    const bookingSection = document.getElementById("commission");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#FAFAFA] text-[#171717] font-sans antialiased selection:bg-neutral-200 selection:text-neutral-900 min-h-screen flex flex-col justify-between">
      {/* Prime Header Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Structural Application Sections */}
      <main className="flex-grow">
        {/* Parallax Hero Banner */}
        <Hero />

        {/* Philosophy & Craft Statement */}
        <Philosophy />

        {/* Selected Portfolio / Commissions Grid */}
        <FeaturedProjects onSelectProject={setSelectedProject} />

        {/* Interactive Testimonial Review Carousel */}
        <Testimonial />

        {/* Four-Phase Creation Methodology */}
        <Process />

        {/* Materials Library & Live Joinery Visualizer */}
        <MaterialsSection />

        {/* Origins & Team Studio Presentation */}
        <Studio />

        {/* Showroom Booking Form */}
        <ConsultationForm />
      </main>

      {/* Immersive Footer */}
      <Footer />

      {/* Contextual Project Details Overlay Modal */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectMaterial={(mat) => setSelectedMaterial(mat)}
        />
      )}

      {/* Sourcing & Sourcing Origin Micro Details Modal */}
      {selectedMaterial && (
        <MaterialModal
          material={selectedMaterial}
          onClose={() => setSelectedMaterial(null)}
        />
      )}
    </div>
  );
}
