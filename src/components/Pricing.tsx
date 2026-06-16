import React from "react";
import { motion } from "framer-motion";
import { pricingPlans } from "../data/mockData";

const Pricing: React.FC = () => {
  return (
    <section id="tarifs" className="py-20 md:py-32 bg-[#F8FAFC] relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00AEEF]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#002D62]/5 text-[#002D62] text-sm font-semibold mb-4">
            Tarifs
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4 tracking-tight">
            Des offres adaptées à chaque ambition
          </h2>
          <p className="text-[#333333]/70 text-base md:text-lg max-w-2xl mx-auto">
            Transparence totale, sans frais cachés. Choisissez la formule qui
            correspond à vos besoins.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className={`relative flex flex-col p-6 md:p-8 rounded-2xl md:rounded-3xl ${
                plan.highlighted
                  ? "bg-[#002D62] text-white shadow-2xl shadow-[#002D62]/30 scale-100 md:scale-105 z-10"
                  : "bg-white border border-gray-100 shadow-sm"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#00AEEF] text-white text-xs font-bold rounded-full uppercase tracking-wider">
                  Populaire
                </div>
              )}

              <h3
                className={`text-xl font-bold mb-2 ${
                  plan.highlighted ? "text-white" : "text-[#002D62]"
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`text-sm mb-6 ${
                  plan.highlighted ? "text-white/60" : "text-[#333333]/60"
                }`}
              >
                {plan.description}
              </p>

              <div className="mb-6">
                <span
                  className={`text-4xl md:text-5xl font-bold ${
                    plan.highlighted ? "text-[#00AEEF]" : "text-[#002D62]"
                  }`}
                >
                  {plan.price}€
                </span>
                <span
                  className={`text-sm ${
                    plan.highlighted ? "text-white/50" : "text-[#333333]/50"
                  }`}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.highlighted ? "text-[#00AEEF]" : "text-[#002D62]"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span
                      className={
                        plan.highlighted ? "text-white/80" : "text-[#333333]/70"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <motion.button
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition-colors ${
                  plan.highlighted
                    ? "bg-[#00AEEF] text-white hover:bg-[#00AEEF]/90"
                    : "bg-[#002D62] text-white hover:bg-[#002D62]/90"
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Choisir {plan.name}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
