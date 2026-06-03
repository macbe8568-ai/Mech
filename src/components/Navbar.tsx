import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, PhoneCall, Calendar } from "lucide-react";

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Prime Header */}
      <nav
        className={`fixed top-0 w-full z-50 flex justify-between items-center px-6 py-6 md:px-12 md:py-8 transition-all duration-500 ${
          scrolled
            ? "bg-[#FAFAFA]/95 backdrop-blur-md border-b border-black/5 text-[#171717] py-4 md:py-5"
            : "mix-blend-difference text-white"
        }`}
        id="navbar"
      >
        {/* Brand Identity / Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex items-center focus:outline-none"
        >
          <span className="uppercase text-2.5xl md:text-3xl font-light tracking-wide font-serif">
            MechTech<span className="text-amber-500 font-bold font-sans">.</span>
          </span>
        </a>

        {/* Desktop Links (Expanded Menu) */}
        <div className="flex items-center gap-8 md:gap-10">
          <div className="hidden md:flex gap-10 items-center">
            <button
              onClick={() => scrollToSection("projects")}
              className="text-[11px] uppercase tracking-widest font-normal hover:opacity-60 transition-opacity focus:outline-none cursor-pointer"
            >
              Featured Systems
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="text-[11px] uppercase tracking-widest font-normal hover:opacity-60 transition-opacity focus:outline-none cursor-pointer"
            >
              System Engineering
            </button>
            <button
              onClick={() => scrollToSection("materials")}
              className="text-[11px] uppercase tracking-widest font-normal hover:opacity-60 transition-opacity focus:outline-none cursor-pointer"
            >
              Tech Catalog
            </button>
            <button
              onClick={() => scrollToSection("studio")}
              className="text-[11px] uppercase tracking-widest font-normal hover:opacity-60 transition-opacity focus:outline-none cursor-pointer"
            >
              Our Profile
            </button>
          </div>

          {/* Call-to-Action - Book Consultation */}
          <button
            onClick={onOpenBooking}
            className={`group hidden sm:inline-flex items-center gap-2.5 px-6 py-3 border text-[11px] uppercase tracking-widest font-medium transition-all duration-500 focus:outline-none cursor-pointer ${
              scrolled
                ? "border-neutral-900 bg-neutral-900 text-white hover:bg-transparent hover:text-neutral-900"
                : "border-white/20 hover:bg-white hover:text-black"
            }`}
          >
            <span>Request Quote</span>
            <ArrowRight size={12} className="group-hover:translate-x-1.5 transition-transform" />
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1 focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-0 bg-[#FAFAFA] z-45 pt-28 px-8 flex flex-col justify-between pb-12 md:hidden"
          >
            <div className="space-y-6">
              <span className="text-[10px] uppercase font-light tracking-widest text-[#171717]/40 block border-b border-black/5 pb-2">
                Program Navigation
              </span>
              <ul className="space-y-4">
                <li>
                  <button
                    onClick={() => scrollToSection("projects")}
                    className="font-serif text-3xl font-light text-[#171717] focus:outline-none flex items-center justify-between w-full"
                  >
                    <span>Featured Systems</span>
                    <ArrowRight size={18} className="text-[#171717]/40" />
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("process")}
                    className="font-serif text-3xl font-light text-[#171717] focus:outline-none flex items-center justify-between w-full"
                  >
                    <span>System Engineering</span>
                    <ArrowRight size={18} className="text-[#171717]/40" />
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("materials")}
                    className="font-serif text-3xl font-light text-[#171717] focus:outline-none flex items-center justify-between w-full"
                  >
                    <span>Tech Catalog</span>
                    <ArrowRight size={18} className="text-[#171717]/40" />
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("studio")}
                    className="font-serif text-3xl font-light text-[#171717] focus:outline-none flex items-center justify-between w-full"
                  >
                    <span>Our Profile</span>
                    <ArrowRight size={18} className="text-[#171717]/40" />
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-6 border-t border-black/5 pt-8">
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="tel:09977500115"
                  className="flex items-center gap-3 p-4 bg-neutral-100 hover:bg-neutral-200 transition-colors"
                >
                  <PhoneCall size={16} className="text-neutral-500" />
                  <div>
                    <span className="text-[9px] uppercase text-neutral-400 block font-light">Call Tech Desk</span>
                    <span className="text-xs font-medium text-neutral-800">099775 00115</span>
                  </div>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="flex items-center gap-3 p-4 bg-black text-white hover:bg-neutral-900 transition-colors cursor-pointer text-left"
                >
                  <Calendar size={16} className="text-amber-400" />
                  <div>
                    <span className="text-[9px] uppercase text-[#171717]/40 block font-light">Direct</span>
                    <span className="text-xs font-medium">Request Quote</span>
                  </div>
                </button>
              </div>

              <div className="text-center">
                <p className="text-[10px] uppercase tracking-widest text-[#171717]/40">
                  Vijay Nagar, Jabalpur, MP
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
