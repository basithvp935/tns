import { useRef, useEffect, useState } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { Zap, Wifi, Share2, Star } from "lucide-react";

/* ── Animated counter ── */
function AnimatedCounter({ value, suffix = "", duration = 2.2, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px 0px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString("en-US")
  );

  useEffect(() => {
    if (isInView) {
      const ctrl = animate(count, value, { duration, ease: "easeOut", delay });
      return () => ctrl.stop();
    }
  }, [isInView, value, duration, delay]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

/* ── NFC Card SVG visual ── */
function NFCCardVisual({ tiltX, tiltY }) {
  return (
    <motion.div
      style={{ rotateX: tiltX, rotateY: tiltY }}
      className="preserve-3d transition-all duration-200 ease-out"
    >
      {/* Main NFC Business Card */}
      <div
        className="relative w-[300px] h-[185px] sm:w-[380px] sm:h-[235px] rounded-2xl overflow-hidden select-none"
        style={{
          background: "linear-gradient(135deg, #0a1628 0%, #0d1f3c 40%, #0a1628 100%)",
          boxShadow:
            "0 30px 80px -15px rgba(0, 212, 255, 0.25), 0 10px 30px -5px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(0,212,255,0.2)",
          border: "1px solid rgba(0, 212, 255, 0.2)",
        }}
      >
        {/* Glowing mesh overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,212,255,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,212,255,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "30px 30px",
          }}
        />

        {/* Shimmer sweep */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(115deg, transparent 25%, rgba(0,212,255,0.1) 45%, rgba(255,255,255,0.06) 50%, transparent 60%)",
          }}
        />

        {/* Glowing corner orb */}
        <div
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(0,212,255,0.25) 0%, transparent 70%)",
          }}
        />

        {/* Card content */}
        <div className="relative z-10 flex flex-col justify-between h-full p-5 sm:p-7">

          {/* Top row */}
          <div className="flex justify-between items-start">
            <img src="/logo.png" alt="TNS" className="h-7 sm:h-9 w-auto object-contain brightness-0 invert" />
            {/* NFC icon */}
            <div className="flex items-center gap-2">
              <Wifi className="h-5 w-5 sm:h-6 sm:w-6 text-brand-cyan opacity-80 rotate-90" />
            </div>
          </div>

          {/* Middle: circuit node decoration */}
          <div className="flex items-center gap-2 opacity-30">
            <div className="w-2 h-2 rounded-full border border-brand-cyan" />
            <div className="h-px flex-1 bg-gradient-to-r from-brand-cyan to-transparent" />
            <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan/50" />
            <div className="h-px w-8 bg-brand-cyan/40" />
            <div className="w-2 h-2 rounded-full border border-brand-teal" />
          </div>

          {/* Bottom row */}
          <div className="flex justify-between items-end">
            <div>
              <p
                className="text-[9px] sm:text-[10px] uppercase tracking-widest mb-1"
                style={{ color: "rgba(0,212,255,0.5)" }}
              >
                Card Holder
              </p>
              <p
                className="text-xs sm:text-sm font-bold tracking-wider text-white"
              >
                Your Name Here
              </p>
            </div>
            <div className="text-right">
              <p
                className="text-[9px] sm:text-[10px] uppercase tracking-widest mb-1"
                style={{ color: "rgba(0,212,255,0.5)" }}
              >
                TNS Digital
              </p>
              <p className="text-xs sm:text-sm font-bold text-brand-cyan tracking-wider">
                NFC Card
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Card shadow */}
      <div
        className="mx-auto mt-3 w-[85%] h-5 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,212,255,0.2) 0%, transparent 70%)",
          filter: "blur(10px)",
        }}
      />
    </motion.div>
  );
}

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-200, 200], [10, -10]);
  const rotateY = useTransform(mouseX, [-200, 200], [-10, 10]);

  const stats = [
    { value: 15000, label: "Cards Delivered", suffix: "+" },
    { value: 98, label: "Satisfaction Rate", suffix: "%" },
    { value: 50, label: "Countries Reached", suffix: "+" },
  ];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Floating badges
  const floatingItems = [
    { icon: <Wifi className="h-4 w-4 text-brand-cyan" />, label: "NFC Enabled", delay: 0 },
    { icon: <Share2 className="h-4 w-4 text-brand-teal" />, label: "One Tap Share", delay: 0.4 },
    { icon: <Zap className="h-4 w-4 text-brand-blue" />, label: "Instant Connect", delay: 0.8 },
    { icon: <Star className="h-4 w-4 text-amber-400" />, label: "Premium Build", delay: 1.2 },
  ];

  return (
    <section className="relative w-full min-h-screen pt-[70px] overflow-hidden flex flex-col justify-center">

      {/* Background glow arc */}
      <div className="cyan-glow-arc" />

      {/* Glow orbs */}
      <div className="glow-orb w-[500px] h-[500px] bg-brand-cyan top-10 left-[-200px] -z-10" />
      <div className="glow-orb w-[400px] h-[400px] bg-brand-blue bottom-[-80px] right-[-100px] -z-10" />
      <div className="glow-orb w-[300px] h-[300px] bg-brand-teal top-[30%] right-[5%] -z-10" />


      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center py-14 md:py-20 z-10">

        {/* Left column */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">

          {/* Category chip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-300 mb-6"
          >
            <Wifi className="h-3.5 w-3.5 text-brand-cyan" />
            The Future of Networking
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.3 }}
            className="text-[40px] md:text-[48px] lg:text-[52px] text-white leading-[1.15] font-normal tracking-tight"
          >
            Your Business
            <br />
            Card,{" "}
            <span className="shimmer-text font-black">Reimagined.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.4 }}
            className="mt-6 text-base md:text-lg text-gray-400 max-w-xl leading-relaxed"
          >
            TNS NFC digital business cards let you share your contact, social media, and portfolio with a single tap. No paper. No waste. Just seamless, instant connections.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.5 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center lg:items-start"
          >
            <a
              href="#products"
              id="hero-shop-now"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-brand-cyan text-brand-cyan font-bold text-base hover:bg-brand-cyan/10 transition-all duration-300"
            >
              <Zap className="h-4 w-4" />
              Shop Now
            </a>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base border border-white/15 text-gray-300 hover:border-brand-cyan/40 hover:text-white hover:bg-white/5 transition-all duration-300"
            >
              How It Works
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.65 }}
            className="mt-12 flex flex-wrap justify-center lg:justify-start gap-8"
          >
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center lg:items-start">
                <span className="text-2xl md:text-3xl font-black text-white">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} delay={3.65 + i * 0.15} />
                </span>
                <span className="text-xs text-gray-500 mt-0.5 font-medium">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column: 3D Card + floating badges */}
        <div className="lg:col-span-6 flex justify-center items-center relative mt-8 lg:mt-0">

          {/* Floating badges */}
          {floatingItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 3.8 + item.delay }}
              className={`absolute glass-card rounded-xl px-3 py-2 flex items-center gap-2 glow-border-cyan z-30 ${
                i === 0 ? "-top-2 left-4 md:left-10" :
                i === 1 ? "-top-2 right-4 md:right-10" :
                i === 2 ? "bottom-12 left-0 md:left-4" :
                "bottom-10 right-2 md:right-6"
              }`}
            >
              {item.icon}
              <span className="text-[11px] font-semibold text-white whitespace-nowrap">{item.label}</span>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.5, filter: "blur(10px)", rotateY: 90 }}
            animate={{ 
              opacity: [0, 1, 0, 1], 
              scale: [0.5, 1.1, 0.8, 1],
              filter: ["blur(10px)", "blur(0px)", "blur(10px)", "blur(0px)"],
              rotateY: [90, 0, -90, 0]
            }}
            transition={{ duration: 2.8, times: [0, 0.35, 0.65, 1], ease: "easeInOut", delay: 3.5 }}
            className="relative flex items-center justify-center cursor-grab active:cursor-grabbing perspective-1200 py-12"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <NFCCardVisual tiltX={rotateX} tiltY={rotateY} />

            {/* NFC pulse circle behind card */}
            <div
              className="absolute w-[250px] h-[250px] rounded-full pointer-events-none -z-10"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)",
                animation: "nfc-pulse 2.5s ease-in-out infinite",
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.7 }}
        className="flex justify-center pb-8"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[11px] text-gray-500 tracking-widest uppercase">Scroll to explore</span>
          <div className="w-5 h-8 rounded-full border border-white/15 flex justify-center pt-1.5">
            <div className="w-1 h-2.5 rounded-full bg-brand-cyan animate-bounce" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
