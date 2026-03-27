import React from 'react';
import { motion } from 'framer-motion';

export default function Pyramid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-24 bg-black">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[0.7rem] font-medium tracking-[0.18em] uppercase text-gold mb-4 inline-flex items-center gap-2">
            ✦ Fragrance Architecture
          </p>
          <h2 className="font-serif text-3xl lg:text-[3rem] text-white font-normal">
            The <em className="italic text-gold">Olfactory Pyramid</em>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Top */}
          <motion.div variants={cardVariants} className="group p-12 rounded-lg border border-gray-800 text-center transition-all duration-300 hover:border-gold-dim hover:-translate-y-1 relative overflow-hidden bg-gradient-to-br from-[#0d0d0d] to-[#141210]">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="text-2xl text-gold mb-5 block relative z-10">▲</span>
            <h3 className="font-serif text-[1.3rem] text-white mb-3 font-normal relative z-10">Top Notes</h3>
            <p className="text-[0.8rem] text-gray-500 leading-[1.7] mb-5 relative z-10">The first impression — bright, fresh, and fleeting. Opens within seconds of application.</p>
            <div className="text-[0.72rem] text-gold tracking-[0.08em] py-2.5 px-4 rounded bg-gold/10 border border-gold/20 relative z-10">Saffron · Lychee · Iris</div>
          </motion.div>

          {/* Heart */}
          <motion.div variants={cardVariants} className="group p-12 rounded-lg border border-gray-800 text-center transition-all duration-300 hover:border-gold-dim hover:-translate-y-1 relative overflow-hidden bg-gradient-to-br from-[#0d0a0e] to-[#150c12]">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="text-2xl text-gold mb-5 block relative z-10">◆</span>
            <h3 className="font-serif text-[1.3rem] text-white mb-3 font-normal relative z-10">Heart Notes</h3>
            <p className="text-[0.8rem] text-gray-500 leading-[1.7] mb-5 relative z-10">The soul of the fragrance — complex and rich. Emerges after the top notes fade.</p>
            <div className="text-[0.72rem] text-gold tracking-[0.08em] py-2.5 px-4 rounded bg-gold/10 border border-gold/20 relative z-10">Rose · Oud · Jasmine</div>
          </motion.div>

          {/* Base */}
          <motion.div variants={cardVariants} className="group p-12 rounded-lg border border-gray-800 text-center transition-all duration-300 hover:border-gold-dim hover:-translate-y-1 relative overflow-hidden bg-gradient-to-br from-[#0d0c0a] to-[#150f07]">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="text-2xl text-gold mb-5 block relative z-10">▼</span>
            <h3 className="font-serif text-[1.3rem] text-white mb-3 font-normal relative z-10">Base Notes</h3>
            <p className="text-[0.8rem] text-gray-500 leading-[1.7] mb-5 relative z-10">The memory — deep, warm, long lasting. Lingers on the skin for hours.</p>
            <div className="text-[0.72rem] text-gold tracking-[0.08em] py-2.5 px-4 rounded bg-gold/10 border border-gold/20 relative z-10">Musk · Sandalwood · Vanilla</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
