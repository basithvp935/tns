import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is a TNS NFC Business Card?",
    answer: "A TNS NFC Business Card is a smart, digital alternative to traditional paper business cards. It contains an embedded NFC chip that allows you to instantly share your contact details, social media links, and portfolio by simply tapping the card on a compatible smartphone."
  },
  {
    question: "How does the NFC Business Card work?",
    answer: "It works using Near Field Communication (NFC) technology. When you tap your TNS card against an NFC-enabled smartphone, it triggers a notification on the phone containing a link to your digital profile. No app is required for the receiver to view your details."
  },
  {
    question: "Can TNS cards be customized with a company logo and design?",
    answer: "Absolutely! We offer full customization options. You can add your company logo, choose your brand colors, and work with our design team to create a premium, fully bespoke card that perfectly represents your professional identity."
  },
  {
    question: "What is the 'Exchange Contact' feature?",
    answer: "When someone opens your digital profile, they have the option to easily save your details directly to their phone's contacts. They can also fill out a short form on your profile to send their contact details back to you, ensuring a seamless two-way exchange."
  },
  {
    question: "Can I update my information after the card is printed?",
    answer: "Yes, that's the beauty of TNS cards! They are dynamic. You can update your contact information, profile picture, or links at any time through our online dashboard. The changes are instantly reflected on your card without ever needing to print a new one."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={ref} className="relative w-full py-24 bg-dark-950 overflow-hidden border-t border-dark-700 transition-colors duration-300">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-cyan/5 blur-[120px] pointer-events-none rounded-full" />
      
      <div className="max-w-4xl mx-auto px-5 md:px-8 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-center text-white mb-16 tracking-tight transition-colors duration-300"
        >
          Frequently Asked <span className="text-[darkblue] font-black">Questions</span>
        </motion.h2>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className={`rounded-2xl border transition-all duration-300 ${
                openIndex === index 
                  ? "bg-dark-900 border-brand-cyan/30 shadow-[0_0_25px_rgba(0,212,255,0.08)]" 
                  : "bg-dark-900/50 border-dark-700 hover:border-brand-cyan/20 hover:bg-dark-800"
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none"
              >
                <span className="text-sm md:text-base font-semibold text-white pr-8 transition-colors duration-300">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 text-brand-cyan transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? "rotate-180" : ""
                  }`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 md:px-6 pb-6 text-gray-400 text-sm leading-relaxed border-t border-dark-700 pt-4 mt-2 transition-colors duration-300">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
