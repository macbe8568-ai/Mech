import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

interface TestimonialData {
  quote: string;
  author: string;
  location: string;
}

const TESTIMONIALS: TestimonialData[] = [
  {
    quote: "MechTech Solutions configured our entire fleet tracker setup flawlessly. We finally have 100% eyes-on-the-road with no lagging, reducing diesel wastage across Madhya Pradesh.",
    author: "Fleet Operations Manager, MP Transports",
    location: "Deendayal Desk, Jabalpur"
  },
  {
    quote: "The CCTV cameras they installed inside our commercial plaza are incredibly crisp and survive heavy rains with zero disruption. The SmartVMS mobile application setup has made remote surveillance perfectly simple.",
    author: "Infrastructure Lead, Malhotra Plaza",
    location: "Civil Lines, Jabalpur"
  },
  {
    quote: "From multi-sensor smoke arrays to smart biometric entries, they secured our corporate offices perfectly. Their technical competence, prompt service, and local presence around SBI Chowk is unparalleled.",
    author: "Executive Director, MP Sagar Mills",
    location: "Wright Town, Jabalpur"
  }
];

export default function Testimonial() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="py-24 bg-white px-6 md:px-12 border-y border-black/5 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto text-center relative flex flex-col items-center"
      >
        {/* Quote Icon */}
        <Quote size={40} className="text-[#171717]/10 mb-8" strokeWidth={1} />

        {/* Carousel Content */}
        <div className="min-h-[160px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <p className="font-serif text-2xl md:text-3.5xl leading-relaxed text-[#171717] font-light tracking-tight px-4 sm:px-12">
                "{TESTIMONIALS[activeIndex].quote}"
              </p>

              <div className="flex flex-col items-center gap-2">
                <span className="text-xs uppercase tracking-widest font-medium text-neutral-800">
                  {TESTIMONIALS[activeIndex].author}
                </span>
                <span className="font-serif italic text-sm text-[#171717]/50">
                  {TESTIMONIALS[activeIndex].location}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Sliders navigation arrows */}
        <div className="flex items-center gap-6 mt-10">
          <button
            onClick={prevTestimonial}
            className="p-2 border border-neutral-200 hover:border-neutral-900 transition-colors focus:outline-none cursor-pointer rounded-none text-neutral-500 hover:text-neutral-900"
            aria-label="Previous quote"
          >
            <ChevronLeft size={16} strokeWidth={1.5} />
          </button>
          <span className="text-xs font-mono text-neutral-400">
            {activeIndex + 1} / {TESTIMONIALS.length}
          </span>
          <button
            onClick={nextTestimonial}
            className="p-2 border border-neutral-200 hover:border-neutral-900 transition-colors focus:outline-none cursor-pointer rounded-none text-neutral-500 hover:text-neutral-900"
            aria-label="Next quote"
          >
            <ChevronRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
