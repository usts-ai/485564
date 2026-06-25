import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IMAGES,
  HALTER_COLORS,
  COAT_COLORS,
  BRAID_PATTERNS,
} from '../data/mockData';

const ConfiguratorPreview = () => {
  const [halterColor, setHalterColor] = useState(HALTER_COLORS[1]);
  const [coatColor, setCoatColor] = useState(COAT_COLORS[0]);
  const [braid, setBraid] = useState(BRAID_PATTERNS[1]);
  const [rotation, setRotation] = useState(0);

  const braidStrokeDash =
    braid.id === 'simple'
      ? 'none'
      : braid.id === 'torsade'
        ? '8 4'
        : braid.id === 'macrame'
          ? '2 3'
          : '6 2 2 2';

  return (
    <section id="configurateur" className="relative py-20 md:py-32 bg-[#F4EDE4] overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C9A227]/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#4A6741]/5 rounded-full blur-[80px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#8B6914] mb-3 block">
            Studio de creation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#1A1410] mb-4">
            Configurateur interactif
          </h2>
          <p className="text-[#1A1410]/60 max-w-2xl mx-auto text-sm md:text-base">
            Personnalisez chaque element de votre licol et observez le rendu en temps reel sur la silhouette de votre cheval.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 order-2 lg:order-1 space-y-6"
          >
            <div className="p-5 md:p-6 rounded-3xl bg-white shadow-xl shadow-[#1A1410]/5 border border-[#1A1410]/5">
              <h3 className="text-xs tracking-[0.2em] uppercase text-[#8B6914] mb-4">Robe du cheval</h3>
              <div className="grid grid-cols-3 gap-2">
                {COAT_COLORS.map((coat) => (
                  <motion.button
                    key={coat.id}
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCoatColor(coat)}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      coatColor.id === coat.id
                        ? 'border-[#C9A227] shadow-lg shadow-[#C9A227]/20'
                        : 'border-transparent'
                    }`}
                  >
                    <img
                      src={IMAGES.horsePortrait}
                      alt={coat.name}
                      className="w-full h-full object-cover"
                      style={{ filter: coat.filter }}
                    />
                    <span className="absolute bottom-0 inset-x-0 bg-[#1A1410]/70 text-[8px] text-white text-center py-1">
                      {coat.name}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="p-5 md:p-6 rounded-3xl bg-white shadow-xl shadow-[#1A1410]/5 border border-[#1A1410]/5">
              <h3 className="text-xs tracking-[0.2em] uppercase text-[#8B6914] mb-4">Style de tressage</h3>
              <div className="space-y-2">
                {BRAID_PATTERNS.map((pattern) => (
                  <motion.button
                    key={pattern.id}
                    type="button"
                    whileHover={{ x: 4 }}
                    onClick={() => setBraid(pattern)}
                    className={`w-full text-left p-3 rounded-xl transition-all ${
                      braid.id === pattern.id
                        ? 'bg-[#1A1410] text-[#F4EDE4]'
                        : 'bg-[#F4EDE4] text-[#1A1410]/70 hover:bg-[#1A1410]/5'
                    }`}
                  >
                    <p className="text-sm font-medium">{pattern.name}</p>
                    <p className={`text-xs mt-0.5 ${braid.id === pattern.id ? 'text-[#F4EDE4]/50' : 'text-[#1A1410]/40'}`}>
                      {pattern.description}
                    </p>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#E8DFD0] to-[#D4C9B8] shadow-2xl shadow-[#1A1410]/10 border border-[#1A1410]/5">
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-sm text-xs text-[#1A1410]/70">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Previsualisation live
                </div>
                <div className="flex gap-1">
                  {[-45, 0, 45].map((deg) => (
                    <motion.button
                      key={deg}
                      type="button"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setRotation(deg)}
                      className={`w-8 h-8 rounded-full text-xs font-medium ${
                        rotation === deg
                          ? 'bg-[#1A1410] text-[#F4EDE4]'
                          : 'bg-white/80 text-[#1A1410]/60'
                      }`}
                    >
                      {deg === -45 ? 'G' : deg === 0 ? 'F' : 'D'}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="relative aspect-[4/3] sm:aspect-[16/10] flex items-center justify-center p-6 md:p-10">
                <motion.div
                  animate={{ rotateY: rotation }}
                  transition={{ type: 'spring', stiffness: 80, damping: 15 }}
                  className="relative w-full max-w-md"
                  style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <motion.img
                      key={coatColor.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      src={IMAGES.horsePortrait}
                      alt="Cheval avec licol"
                      className="w-full aspect-[3/4] object-cover"
                      style={{ filter: coatColor.filter }}
                    />

                    <svg
                      viewBox="0 0 400 500"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      fill="none"
                    >
                      <motion.path
                        animate={{ stroke: halterColor.hex }}
                        transition={{ duration: 0.4 }}
                        d="M160 90 Q200 70 240 90 Q260 120 250 160 Q240 200 220 230 Q200 250 180 270"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={braidStrokeDash}
                      />
                      <motion.path
                        animate={{ stroke: halterColor.hex }}
                        transition={{ duration: 0.4 }}
                        d="M180 270 Q200 290 220 270 Q240 300 250 340"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={braidStrokeDash}
                      />
                      <motion.path
                        animate={{ stroke: halterColor.hex }}
                        transition={{ duration: 0.4 }}
                        d="M160 90 Q140 130 135 180 Q130 220 145 260"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={braidStrokeDash}
                      />
                      <motion.path
                        animate={{ stroke: halterColor.hex }}
                        transition={{ duration: 0.4 }}
                        d="M240 90 Q260 130 265 180 Q270 220 255 260"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={braidStrokeDash}
                      />
                      <motion.circle
                        animate={{ fill: halterColor.hex }}
                        transition={{ duration: 0.4 }}
                        cx="200"
                        cy="310"
                        r="8"
                      />
                    </svg>
                  </div>

                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                    className="absolute -inset-4 border border-dashed border-[#C9A227]/20 rounded-3xl pointer-events-none"
                  />
                </motion.div>
              </div>

              <div className="px-4 pb-4 md:px-6 md:pb-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/60 backdrop-blur-sm">
                  <div>
                    <p className="text-xs text-[#1A1410]/40 uppercase tracking-wider">Configuration</p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={`${halterColor.id}-${braid.id}-${coatColor.id}`}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-sm font-medium text-[#1A1410]"
                      >
                        {braid.name} - {halterColor.name} - Robe {coatColor.name}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      className="px-4 py-2 rounded-full border border-[#1A1410]/10 text-xs text-[#1A1410]/70 hover:bg-[#1A1410]/5"
                    >
                      Exporter
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      className="px-4 py-2 rounded-full bg-[#1A1410] text-[#F4EDE4] text-xs"
                    >
                      Partager
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 order-3 space-y-6"
          >
            <div className="p-5 md:p-6 rounded-3xl bg-white shadow-xl shadow-[#1A1410]/5 border border-[#1A1410]/5">
              <h3 className="text-xs tracking-[0.2em] uppercase text-[#8B6914] mb-4">Couleur de corde</h3>
              <div className="grid grid-cols-4 gap-3">
                {HALTER_COLORS.map((color) => (
                  <motion.button
                    key={color.id}
                    type="button"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setHalterColor(color)}
                    className={`relative w-full aspect-square rounded-full transition-all ${
                      halterColor.id === color.id
                        ? 'ring-2 ring-offset-2 ring-[#C9A227]'
                        : ''
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {halterColor.id === color.id && (
                      <motion.span
                        layoutId="colorIndicator"
                        className="absolute inset-0 rounded-full border-2 border-white"
                      />
                    )}
                  </motion.button>
                ))}
              </div>
              <p className="mt-4 text-sm text-[#1A1410]/60 text-center">{halterColor.name}</p>
            </div>

            <div className="p-5 md:p-6 rounded-3xl bg-[#1A1410] text-[#F4EDE4] shadow-xl">
              <h3 className="text-xs tracking-[0.2em] uppercase text-[#C9A227] mb-4">Recapitulatif</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-[#F4EDE4]/10 pb-2">
                  <span className="text-[#F4EDE4]/50">Corde</span>
                  <span>{halterColor.name}</span>
                </div>
                <div className="flex justify-between border-b border-[#F4EDE4]/10 pb-2">
                  <span className="text-[#F4EDE4]/50">Tressage</span>
                  <span>{braid.name}</span>
                </div>
                <div className="flex justify-between border-b border-[#F4EDE4]/10 pb-2">
                  <span className="text-[#F4EDE4]/50">Robe</span>
                  <span>{coatColor.name}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-[#F4EDE4]/50">Prix estime</span>
                  <span className="text-[#C9A227] font-serif text-lg">89 EUR</span>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(201,162,39,0.3)' }}
                whileTap={{ scale: 0.98 }}
                type="button"
                className="w-full mt-6 py-3 rounded-full bg-gradient-to-r from-[#C9A227] to-[#8B6914] text-[#1A1410] font-semibold text-sm"
              >
                Ajouter au panier
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ConfiguratorPreview;
