import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";

function AnimatedCounter({ value, locale = "en-IN", duration = 2.2 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px 0px" });
  
  const count = useMotionValue(0);
  
  const rounded = useTransform(count, (latest) => {
    return Math.round(latest).toLocaleString(locale);
  });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { 
        duration: duration, 
        ease: "easeOut" 
      });
      return () => controls.stop();
    }
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
    </span>
  );
}

export default function BottomStats() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  const stats = [
    { id: 1, value: 102850, label: "CARD TAPS", uppercase: true },
    { id: 2, value: 1850, label: "Contact Share", uppercase: false },
    { id: 3, value: 72125, label: "Feedbacks", uppercase: false }
  ];

  return (
    <section 
      ref={containerRef}
      className="relative w-full py-20 overflow-hidden border-t border-b border-white/5"
      id="about"
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center md:items-start gap-10 lg:gap-12"
        >
          {/* Shop Now Button */}
          <div>
            <a
              href="#shop"
              className="inline-block px-12 py-4 rounded-xl font-extrabold text-lg bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-black hover:shadow-[0_0_30px_rgba(245,190,60,0.45)] hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Shop Now
            </a>
          </div>

          {/* Stats Group */}
          <div className="flex flex-col md:flex-row flex-wrap items-center md:items-start gap-x-8 gap-y-10 md:gap-x-12 lg:gap-x-16">
            {stats.map((stat, index) => (
              <div key={stat.id} className="flex items-center">
                {/* Vertical Divider (only between stats, not before first) */}
                {index > 0 && (
                  <div className="hidden md:block w-px h-16 bg-white/10 dark:bg-white/10 mr-8 lg:mr-16" />
                )}
                
                <div className="flex flex-col items-center md:items-center text-center">
                  <h3 className="font-bold text-3xl md:text-4xl text-white mb-2">
                    <AnimatedCounter value={stat.value} locale="en-IN" />
                  </h3>
                  <p className={`text-sm md:text-base text-gray-400 font-medium ${stat.uppercase ? 'uppercase tracking-wide' : ''}`}>
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
