import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, ArrowRight, Wifi, MessageSquare, Phone, Mail, MapPin, Send } from "lucide-react";

export default function CTAContact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSendMessage = (e) => {
    e.preventDefault();
    const phoneNumber = "917902246520";
    const text = `*New Contact Form Inquiry*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Message:* ${formData.message}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, "_blank");
  };

  return (
    <section ref={ref} id="contact" className="relative w-full py-24 md:py-32 overflow-hidden bg-dark-950 transition-colors duration-300">
      {/* Background glow and huge text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-brand-cyan/15 blur-[120px] pointer-events-none" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0 flex justify-center overflow-hidden">
        <span className="text-[120px] md:text-[220px] font-black text-white/[0.03] tracking-tighter uppercase select-none">
          Contact
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-5 md:px-8 relative z-10">
        
        {/* Contact Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Side: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-xs font-semibold text-brand-cyan w-fit mb-6">
              <span className="flex items-center justify-center w-4 h-4 rounded-full bg-brand-cyan/20 text-[10px] font-bold text-brand-cyan">?</span>
              Contact
            </div>

            <h3 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight transition-colors duration-300">Get in touch</h3>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-10 max-w-sm transition-colors duration-300">
              Have questions or ready to transform your business with a smart NFC card?
            </p>

            <div className="flex flex-col gap-3">
              {[
                { icon: <Mail className="h-4 w-4 text-gray-400" />, label: "Email us", value: "basithvadakkan345@gmail.com" },
                { icon: <Phone className="h-4 w-4 text-gray-400" />, label: "Call us", value: "7902246520" },
                { icon: <MapPin className="h-4 w-4 text-gray-400" />, label: "Our location", value: "Dubai, UAE" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-[20px] bg-dark-900 border border-dark-700 group hover:bg-dark-800 transition-all duration-300 cursor-pointer shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-dark-700 flex items-center justify-center shadow-inner shadow-white/5">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white mb-0.5 transition-colors duration-300">{item.label}</p>
                      <p className="text-xs text-gray-400 transition-colors duration-300">{item.value}</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    <ArrowRight className="h-3.5 w-3.5 text-gray-400 -rotate-45" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="bg-dark-900/60 backdrop-blur-xl rounded-[32px] p-2 border border-dark-700 shadow-2xl relative transition-colors duration-300"
          >
            {/* Inner subtle glow */}
            <div className="absolute inset-0 rounded-[32px] pointer-events-none shadow-[inset_0_0_80px_rgba(255,255,255,0.02)]" />
            
            <div className="bg-dark-900/90 rounded-[28px] p-6 md:p-8 relative z-10 border border-dark-700 transition-colors duration-300">
              <form
                onSubmit={handleSendMessage}
                className="flex flex-col gap-4"
                id="contact-form"
              >
                <div className="flex flex-col gap-3">
                  <input
                    type="text"
                    id="contact-name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-dark-800 border border-dark-700 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-cyan/30 transition-all shadow-inner"
                  />
                  
                  <input
                    type="email"
                    id="contact-email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-dark-800 border border-dark-700 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-cyan/30 transition-all shadow-inner"
                  />

                  <textarea
                    id="contact-message"
                    rows={6}
                    placeholder="Message"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-dark-800 border border-dark-700 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-cyan/30 transition-all resize-none shadow-inner"
                  />
                </div>

                <button
                  type="submit"
                  id="contact-submit"
                  className="w-full mt-2 flex items-center justify-center py-4 rounded-2xl border border-brand-cyan text-brand-cyan font-bold text-sm hover:bg-brand-cyan/10 transition-colors duration-300 shadow-[0_0_15px_rgba(0,212,255,0.1)]"
                >
                  Submit
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
