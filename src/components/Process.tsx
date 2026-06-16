import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { processSteps } from "../data/mockData";

const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="processus" className="py-20 md:py-32 bg-[#002D62] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#00AEEF] text-sm font-semibold mb-4">
            Comment ça marche
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Quatre étapes, zéro friction
          </h2>
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto">
            De la souscription à l&apos;activation, chaque étape est pensée
            pour vous faire gagner du temps.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10 md:mb-14">
          {processSteps.map((step, i) => (
            <motion.button
              key={step.step}
              onClick={() => setActiveStep(i)}
              className={`px-4 md:px-6 py-2.5 md:py-3 rounded-xl md:rounded-2xl text-sm md:text-base font-medium transition-all ${
                activeStep === i
                  ? "bg-[#00AEEF] text-white shadow-lg shadow-[#00AEEF]/30"
                  : "bg-white/10 text-white/70 hover:bg-white/15"
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="text-[#00AEEF] mr-2 font-bold">
                {activeStep === i ? "" : step.step}
              </span>
              {step.title}
            </motion.button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.4 }}
              className="order-2 lg:order-1"
            >
              <div className="text-[#00AEEF] text-6xl md:text-8xl font-bold opacity-20 mb-2">
                {processSteps[activeStep].step}
              </div>
              <h3 className="text-2xl md:text-4xl font-bold text-white mb-4">
                {processSteps[activeStep].title}
              </h3>
              <p className="text-white/70 text-base md:text-lg leading-relaxed mb-6">
                {processSteps[activeStep].description}
              </p>
              <div className="flex gap-2">
                {processSteps.map((_, i) => (
                  <motion.div
                    key={i}
                    className={`h-1 rounded-full ${
                      i === activeStep ? "bg-[#00AEEF]" : "bg-white/20"
                    }`}
                    animate={{ width: i === activeStep ? 48 : 24 }}
                    transition={{ duration: 0.3 }}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`img-${activeStep}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="order-1 lg:order-2 relative"
            >
              <div className="relative rounded-2xl md:rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-black/30">
                <img
                  src={processSteps[activeStep].image}
                  alt={processSteps[activeStep].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002D62]/60 to-transparent" />
              </div>
              <motion.div
                className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 w-20 h-20 md:w-28 md:h-28 bg-[#00AEEF] rounded-2xl flex items-center justify-center shadow-xl"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <span className="text-white text-2xl md:text-3xl font-bold">
                  {processSteps[activeStep].step}
                </span>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Process;
