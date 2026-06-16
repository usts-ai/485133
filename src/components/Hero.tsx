import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });
  const blobX = useTransform(springX, (v) => -v * 1.5);
  const blobY = useTransform(springY, (v) => -v * 1.5);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left - rect.width / 2) / 30);
    mouseY.set((e.clientY - rect.top - rect.height / 2) / 30);
  };

  const words = ["Votre", "siège", "social,", "simplifié."];

  return (
    <section
      id="accueil"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
          alt="Gratte-ciels modernes"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#002D62]/95 via-[#002D62]/80 to-[#002D62]/60" />
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ x: springX, y: springY }}
          className="absolute top-1/4 right-1/4 w-72 h-72 md:w-96 md:h-96 rounded-full bg-[#00AEEF]/10 blur-3xl"
        />
        <motion.div
          style={{ x: blobX, y: blobY }}
          className="absolute bottom-1/4 left-1/4 w-64 h-64 md:w-80 md:h-80 rounded-full bg-[#00AEEF]/15 blur-3xl"
        />
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#00AEEF]/60 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div style={{ opacity, y }} className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 md:pt-36 md:pb-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 md:mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#00AEEF] animate-pulse" />
              <span className="text-white/90 text-xs md:text-sm font-medium">
                Plateforme de domiciliation nouvelle génération
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6 md:mb-8">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.3 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block mr-3 md:mr-4 ${
                    i === 3 ? "text-[#00AEEF]" : ""
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-base sm:text-lg md:text-xl text-white/75 leading-relaxed mb-8 md:mb-10 max-w-xl"
            >
              Automatisez votre domiciliation d&apos;entreprise : souscription,
              paiement, signature électronique et gestion documentaire en un
              seul endroit.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <motion.button
                className="px-8 py-4 bg-[#00AEEF] text-white font-semibold rounded-2xl text-base shadow-xl shadow-[#00AEEF]/30"
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 20px 40px rgba(0,174,239,0.4)",
                }}
                whileTap={{ scale: 0.97 }}
              >
                Commencer gratuitement
              </motion.button>
              <motion.button
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-2xl text-base border border-white/25"
                whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.2)" }}
                whileTap={{ scale: 0.97 }}
              >
                Voir la démo
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
          >
            {[
              { label: "Activation", value: "24h" },
              { label: "Entreprises", value: "12K+" },
              { label: "Sécurité", value: "SSL" },
              { label: "Support", value: "24/7" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + i * 0.1 }}
                whileHover={{ y: -4, backgroundColor: "rgba(255,255,255,0.15)" }}
                className="p-4 md:p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 text-center cursor-default"
              >
                <div className="text-2xl md:text-3xl font-bold text-[#00AEEF]">
                  {item.value}
                </div>
                <div className="text-xs md:text-sm text-white/70 mt-1">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2"
        >
          <motion.div className="w-1 h-2 bg-[#00AEEF] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
