import React, { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, CheckSquare, Square, Check, RefreshCw } from "lucide-react";
import { MATERIALS } from "../data";
import { ConsultationInquiry } from "../types";

export default function ConsultationForm() {
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [projectType, setProjectType] = useState<"gps-tracking" | "surveillance" | "it-computing" | "other">("gps-tracking");
  const [formDetails, setFormDetails] = useState("");
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  
  // Submission Status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<ConsultationInquiry | null>(null);

  const toggleMaterialSelection = (id: string) => {
    setSelectedMaterials((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail) {
      alert("Please enter both your name and email to submit an inquiry.");
      return;
    }

    setIsSubmitting(true);

    // Simulate high-tech server response time
    setTimeout(() => {
      const generatedInquiry: ConsultationInquiry = {
        id: `MECH-26-${Math.floor(1000 + Math.random() * 9000)}`,
        name: formName,
        email: formEmail,
        phone: formPhone || undefined,
        projectType,
        details: formDetails,
        materialsOfChoice: selectedMaterials,
        submittedAt: new Date().toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric"
        })
      };

      setSubmittedInquiry(generatedInquiry);
      setIsSubmitting(false);
      
      // Scroll smoothly to receipt view
      const formElement = document.getElementById("commission");
      if (formElement) {
        formElement.scrollIntoView({ behavior: "smooth" });
      }
    }, 1500);
  };

  const resetInquiryForm = () => {
    setFormName("");
    setFormEmail("");
    setFormPhone("");
    setProjectType("gps-tracking");
    setFormDetails("");
    setSelectedMaterials([]);
    setSubmittedInquiry(null);
  };

  return (
    <section id="commission" className="py-24 sm:py-32 md:py-40 px-6 bg-[#0A0A0A] text-white relative overflow-hidden scroll-mt-20 text-left">
      {/* Visual background atmospheric elements simulating night sensor glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full filter blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neutral-900/40 rounded-full filter blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center"
      >
        
        {/* Step-by-step conditional render */}
        {!submittedInquiry ? (
          <>
            <div className="space-y-4 max-w-2xl mx-auto mb-14 text-center">
              <span className="text-[10px] uppercase tracking-widest text-[#2DD4BF] font-mono block">
                System Requirement Registration
              </span>
              <h2 className="font-serif text-4.5xl md:text-7.5xl leading-none tracking-tight font-light">
                Request a <br />
                <span className="italic text-white/60 font-light">Technical Quote</span>
              </h2>
              <p className="font-sans text-white/50 max-w-md mx-auto text-xs leading-relaxed font-light mt-4">
                We invite you to register your vehicle tracking parameters or building layout. MechTech Solutions custom constructs security blueprints to fit commercial logistics, enterprise fleets, and surveillance targets.
              </p>
            </div>

            {/* Custom Interactive Form */}
            <form onSubmit={handleInquirySubmit} className="w-full max-w-2xl mx-auto space-y-8">
              
              {/* Row 1: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-normal text-white/40 block">
                    Full Name <span className="text-[#2DD4BF]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3.5 text-xs text-white font-light focus:outline-none focus:border-white/50 focus:bg-white/10 transition-colors placeholder-white/20"
                    placeholder="Enter your full name"
                    id="client-name-input"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-normal text-white/40 block">
                    Email Address <span className="text-[#2DD4BF]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3.5 text-xs text-white font-light focus:outline-none focus:border-white/50 focus:bg-white/10 transition-colors placeholder-white/20"
                    placeholder="Enter your email address"
                    id="client-email-input"
                  />
                </div>
              </div>

              {/* Row 2: Phone & Program Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-normal text-white/40 block">
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3.5 text-xs text-white font-light focus:outline-none focus:border-white/50 focus:bg-white/10 transition-colors placeholder-white/20"
                    placeholder="099775 00115"
                    id="client-phone-input"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-widest font-normal text-white/40 block">
                    Integration Category
                  </label>
                  <select
                    value={projectType}
                    onChange={(e: any) => setProjectType(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3.5 text-xs text-white font-light focus:outline-none focus:border-white/50 focus:bg-white/10 transition-colors cursor-pointer appearance-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='white'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundPosition: "calc(100% - 16px) center", backgroundSize: "12px", backgroundRepeat: "no-repeat" }}
                    id="client-scope-select"
                  >
                    <option value="gps-tracking" className="bg-[#171717] text-white">GPS Fleet Tracking</option>
                    <option value="surveillance" className="bg-[#171717] text-white">CCTV &amp; Surveillance Network</option>
                    <option value="it-computing" className="bg-[#171717] text-white">Enterprise IT &amp; Server Assembly</option>
                    <option value="other" className="bg-[#171717] text-white">Other Technical Integrations</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Material Preference Multiselect */}
              <div className="space-y-3 text-left">
                <label className="text-[10px] uppercase tracking-widest font-normal text-white/40 block">
                  Interactive Sourcing: Preferred Components ({selectedMaterials.length} Selected)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {MATERIALS.map((mat) => {
                    const isChecked = selectedMaterials.includes(mat.id);
                    
                    return (
                      <button
                        type="button"
                        key={mat.id}
                        onClick={() => toggleMaterialSelection(mat.id)}
                        className={`p-3.5 border text-left flex items-start gap-3 transition-all cursor-pointer focus:outline-none ${
                          isChecked
                            ? "border-[#2DD4BF] bg-white/10 text-white shadow-md shadow-teal-500/5"
                            : "border-white/10 bg-white/0 hover:bg-white/5 text-white/60"
                        }`}
                        id={`form-mat-${mat.id}`}
                      >
                        <div className="mt-0.5 shrink-0">
                          {isChecked ? (
                            <CheckSquare size={13} className="text-[#2DD4BF]" />
                          ) : (
                            <Square size={13} className="text-white/20" />
                          )}
                        </div>
                        <div>
                          <span className="text-[11px] font-medium block whitespace-nowrap overflow-hidden text-ellipsis">
                            {mat.name}
                          </span>
                          <span className="text-[9px] text-white/35 block font-mono">
                            {mat.category.toUpperCase()}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 4: Project Details */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-widest font-normal text-white/40 block">
                  Fleet Scope &amp; Target Details
                </label>
                <textarea
                  rows={4}
                  value={formDetails}
                  onChange={(e) => setFormDetails(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 px-4 py-3.5 text-xs text-white font-light focus:outline-none focus:border-white/50 focus:bg-white/10 transition-colors placeholder-white/25 resize-none"
                  placeholder="Describe your active commercial vehicle count, security camera layout desires, or technical specs..."
                  id="client-details-textarea"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4.5 bg-white text-black text-xs uppercase tracking-widest font-semibold hover:bg-[#E5E5E5] transition-all flex justify-center items-center gap-3 group cursor-pointer focus:outline-none active:scale-[0.99]"
              >
                {isSubmitting ? (
                  <>
                    <span>Validating Device Registry Sourcing...</span>
                    <RefreshCw size={14} className="animate-spin text-neutral-900" />
                  </>
                ) : (
                  <>
                    <span>Submit Technical Inquiry</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          /* High-Tech Confirmation Receipt */
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-xl bg-neutral-900 border border-neutral-800 p-8 sm:p-12 text-left relative shadow-2xl"
            id="receipt-container"
          >
            {/* Decors */}
            <div className="absolute top-0 right-0 w-3 h-full border-r border-[#0A0A0A] bg-radial from-teal-500/20 to-transparent" />
            
            {/* Upper Badge */}
            <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8">
              <div>
                <span className="font-serif text-2.5xl tracking-normal text-[#2DD4BF]">MechTech.</span>
                <span className="text-[9px] uppercase tracking-widest text-neutral-500 block font-mono">
                  Sourcing &amp; Procurement Intake
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-mono tracking-widest px-2.5 py-1 bg-teal-500/10 text-[#2DD4BF] border border-teal-500/20">
                  {submittedInquiry.id}
                </span>
                <span className="text-[9px] text-neutral-500 block mt-1">Confirmed Registration</span>
              </div>
            </div>

            {/* Content Specifications */}
            <div className="space-y-6">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-neutral-500 block font-mono">
                  Submitted Client Name
                </span>
                <p className="text-sm font-semibold">{submittedInquiry.name}</p>
                <p className="text-xs text-neutral-400">{submittedInquiry.email}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-neutral-500 block font-mono">
                    Device Scope
                  </span>
                  <p className="text-xs uppercase tracking-wider font-light text-neutral-200">
                    {submittedInquiry.projectType === "gps-tracking"
                      ? "GPS Fleet Tracking"
                      : submittedInquiry.projectType === "surveillance"
                      ? "CCTV Surveillance"
                      : "Enterprise IT Setup"}
                  </p>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-neutral-500 block font-mono">
                    Registration Date
                  </span>
                  <p className="text-xs font-light text-neutral-300">
                    {submittedInquiry.submittedAt}
                  </p>
                </div>
              </div>

              {submittedInquiry.materialsOfChoice.length > 0 && (
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-neutral-500 block font-mono mb-2">
                    Active Components Selected
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {submittedInquiry.materialsOfChoice.map((matId) => {
                      const matObj = MATERIALS.find((m) => m.id === matId);
                      return (
                        <span key={matId} className="text-[10px] px-2.5 py-1 bg-white/5 border border-white/10 font-light rounded-none text-neutral-300">
                          {matObj?.name || matId}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {submittedInquiry.details && (
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-neutral-500 block font-mono mb-1">
                    System Vision &amp; Notes
                  </span>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light italic">
                    "{submittedInquiry.details}"
                  </p>
                </div>
              )}

              {/* Status Update */}
              <div className="mt-8 bg-black p-5 border border-white/5 flex gap-4 items-center">
                <div className="w-8 h-8 rounded-full bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-400 shrink-0">
                  <Check size={14} className="animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] text-teal-400 font-semibold uppercase block">
                    Device Architect Assigned
                  </span>
                  <p className="text-xs text-neutral-400 font-light mt-0.5 leading-relaxed">
                    M. K. Patel will review your system parameters and contact you at {submittedInquiry.phone || "your email"} within 24 business hours to supply a formal BOM quote sheet.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between items-center text-xs">
                <span className="text-neutral-500 font-mono text-[9px] uppercase">
                  VIJAYNAGAR NO: 099775 00115
                </span>
                <button
                  onClick={resetInquiryForm}
                  type="button"
                  className="text-teal-400 hover:text-teal-300 font-normal transition-colors focus:outline-none uppercase text-[10px] tracking-widest flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw size={10} />
                  <span>Submit Another Code</span>
                </button>
              </div>

            </div>
          </motion.div>
        )}

        <div className="mt-24 text-xs text-white/40 tracking-widest font-light flex flex-col sm:flex-row items-center gap-4">
          <span>MR4 VIJAYNAGAR BETWEEN DEENDAYAL TO SBI CHOWK</span>
          <span className="w-1.5 h-1.5 rounded-full bg-white/20 hidden sm:inline" />
          <span>Jabalpur, Madhya Pradesh 482002</span>
        </div>
      </motion.div>
    </section>
  );
}
