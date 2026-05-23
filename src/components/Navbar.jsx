import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Sun, Moon, Zap } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "dark";
    }
    return "dark";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
    } else {
      root.classList.remove("light");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "Products", href: "#products" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "glass-panel shadow-[0_4px_30px_rgba(0,212,255,0.08)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Thin neon top border */}
      <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 h-[70px] flex items-center justify-between">

        {/* Logo */}
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2.5 flex-shrink-0"
        >
          <img
            src="/logo.png"
            alt="TNS Digital NFC Cards"
            className="h-9 w-auto object-contain"
          />
        </motion.a>

        {/* Desktop Nav */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hidden lg:flex items-center gap-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors duration-250 rounded-lg hover:bg-white/5"
            >
              {link.name}
              <span className="absolute bottom-0.5 left-4 right-4 h-[1px] bg-gradient-to-r from-brand-cyan to-brand-blue scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </motion.div>

        {/* Desktop Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="hidden lg:flex items-center gap-3"
        >
          {/* Theme Toggle */}
          <div
            className={`flex items-center border rounded-full p-1 gap-0.5 relative overflow-hidden transition-all duration-300 cursor-pointer ${
              theme === "dark"
                ? "bg-white/5 border-white/10"
                : "bg-black/5 border-black/10"
            }`}
          >
            <div
              className={`absolute inset-1 w-[calc(50%-3px)] h-[calc(100%-8px)] rounded-full transition-transform duration-300 ease-out ${
                theme === "dark" ? "bg-white/10 border border-white/20" : "bg-black/10"
              }`}
              style={{
                transform: theme === "light" ? "translateX(0)" : "translateX(100%)",
                left: "4px",
              }}
            />
            <button
              onClick={() => setTheme("light")}
              className={`relative z-10 p-2 rounded-full flex items-center justify-center transition-colors duration-300 ${
                theme === "light" ? "text-gray-800" : "text-gray-400 hover:text-gray-200"
              }`}
            >
              <Sun className="h-4 w-4" />
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`relative z-10 p-2 rounded-full flex items-center justify-center transition-colors duration-300 ${
                theme === "dark" ? "text-white" : "text-gray-400 hover:text-gray-700"
              }`}
            >
              <Moon className="h-4 w-4" />
            </button>
          </div>

          <a
            href="#products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-brand-cyan text-brand-cyan text-sm font-bold hover:bg-brand-cyan/10 transition-all duration-300"
          >
            <Zap className="h-3.5 w-3.5" />
            Order Now
          </a>
        </motion.div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full text-gray-400 hover:text-white transition-colors"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="p-2 text-gray-400 hover:text-white transition-colors"
            id="mobile-menu-btn"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden glass-panel border-t border-white/5 overflow-hidden"
            id="mobile-menu"
          >
            <div className="px-5 py-6 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-medium text-gray-300 hover:text-white transition-colors py-3 border-b border-white/5 flex items-center gap-3"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                  {link.name}
                </a>
              ))}
              <a
                href="#products"
                onClick={() => setIsOpen(false)}
                className="btn-neon-glow mt-4 w-full py-3 rounded-full text-center text-sm font-bold bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-teal text-white flex items-center justify-center gap-2"
              >
                <Zap className="h-4 w-4" />
                Order Your Card Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
