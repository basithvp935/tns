import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wifi } from "lucide-react";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time before the app reveals
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2800); // 2.8 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(20px)", scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050810] overflow-hidden"
        >
          {/* Background glowing orbs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-cyan/15 blur-[120px] rounded-full mix-blend-screen" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand-blue/15 blur-[100px] rounded-full mix-blend-screen" />

          {/* TNS Card Graphic */}
          <motion.div
            initial={{ opacity: 0, y: 50, rotateX: 45, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              rotateX: [45, 0, 0, -5],
              rotateY: [0, 0, 10, 0],
              scale: 1
            }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="relative w-72 h-44 rounded-2xl bg-gradient-to-br from-[#101828] to-[#0a0f1a] border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.6)] flex items-center justify-center mb-12 overflow-hidden"
          >
            {/* Inner card glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/5 to-transparent" />
            
            {/* TNS Logo */}
            <div className="z-10 flex items-center justify-center px-8">
              <img src="/logo.png" alt="TNS" className="h-14 sm:h-16 w-auto object-contain drop-shadow-lg" />
            </div>

            {/* NFC Wave indication */}
            <div className="absolute top-5 right-5 z-10 opacity-70">
              <Wifi className="w-6 h-6 text-brand-cyan rotate-90" strokeWidth={2.5} />
            </div>
          </motion.div>

          {/* Loading text and progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col items-center gap-5 w-64 relative z-10"
          >
            <div className="text-brand-cyan text-xs font-bold tracking-[0.3em] uppercase animate-pulse">
              Initializing
            </div>
            
            {/* Loading Bar Container */}
            <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden relative">
              {/* Animated Progress Bar */}
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.2, ease: "easeInOut" }}
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-cyan"
              />
            </div>
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
