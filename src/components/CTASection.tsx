import { motion } from 'framer-motion';
import { IMAGES } from '../data/mockData';

const CTASection = () => {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={IMAGES.stable}
          alt="Ecurie"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1A1410]/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1410] via-[#1A1410]/80 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.3em] uppercase text-[#C9A227] mb-4 block"
          >
            Pret a creer
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F4EDE4] mb-6 leading-tight"
          >
            Donnez vie a votre licol en corde des maintenant
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#F4EDE4]/60 mb-8 text-sm md:text-base leading-relaxed"
          >
            Rejoignez des milliers de cavaliers et selleries qui utilisent notre configurateur pour concevoir des licols uniques, artisanaux et parfaitement adaptes.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.a
              href="#configurateur"
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(201,162,39,0.4)' }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#C9A227] to-[#8B6914] text-[#1A1410] font-semibold text-center"
            >
              Commencer gratuitement
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-full border border-[#F4EDE4]/20 text-[#F4EDE4] text-center hover:bg-[#F4EDE4]/5 transition-colors"
            >
              Nous contacter
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
