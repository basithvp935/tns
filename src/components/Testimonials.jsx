import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Saleh Al Jasmi",
    role: "Account Manager - Transport & Lease Unit",
    avatar: "AS",
    rating: 5,
    text: "It's incredibly simple and precise digital profile. I'm starting using them to share our details quickly and sustainably with our prospective clients.",
  },
  {
    name: "Julian & Danielle Pederick",
    role: "Founders of JD Photography",
    avatar: "JP",
    rating: 5,
    text: "ZEEQR, represented by the highly professional Shanoop, were nothing short than attentive and professional from the very first interaction right through to the delivery of our new JD Photography Dubai business cards. We are delighted with them and can not wait to start using them.",
  },
  {
    name: "Pradeep Saste",
    role: "General Manager - Supply Chain",
    avatar: "PS",
    rating: 5,
    text: "ZEEQR has done an amazing job! The business cards with my QR code contain details with all my social media profiles which I can easily carry around loads of pages.",
  },
  {
    name: "Sara Khoury",
    role: "Founder, Bloom Agency",
    avatar: "SK",
    rating: 5,
    text: "I used to carry stacks of paper cards to every event. Now I just have one TNS card. It's eco-friendly, sophisticated, and the digital profile is super easy to update.",
  },
  {
    name: "James Whitmore",
    role: "Sales Director, TechCore",
    avatar: "JW",
    rating: 5,
    text: "The analytics dashboard is a game changer. I can track who's viewing my profile and following up with the right leads at the right time. Absolutely worth every dirham.",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });
  const [activeIndex, setActiveIndex] = useState(1);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const getVisibleCards = () => {
    const prev = activeIndex === 0 ? testimonials.length - 1 : activeIndex - 1;
    const next = activeIndex === testimonials.length - 1 ? 0 : activeIndex + 1;
    return [prev, activeIndex, next];
  };

  const visibleIndices = getVisibleCards();

  const CardContent = ({ t }) => (
    <div className="flex flex-col h-full text-left">
      <p className="text-[13.5px] md:text-[14.5px] text-[#d1d5db] leading-[1.6] flex-1 mb-6 font-normal">
        {t.text}
      </p>
      <div className="flex items-center gap-4 mt-auto">
        <div className="w-11 h-11 rounded-md bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-[#ffffff] text-sm font-bold flex-shrink-0 shadow-inner">
          {t.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-[#ffffff] truncate mb-0.5">{t.name}</p>
          <p className="text-[11px] text-[#9ca3af] truncate">{t.role}</p>
        </div>
        <div className="flex gap-0.5 shrink-0">
          {[...Array(t.rating)].map((_, j) => (
            <Star key={j} className="h-[18px] w-[18px] text-amber-400 fill-amber-400" />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section ref={ref} id="reviews" className="relative w-full py-24 md:py-32 overflow-hidden bg-transparent">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[600px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-[1400px] mx-auto px-5 md:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-[40px] md:text-[48px] lg:text-[52px] text-white leading-[1.15] font-normal tracking-tight">
            See what our <span className="font-black">clients</span><br/>are saying
          </h2>
        </motion.div>

        {/* Carousel Container Desktop */}
        <div className="hidden lg:flex items-stretch justify-center gap-6 mb-16 w-full min-h-[320px]">
          {visibleIndices.map((index, position) => {
            const t = testimonials[index];
            const isActive = position === 1;

            return (
              <motion.div
                key={`${index}-${position}`}
                initial={false}
                animate={{ 
                  opacity: isActive ? 1 : 0.4, 
                  scale: isActive ? 1.05 : 0.95,
                  zIndex: isActive ? 20 : 10
                }}
                transition={{ duration: 0.4 }}
                className={`w-[400px] rounded-xl p-8 flex flex-col transition-all duration-300 origin-center ${
                  isActive 
                    ? "bg-[#0b1221] border border-brand-cyan/40 shadow-[0_0_40px_rgba(0,212,255,0.15)]" 
                    : "bg-[#0a0d14] border border-white/5"
                }`}
              >
                <CardContent t={t} />
              </motion.div>
            );
          })}
        </div>

        {/* Carousel Container Mobile */}
        <div className="flex lg:hidden items-stretch justify-center mb-12 w-full">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-md rounded-xl p-6 sm:p-8 bg-[#0b1221] border border-brand-cyan/40 shadow-[0_0_40px_rgba(0,212,255,0.15)] flex flex-col min-h-[280px]"
          >
            <CardContent t={testimonials[activeIndex]} />
          </motion.div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prevSlide}
            className="w-[50px] h-[50px] rounded-full border-[1.5px] border-brand-cyan/60 flex items-center justify-center text-brand-cyan hover:bg-brand-cyan/10 transition-colors"
          >
            <ChevronLeft className="h-6 w-6 ml-[-2px] stroke-[1.5]" />
          </button>
          <button
            onClick={nextSlide}
            className="w-[50px] h-[50px] rounded-full border-[1.5px] border-brand-cyan/60 flex items-center justify-center text-brand-cyan hover:bg-brand-cyan/10 transition-colors"
          >
            <ChevronRight className="h-6 w-6 mr-[-2px] stroke-[1.5]" />
          </button>
        </div>
      </div>
    </section>
  );
}
