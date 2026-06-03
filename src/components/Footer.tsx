import { Instagram, Linkedin, Twitter, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const scrollSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#0A0A0A] text-white pt-24 pb-12 px-6 md:px-12 border-t border-white/10 text-left">
      <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-24 mb-24">
        
        {/* Brand Information */}
        <div className="space-y-6">
          <span
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-serif text-3xl tracking-tight font-light uppercase cursor-pointer block hover:opacity-85"
          >
            MechTech<span className="text-teal-400 font-bold font-sans">.</span>
          </span>
          <p className="text-[10px] uppercase tracking-widest text-[#2DD4BF] font-light">FLEET SECURITY — Jabalpur, MP</p>
          <p className="text-xs text-white/50 leading-relaxed max-w-xs font-light">
            Redefining asset protection, fleet operations, and corporate building surveillance through high-precision telemetry and relentless engineering.
          </p>
        </div>

        {/* Explore Links */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-white/80 mb-6 font-normal">Explore</h4>
          <ul className="space-y-4 text-xs text-white/50 font-light">
            <li>
              <button
                onClick={() => scrollSection("projects")}
                className="hover:text-white transition-colors cursor-pointer focus:outline-none"
              >
                Selected Systems
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollSection("process")}
                className="hover:text-white transition-colors cursor-pointer focus:outline-none"
              >
                Our Methodology / Process
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollSection("materials")}
                className="hover:text-white transition-colors cursor-pointer focus:outline-none"
              >
                Hardware &amp; Equipment
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollSection("materials")}
                className="hover:text-white transition-colors cursor-pointer focus:outline-none animate-pulse text-[#2DD4BF]"
              >
                Interactive System Assembly
              </button>
            </li>
          </ul>
        </div>

        {/* Connect Links */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-white/80 mb-6 font-normal">Connect</h4>
          <ul className="space-y-4 text-xs text-white/50 font-light">
            <li>
              <a href="#commission" className="hover:text-white transition-colors">
                Request Tech Quote
              </a>
            </li>
            <li>
              <a href="mailto:info@mechtechsolutionsjabalpur.com" className="hover:text-white transition-colors">
                General Inquiries
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Press &amp; Media Partners
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Enterprise Careers
              </a>
            </li>
          </ul>
        </div>

        {/* Visit Studio */}
        <div>
          <h4 className="text-xs uppercase tracking-widest text-white/80 mb-6 font-normal font-sans">Our Headquarters</h4>
          <address className="not-italic text-xs text-white/50 font-light space-y-4">
            <p className="leading-relaxed">
              MR4 VIJAYNAGAR BETWEEN DEENDAYAL TO SBI CHOWK
              <br />
              beside SHIVANI PLYWOOD, Jabalpur, MP 482002
            </p>
            <p className="text-[11px] leading-relaxed block font-normal">
              <span className="text-teal-400 font-bold font-mono text-[9px] mr-1">TEL:</span>
              099775 00115
            </p>
            <p className="text-[10px] leading-relaxed block font-light">
              <span className="text-teal-400 font-bold font-mono text-[9px] block mb-1">TIMINGS (DAILY):</span>
              Wednesday – Tuesday: 10:00 am – 9:00 pm (Sunday Closed)
            </p>
            <p className="flex items-center gap-2">
              <Mail size={12} className="text-neutral-400" />
              <a
                href="mailto:info@mechtechsolutionsjabalpur.com"
                className="hover:text-white transition-colors border-b border-transparent hover:border-white/30 pb-0.5"
              >
                info@mechtechsolutionsjabalpur.com
              </a>
            </p>
            <p className="text-[10px] uppercase tracking-widest pt-1 opacity-50 flex items-center gap-1.5">
              <MapPin size={10} className="text-[#2DD4BF]" />
              <span>Lab Visitors Welcome</span>
            </p>
          </address>

          {/* Social Icons using premium styled Lucide packages */}
          <div className="flex gap-6 mt-8 text-white/40">
            <a
              href="#"
              className="hover:text-white transition-colors hover:scale-110 p-1"
              aria-label="Instagram Profile"
            >
              <Instagram size={18} strokeWidth={1.5} />
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors hover:scale-110 p-1"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={18} strokeWidth={1.5} />
            </a>
            <a
              href="#"
              className="hover:text-white transition-colors hover:scale-110 p-1"
              aria-label="Twitter Profile"
            >
              <Twitter size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Legal bar */}
      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/30 font-light">
        <p>© 2026 MechTech Solutions Jabalpur. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
