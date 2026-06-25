import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROCESS_STEPS, IMAGES } from '../data/mockData';

const ProcessSection = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="processus" className="relative py-20 md:py-32 bg-[#F4EDE4] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#8B6914] mb-3 block">
              Comment ca marche
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1A1410] mb-6">
              De l idee au licol parfait
            </h2>
            <p className="text-[#1A1410]/60 mb-8 text-sm md:text-base leading-relaxed">
              Quatre etapes simples pour creer le licol en corde qui sublimera votre cheval. Une interface intuitive guidee par des animations fluides.
            </p>

            <div className="space-y-3">
              {PROCESS_STEPS.map((step, i) => (
                <motion.button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  whileHover={{ x: 6 }}
                  className={`w-full text-left p-4 md:p-5 rounded-2xl transition-all flex gap-4 items-start ${
                    activeStep === i
                      ? 'bg-[#1A1410] text-[#F4EDE4] shadow-xl'
                      : 'bg-white text-[#1A1410]/70 hover:bg-white/80 shadow-sm'
                  }`}
                >
                  <span
                    className={`font-serif text-2xl leading-none ${
                      activeStep === i ? 'text-[#C9A227]' : 'text-[#C9A227]/40'
                    }`}
                  >
                    {step.step}
                  </span>
                  <div>
                    <p className="font-medium text-sm md:text-base">{step.title}</p>
                    <p className={`text-xs md:text-sm mt-1 ${activeStep === i ? 'text-[#F4EDE4]/50' : 'text-[#1A1410]/40'}`}>
                      {step.description}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#1A1410]/10 aspect-[4/5] sm:aspect-[3/4]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeStep}
                  src={
                    activeStep === 0
                      ? IMAGES.horsePortrait
                      : activeStep === 1
                        ? IMAGES.ropeDetail
                        : activeStep === 2
                          ? IMAGES.stable
                          : IMAGES.equestrian
                  }
                  alt={PROCESS_STEPS[activeStep].title}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1410]/80 via-transparent to-transparent" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-white/90 backdrop-blur-md"
                >
                  <p className="text-xs text-[#8B6914] uppercase tracking-wider mb-1">
                    Etape {PROCESS_STEPS[activeStep].step}
                  </p>
                  <p className="font-serif text-lg text-[#1A1410]">{PROCESS_STEPS[activeStep].title}</p>
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-6 right-6 flex gap-1.5">
                {PROCESS_STEPS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveStep(i)}
                    className={`h-1 rounded-full transition-all ${
                      activeStep === i ? 'w-8 bg-[#C9A227]' : 'w-4 bg-white/50'
                    }`}
                    aria-label={`Etape ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-4 -left-4 w-20 h-20 border border-dashed border-[#C9A227]/30 rounded-full pointer-events-none hidden sm:block"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
