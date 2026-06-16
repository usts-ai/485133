import React from "react";
import { motion } from "framer-motion";
import { footerLinks, socialLinks } from "../data/mockData";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#001a3a] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00AEEF]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 mb-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-4"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-[#00AEEF] flex items-center justify-center">
                  <span className="text-white font-bold text-sm">SP</span>
                </div>
                <span className="font-bold text-xl">
                  Siège<span className="text-[#00AEEF]">Prime</span>
                </span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                La plateforme de domiciliation d&apos;entreprise qui automatise
                vos démarches administratives.
              </p>
            </motion.div>

            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#00AEEF] hover:border-[#00AEEF]/30 hover:bg-[#00AEEF]/10 transition-all"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.name}
                >
                  <span className="text-xs font-bold">
                    {social.name.charAt(0)}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-white mb-4 capitalize text-sm">
                {category === "services"
                  ? "Services"
                  : category === "entreprise"
                  ? "Entreprise"
                  : "Légal"}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="text-white/50 text-sm hover:text-[#00AEEF] transition-colors inline-block"
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs md:text-sm text-center md:text-left">
            © 2026 SiègePrime. Tous droits réservés.
          </p>
          <div className="flex items-center gap-2 text-white/40 text-xs">
            <motion.span
              className="flex items-center gap-1.5"
              whileHover={{ color: "#00AEEF" }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Plateforme sécurisée SSL/TLS
            </motion.span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
