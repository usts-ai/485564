import { motion } from 'framer-motion';
import { FEATURES } from '../data/mockData';

const FeaturesSection = () => {
  return (
    <section id="fonctionnalites" className="relative py-20 md:py-32 bg-[#1A1410] overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C9A227]/20 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#C9A227] mb-3 block">
            Fonctionnalites cles
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F4EDE4] mb-4">
            Une experience sans compromis
          </h2>
          <p className="text-[#F4EDE4]/50 max-w-2xl mx-auto text-sm md:text-base">
            Chaque outil a ete pense pour offrir une personnalisation fluide et une visualisation fidele de votre licol en corde.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {FEATURES.map((feature, i) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-3xl overflow-hidden bg-[#F4EDE4]/5 border border-[#F4EDE4]/10"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <motion.img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1410] via-[#1A1410]/40 to-transparent" />
                <motion.div
                  className="absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center text-[#1A1410] font-serif font-bold"
                  style={{ backgroundColor: feature.accent }}
                  whileHover={{ rotate: 15, scale: 1.1 }}
                >
                  {i + 1}
                </motion.div>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-serif text-xl text-[#F4EDE4] mb-3 group-hover:text-[#C9A227] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#F4EDE4]/50 leading-relaxed">{feature.description}</p>
                <motion.div
                  className="mt-4 h-0.5 rounded-full origin-left"
                  style={{ backgroundColor: feature.accent }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
