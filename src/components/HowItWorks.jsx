import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CreditCard, Wifi, UserCheck, BarChart2 } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: <CreditCard className="h-7 w-7" />,
    color: "from-[#00d4ff] to-[#0088ff]",
    iconBg: "bg-[#00d4ff]/10 border-[#00d4ff]/30 shadow-[0_0_20px_rgba(0,212,255,0.08)]",
    iconColor: "text-[#00d4ff]",
    title: "Order Your Card",
    description:
      "Choose your card material — PVC, Metal, or Bamboo. Customize the design and we'll ship it straight to your door.",
  },
  {
    step: "02",
    icon: <Wifi className="h-7 w-7" />,
    color: "from-[#4f46e5] to-[#4338ca]",
    iconBg: "bg-[#4f46e5]/10 border-[#4f46e5]/30 shadow-[0_0_20px_rgba(79,70,229,0.08)]",
    iconColor: "text-[#6366f1]",
    title: "Set Up Your Profile",
    description:
      "Log in to your TNS dashboard. Add your name, phone, email, social links, website, and a profile photo.",
  },
  {
    step: "03",
    icon: <UserCheck className="h-7 w-7" />,
    color: "from-[#10b981] to-[#059669]",
    iconBg: "bg-[#10b981]/10 border-[#10b981]/30 shadow-[0_0_20px_rgba(16,185,129,0.08)]",
    iconColor: "text-[#10b981]",
    title: "Tap & Share",
    description:
      "Hold your TNS card near any smartphone. Your contact details, profile, and links appear instantly — no app required.",
  },
  {
    step: "04",
    icon: <BarChart2 className="h-7 w-7" />,
    color: "from-[#f59e0b] to-[#d97706]",
    iconBg: "bg-[#f59e0b]/10 border-[#f59e0b]/30 shadow-[0_0_20px_rgba(245,158,11,0.08)]",
    iconColor: "text-[#f59e0b]",
    title: "Track Your Impact",
    description:
      "See who viewed your card, what links they clicked, and how your network is growing — all in real time.",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section ref={ref} id="how-it-works" className="relative w-full py-24 md:py-32 overflow-hidden">
      {/* Glow orbs */}
      <div className="glow-orb w-[400px] h-[400px] bg-brand-teal/15 top-0 left-0 -z-10" />
      <div className="glow-orb w-[350px] h-[350px] bg-brand-blue/15 bottom-0 right-0 -z-10" />

      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-teal/10 border border-brand-teal/20 text-xs font-semibold text-brand-teal mb-5">
            <Wifi className="h-3.5 w-3.5" />
            Simple Process
          </div>
          <h2 className="text-[40px] md:text-[48px] lg:text-[52px] text-white leading-[1.15] font-normal tracking-tight">
            Up and running in{" "}
            <span className="gradient-text-cyan font-black">4 easy steps</span>
          </h2>
          <p className="mt-5 text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            Getting started with TNS is fast and effortless. From order to your first tap in under a week.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-[50px] left-[calc(12.5%+38px)] right-[calc(12.5%+38px)] h-px bg-white/5 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 35 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative mb-7 z-10 mt-3">
                  <div
                    className={`w-[76px] h-[76px] rounded-[22px] border-[1.5px] flex items-center justify-center ${step.iconBg} ${step.iconColor} group-hover:scale-105 transition-transform duration-300 backdrop-blur-sm`}
                  >
                    {step.icon}
                  </div>
                </div>

                {/* Step number text */}
                <span
                  className="text-[10px] font-bold tracking-[0.2em] uppercase mb-2.5 text-gray-500"
                >
                  Step {step.step}
                </span>

                <h3 className="font-bold text-white mb-3.5 text-center w-full" style={{ fontSize: '18px', lineHeight: '1.4' }}>{step.title}</h3>
                <p className="text-[13.5px] text-[#8c94a6] leading-relaxed max-w-[250px]">{step.description}</p>

                {/* Bottom line */}
                <div className={`mt-7 h-0.5 w-10 bg-gradient-to-r ${step.color} opacity-70 group-hover:w-16 transition-all duration-300`} />
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
