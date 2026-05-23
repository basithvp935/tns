import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";

// Custom animated counter component using Framer Motion
function AnimatedCounter({ value, suffix = "", duration = 2.2 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });
  
  // Extract number from value
  const numericValue = parseFloat(value.toString().replace(/[^0-9.]/g, '')) || 0;
  
  const count = useMotionValue(0);
  
  // Custom formatter
  const rounded = useTransform(count, (latest) => {
    if (value.toString().includes('.')) {
      return latest.toFixed(1);
    }
    return Math.round(latest).toLocaleString();
  });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, numericValue, { 
        duration: duration, 
        ease: "easeOut" 
      });
      return () => controls.stop();
    }
  }, [isInView, numericValue]);

  return (
    <span ref={ref} className="font-extrabold text-4xl md:text-5xl lg:text-6xl text-white tracking-tight">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function Stats() {
  const containerRef = useRef(null);
  const isContainerInView = useInView(containerRef, { once: true, margin: "-100px" });

  const stats = [
    {
      id: "stat-1",
      number: "100",
      suffix: "%",
      title: "Data Secured",
      subtitle: "Enterprise-grade encryption",
      isNumeric: true
    },
    {
      id: "stat-2",
      number: "15",
      suffix: "k",
      title: "Merchants",
      subtitle: "has partnered with TNS",
      isNumeric: true
    },
    {
      id: "stat-3",
      number: "4.8",
      suffix: "",
      title: "Total Rating",
      subtitle: "Over 500,000+ app reviews",
      isNumeric: true
    },
    {
      id: "stat-4",
      number: "Top App",
      suffix: "",
      title: "Top App",
      subtitle: "in 2024 by FintechToday",
      isNumeric: false
    }
  ];

  return (
    <section 
      ref={containerRef}
      className="relative w-full py-20 border-t border-b border-white/5"
      id="about"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isContainerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat, idx) => (
            <div 
              key={stat.id} 
              className="flex flex-col items-center lg:items-start text-center lg:text-left group"
            >
              {/* Stat Value */}
              <div className="flex items-baseline mb-2">
                {stat.isNumeric ? (
                  <AnimatedCounter value={stat.number} suffix={stat.suffix} />
                ) : (
                  <span className="font-extrabold text-3xl md:text-4xl lg:text-5xl bg-clip-text text-transparent tracking-tight stat-gradient">
                    {stat.number}
                  </span>
                )}
              </div>
              
              {/* Stat Labels */}
              <h3 className="text-base md:text-lg font-semibold text-white/90 group-hover:text-brand-pink transition-colors duration-300">
                {stat.title}
              </h3>
              <p className="mt-1 text-xs md:text-sm text-gray-500 leading-snug">
                {stat.subtitle}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
