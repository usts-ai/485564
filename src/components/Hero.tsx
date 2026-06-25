import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IMAGES, STATS } from '../data/mockData';

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const titleWords = ['Composez', 'votre', 'licol', 'en', 'corde'];

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1A1410]"
    >
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Cheval en paddock"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1410]/70 via-[#1A1410]/50 to-[#1A1410]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1410]/80 via-transparent to-[#1A1410]/60" />
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-32 bg-gradient-to-b from-transparent via-[#C9A227]/30 to-transparent"
            style={{ left: `${15 + i * 14}%`, top: `${10 + (i % 3) * 20}%` }}
            animate={{ y: [0, -40, 0], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <motion.div style={{ y: textY, opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C9A227]/30 bg-[#C9A227]/10 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#C9A227] animate-pulse" />
              <span className="text-xs tracking-[0.2em] uppercase text-[#C9A227]">
                Configurateur 3D nouvelle generation
              </span>
            </motion.div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#F4EDE4] leading-[1.1] mb-6">
              {titleWords.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-block mr-3 md:mr-4 ${
                    word === 'licol' ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#C9A227] to-[#E8D48B]' : ''
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-[#F4EDE4]/60 text-base md:text-lg max-w-lg leading-relaxed mb-8"
            >
              Visualisez en temps reel la robe de votre cheval et personnalisez chaque detail de votre licol en corde. Une experience immersive digne des plus belles selleries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href="#configurateur"
                whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(201,162,39,0.35)' }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-[#C9A227] to-[#8B6914] text-[#1A1410] font-semibold text-center shadow-xl shadow-[#C9A227]/20"
              >
                Lancer le configurateur
              </motion.a>
              <motion.a
                href="#fonctionnalites"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-full border border-[#F4EDE4]/20 text-[#F4EDE4] text-center hover:bg-[#F4EDE4]/5 transition-colors"
              >
                Decouvrir les fonctionnalites
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#C9A227]/20 shadow-2xl shadow-black/40">
              <img
                src={IMAGES.horsePortrait}
                alt="Portrait de cheval"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1410] via-transparent to-transparent" />

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-6 -right-6 w-24 h-24 rounded-full border border-dashed border-[#C9A227]/40"
              />
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#1A1410]/80 backdrop-blur-md border border-[#F4EDE4]/10"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[#C9A227]">Apercu 3D</p>
                    <p className="text-[#F4EDE4] text-sm font-medium">Licol torsade marine</p>
                  </div>
                  <div className="flex gap-1">
                    {['#1B3A5C', '#C4A77D', '#C9A227'].map((c) => (
                      <span key={c} className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 md:mt-24"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4, borderColor: 'rgba(201,162,39,0.4)' }}
              className="p-4 md:p-6 rounded-2xl bg-[#F4EDE4]/5 border border-[#F4EDE4]/10 backdrop-blur-sm text-center"
            >
              <motion.p
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6 + i * 0.1, type: 'spring' }}
                className="font-serif text-2xl md:text-3xl text-[#C9A227] mb-1"
              >
                {stat.value}
              </motion.p>
              <p className="text-[10px] md:text-xs text-[#F4EDE4]/50 uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <a href="#configurateur" className="flex flex-col items-center gap-2 text-[#F4EDE4]/40 hover:text-[#C9A227] transition-colors">
          <span className="text-[10px] tracking-[0.3em] uppercase">Defiler</span>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
