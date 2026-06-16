import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/mockData";

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-[#002D62]/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#accueil");
            }}
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-[#002D62] flex items-center justify-center relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-[#00AEEF]"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 text-white font-bold text-sm md:text-base">
                SP
              </span>
            </div>
            <span
              className={`font-bold text-lg md:text-xl tracking-tight transition-colors ${
                scrolled ? "text-[#002D62]" : "text-white"
              }`}
            >
              Siège<span className="text-[#00AEEF]">Prime</span>
            </span>
          </motion.a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                onMouseEnter={() => setActiveDropdown(link.href)}
                onMouseLeave={() => setActiveDropdown(null)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  scrolled
                    ? "text-[#333333] hover:text-[#002D62]"
                    : "text-white/90 hover:text-white"
                }`}
                whileHover={{ y: -1 }}
              >
                {link.label}
                <motion.span
                  className="absolute bottom-0 left-1/2 h-0.5 bg-[#00AEEF] rounded-full"
                  initial={{ width: 0, x: "-50%" }}
                  animate={{
                    width: activeDropdown === link.href ? "60%" : 0,
                    x: "-50%",
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <motion.button
              className={`px-5 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                scrolled
                  ? "text-[#002D62] hover:bg-[#002D62]/5"
                  : "text-white hover:bg-white/10"
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Connexion
            </motion.button>
            <motion.button
              className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-[#00AEEF] text-white shadow-lg shadow-[#00AEEF]/30"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0,174,239,0.4)",
              }}
              whileTap={{ scale: 0.97 }}
            >
              Démarrer
            </motion.button>
          </div>

          <button
            className="lg:hidden relative w-10 h-10 flex items-center justify-center"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <div className="flex flex-col gap-1.5">
              <motion.span
                animate={{
                  rotate: mobileOpen ? 45 : 0,
                  y: mobileOpen ? 6 : 0,
                }}
                className={`block w-6 h-0.5 ${
                  scrolled || mobileOpen ? "bg-[#002D62]" : "bg-white"
                }`}
              />
              <motion.span
                animate={{ opacity: mobileOpen ? 0 : 1 }}
                className={`block w-6 h-0.5 ${
                  scrolled || mobileOpen ? "bg-[#002D62]" : "bg-white"
                }`}
              />
              <motion.span
                animate={{
                  rotate: mobileOpen ? -45 : 0,
                  y: mobileOpen ? -6 : 0,
                }}
                className={`block w-6 h-0.5 ${
                  scrolled || mobileOpen ? "bg-[#002D62]" : "bg-white"
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="block px-4 py-3 text-[#333333] font-medium rounded-xl hover:bg-[#002D62]/5 hover:text-[#002D62] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="pt-4 flex flex-col gap-2">
                <button className="w-full py-3 text-[#002D62] font-medium border border-[#002D62]/20 rounded-xl">
                  Connexion
                </button>
                <button className="w-full py-3 bg-[#00AEEF] text-white font-semibold rounded-xl">
                  Démarrer
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
