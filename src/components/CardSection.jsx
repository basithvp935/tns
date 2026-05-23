import { useRef } from "react";
import { motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { Star, ArrowRight, CheckCircle2 } from "lucide-react";

const products = [
  {
    id: "sparebanken",
    name: "Møre Card",
    tagline: "Premium Navy Matte",
    badge: "Exclusive",
    badgeColor: "from-indigo-500 to-blue-700",
    price: "AED 199",
    oldPrice: "AED 299",
    glowColor: "rgba(30, 58, 138, 0.4)",
    borderColor: "rgba(30, 58, 138, 0.5)",
    accentColor: "#60a5fa",
    textColor: "#ffffff",
    features: ["Navy Matte Finish", "Custom Logo Block", "Contactless Enabled", "Mastercard Style"],
  },
  {
    id: "hana",
    name: "Hana Card",
    tagline: "Vertical Black Texture",
    badge: "Signature",
    badgeColor: "from-gray-600 to-gray-900",
    price: "AED 249",
    oldPrice: "AED 349",
    glowColor: "rgba(255, 255, 255, 0.15)",
    borderColor: "rgba(255, 255, 255, 0.2)",
    accentColor: "#9ca3af",
    textColor: "#ffffff",
    features: ["Vertical Layout", "Leather Texture", "Minimalist Core", "Metallic Chip"],
  },
  {
    id: "smartcard",
    name: "Smart Card",
    tagline: "Frosted Silver Metal",
    badge: "Modern",
    badgeColor: "from-gray-300 to-gray-500",
    price: "AED 179",
    oldPrice: "AED 229",
    glowColor: "rgba(209, 213, 219, 0.3)",
    borderColor: "rgba(209, 213, 219, 0.6)",
    accentColor: "#374151",
    textColor: "#111827",
    features: ["Silver Metallic", "Gradient Shimmer", "NFC Sensor", "Modern Typography"],
  },
];

function SparebankenCard() {
  return (
    <div
      className="relative w-[160px] h-[260px] sm:w-[180px] sm:h-[290px] rounded-[16px] overflow-hidden select-none mx-auto shadow-2xl"
      style={{
        background: "linear-gradient(135deg, #1c2130 0%, #151824 100%)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "inset 0 1px 1px rgba(255,255,255,0.1), 0 20px 40px -10px rgba(0,0,0,0.5)"
      }}
    >
      {/* Contactless */}
      <div className="absolute top-5 right-5 flex gap-[3px]">
        {[1,2,3,4].map(i => (
          <div key={i} className={`w-[2px] rounded-full bg-gray-400`} style={{ height: `${i * 3 + 4}px`, opacity: 0.5 + (i * 0.1) }} />
        ))}
      </div>

      {/* Chip */}
      <div className="absolute top-16 left-6 w-10 h-12 rounded-[5px] border border-gray-500/30 overflow-hidden" style={{ background: "linear-gradient(135deg, #d4d4d8 0%, #a1a1aa 100%)" }}>
         {/* Chip lines */}
         <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-3 border-y border-gray-500/40" />
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gray-500/40" />
      </div>

      {/* Main Logo block */}
      <div className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="relative w-14 h-10 mb-3">
          <div className="absolute top-0 left-0 w-7 h-7 bg-[#0f121a] rotate-45 transform origin-bottom-right" />
          <div className="absolute top-0 right-0 w-7 h-7 bg-[#0a0c12] rotate-45 transform origin-bottom-left" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-7 h-7 bg-[#1a1f2e] rotate-45" />
        </div>
        <p className="text-[#8c94a6] text-[9px] font-medium tracking-wide">Sparebanken</p>
        <p className="text-[#8c94a6] text-[9px] font-medium tracking-wide">Møre</p>
      </div>

      {/* Mastercard style logo */}
      <div className="absolute bottom-6 right-6 flex">
        <div className="w-6 h-6 rounded-full bg-[#eb001b] mix-blend-screen opacity-90" />
        <div className="w-6 h-6 rounded-full bg-[#f79e1b] mix-blend-screen opacity-90 -ml-2.5" />
      </div>
    </div>
  );
}

function HanaCard() {
  return (
    <div
      className="relative w-[160px] h-[260px] sm:w-[180px] sm:h-[290px] rounded-[14px] overflow-hidden select-none mx-auto shadow-2xl"
      style={{
        background: "linear-gradient(135deg, #2a2d35 0%, #17181c 100%)",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "inset 0 1px 1px rgba(255,255,255,0.15), 0 20px 40px -10px rgba(0,0,0,0.6)"
      }}
    >
      {/* Leather texture overlay */}
      <div 
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Light sweep effect */}
      <div className="absolute top-0 left-[-50%] w-[200%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -rotate-45" />



      {/* Chip */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-10 h-14 rounded-[6px] border border-gray-600/50 overflow-hidden" style={{ background: "linear-gradient(135deg, #71717a 0%, #52525b 100%)" }}>
         {/* Chip lines */}
         <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-4 border-y border-gray-800/40" />
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gray-800/40" />
      </div>

      {/* Bottom logo */}
      <div className="absolute bottom-6 right-5 flex items-center gap-1.5">
        <div className="w-4 h-4 rounded-full bg-[#d1d5db] relative overflow-hidden">
           <div className="absolute top-1/2 right-0 w-2 h-2 bg-[#2a2d35] rounded-tl-full" />
        </div>
        <span className="text-[#d1d5db] font-bold text-sm tracking-tight">bank</span>
      </div>
    </div>
  );
}

function SmartCard() {
  return (
    <div
      className="relative w-[160px] h-[260px] sm:w-[180px] sm:h-[290px] rounded-[16px] overflow-hidden select-none mx-auto shadow-2xl"
      style={{
        background: "linear-gradient(120deg, #f3f4f6 0%, #9ca3af 50%, #d1d5db 100%)",
        border: "1px solid rgba(255,255,255,0.8)",
        boxShadow: "inset 0 1px 2px rgba(255,255,255,0.9), 0 20px 40px -10px rgba(0,0,0,0.3)"
      }}
    >
      {/* Frosted/Metallic wave overlay */}
      <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{ background: "radial-gradient(circle at 30% 70%, #ffffff 0%, transparent 60%)" }} />
      <div className="absolute inset-0 opacity-30 mix-blend-multiply" style={{ background: "radial-gradient(circle at 80% 20%, #4b5563 0%, transparent 50%)" }} />
      
      {/* Contactless */}
      <div className="absolute top-6 right-6 flex items-center gap-1 opacity-80">
        <span className="text-[#1f2937] text-xs font-bold mr-1">₹</span>
        <div className="flex gap-[3px]">
          {[1,2,3].map(i => (
            <div key={i} className={`w-[1.5px] rounded-full bg-[#1f2937]`} style={{ height: `${i * 3 + 4}px`, opacity: 0.5 + (i * 0.1) }} />
          ))}
        </div>
      </div>

      {/* Main Text */}
      <div className="absolute bottom-8 left-6">
        <p className="text-[#1f2937] text-sm font-bold tracking-wider">smart card</p>
      </div>
    </div>
  );
}

function ProductCard3D({ product }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-150, 150], [12, -12]);
  const rotateY = useTransform(mouseX, [-150, 150], [-12, 12]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className="relative perspective-1000 cursor-grab active:cursor-grabbing flex justify-center items-center h-[310px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="preserve-3d transition-all duration-200 ease-out"
      >
        {product.id === "sparebanken" && <SparebankenCard />}
        {product.id === "hana" && <HanaCard />}
        {product.id === "smartcard" && <SmartCard />}

        {/* Card shadow */}
        <div
          className="mx-auto mt-6 w-[70%] h-4 rounded-full"
          style={{
            background: `radial-gradient(ellipse, ${product.glowColor} 0%, transparent 70%)`,
            filter: "blur(10px)",
          }}
        />
      </motion.div>
    </div>
  );
}

export default function CardSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <section ref={ref} id="products" className="relative w-full py-24 md:py-32 overflow-hidden bg-transparent">
      {/* Glow orbs */}
      <div className="glow-orb w-[400px] h-[400px] bg-brand-cyan/10 top-0 right-0 -z-10" />
      <div className="glow-orb w-[350px] h-[350px] bg-brand-blue/10 bottom-0 left-0 -z-10" />

      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-300 mb-5">
            <Star className="h-3.5 w-3.5 text-brand-cyan" />
            Premium Designs
          </div>
          <h2 className="text-[40px] md:text-[48px] lg:text-[52px] text-white leading-[1.15] font-normal tracking-tight">
            Choose Your{" "}
            <span className="gradient-text-cyan font-black">Perfect Card</span>
          </h2>
          <p className="mt-5 text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Elevate your networking with our exclusive collection of ultra-premium smart cards. 
          </p>
        </motion.div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="glass-card rounded-[20px] p-5 sm:p-7 border border-white/10 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 bg-[#0c1017]/80"
              style={{ borderColor: product.borderColor }}
              id={`product-${product.id}`}
            >


              {/* 3D Card Visual Container */}
              <div className="w-full flex justify-center mb-4 relative z-20">
                <ProductCard3D product={product} />
              </div>

              {/* Product Info */}
              <div className="w-full flex-1 flex flex-col relative z-10">
                <h3 className="text-xl font-black text-white mb-1">{product.name}</h3>
                <p className="text-sm text-gray-400 mb-6">{product.tagline}</p>

                {/* Features */}
                <ul className="flex flex-col gap-3 mb-8 w-full text-left">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3 text-sm text-gray-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-cyan" />
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* Bottom CTA Area */}
                <div className="mt-auto flex flex-col gap-4 w-full">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-2xl font-black text-white">{product.price}</span>
                    <span className="text-sm text-gray-500 line-through">{product.oldPrice}</span>
                  </div>
                  <a
                    href="#contact"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-lg border border-brand-cyan bg-[#070b14] text-brand-cyan font-bold text-sm hover:bg-brand-cyan/10 transition-all duration-300"
                  >
                    Select Design
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
