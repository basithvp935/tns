import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, MessageSquarePlus, Wand2, PenTool } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck strokeWidth={1.5} className="h-8 w-8 text-brand-cyan" />,
    title: "Secure",
    description: "Your data is encrypted to ensure the security and prevent unauthorized access in case of loss or theft.",
  },
  {
    icon: <MessageSquarePlus strokeWidth={1.5} className="h-8 w-8 text-brand-cyan" />,
    title: "Instant Sharing",
    description: "The simple tap transfers data quickly, while scanning provides easy access to details and URLs.",
  },
  {
    icon: <Wand2 strokeWidth={1.5} className="h-8 w-8 text-brand-cyan" />,
    title: "Enhanced Engagement",
    description: "Our products can share links to your website, social media and more to boost brand engagement.",
  },
  {
    icon: <PenTool strokeWidth={1.5} className="h-8 w-8 text-brand-cyan" />,
    title: "Customizable Solutions",
    description: "Our NFC cards and digital interfaces can be customized to fit your specific needs and align with your brand.",
  },
];

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section ref={ref} id="features" className="relative w-full py-24 md:py-32 overflow-hidden bg-dark-950 transition-colors duration-300">
      {/* Background subtle glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-brand-cyan/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-[1300px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
        
        {/* Left Side: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex-1 lg:max-w-[480px]"
        >
          <h2 className="text-[40px] md:text-[48px] lg:text-[52px] text-white leading-[1.15] font-normal tracking-tight mb-6 transition-colors duration-300">
            The <span className="font-black">blocks</span> of a powerful<br/>platform
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-10 pr-4 transition-colors duration-300">
            Our sales team will get in touch to better understand your needs and will help you with the sign-up process.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-lg border border-brand-cyan text-brand-cyan font-bold text-sm hover:bg-brand-cyan/10 transition-colors"
          >
            Get Started Now
          </a>
        </motion.div>

        {/* Right Side: 2x2 Grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5 w-full"
        >
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + (i * 0.1) }}
              className="bg-dark-900 border border-dark-700 rounded-2xl p-8 hover:border-brand-cyan/40 transition-colors shadow-sm"
            >
              <div className="mb-6">
                {feat.icon}
              </div>
              <h3 className="text-[17px] font-bold text-white mb-3 transition-colors duration-300">{feat.title}</h3>
              <p className="text-[13.5px] text-gray-400 leading-[1.6] transition-colors duration-300">
                {feat.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
