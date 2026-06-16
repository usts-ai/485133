import React from "react";
import { motion } from "framer-motion";

const CTA: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1920&q=80"
          alt="Bureau moderne"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#002D62]/95 to-[#002D62]/80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              Prêt à domicilier votre entreprise ?
            </h2>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8">
              Rejoignez plus de 12 000 entreprises qui ont choisi SiègePrime
              pour simplifier leur vie administrative.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <motion.button
                className="px-8 py-4 bg-[#00AEEF] text-white font-semibold rounded-2xl shadow-xl shadow-[#00AEEF]/30"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Créer mon compte
              </motion.button>
              <motion.button
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-2xl border border-white/25"
                whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.2)" }}
                whileTap={{ scale: 0.97 }}
              >
                Contacter un conseiller
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/20"
          >
            <h3 className="text-xl font-bold text-white mb-6">
              Demandez un rappel gratuit
            </h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Nom de votre entreprise"
                className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#00AEEF] transition-colors"
                readOnly
              />
              <input
                type="email"
                placeholder="Votre email professionnel"
                className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#00AEEF] transition-colors"
                readOnly
              />
              <input
                type="tel"
                placeholder="Votre téléphone"
                className="w-full px-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#00AEEF] transition-colors"
                readOnly
              />
              <motion.button
                className="w-full py-4 bg-[#00AEEF] text-white font-semibold rounded-xl"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Être rappelé sous 24h
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
