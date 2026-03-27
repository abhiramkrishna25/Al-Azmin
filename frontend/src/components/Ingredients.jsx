import React from 'react';
import { motion } from 'framer-motion';

export default function Ingredients() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="notes" className="py-24 bg-black-soft">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        
        {/* Text Col */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="flex flex-col gap-6"
        >
          <p className="text-[0.7rem] font-medium tracking-[0.18em] uppercase text-gold">✦ The Ingredients</p>
          <h2 className="font-serif text-4xl lg:text-[3rem] font-normal leading-[1.12] text-white">
            Crafted From<br/><em className="italic text-gold">Nature's Finest</em>
          </h2>
          <p className="text-[0.9rem] text-gray-300 leading-[1.8] font-light mb-2">
            Our perfumers source only the most exceptional raw materials from across the globe. Each ingredient is selected with meticulous care, then blended by hand to create scents of extraordinary depth and character.
          </p>

          <div className="flex flex-col gap-5">
            {[
              { icon: '🌿', name: 'Cambodian Oud', desc: 'The most precious wood resin, harvested from aged Aquilaria trees. Bold, smoky, and infinitely complex.' },
              { icon: '🌹', name: 'Bulgarian Rose Absolute', desc: 'Tens of thousands of hand-picked petals distilled into a single drop of pure floral luxury.' },
              { icon: '🪨', name: 'Amber Resin', desc: 'A warm, golden base that anchors every creation with depth, sensuality, and lasting warmth.' },
              { icon: '🌾', name: 'White Musk', desc: 'The invisible embrace — a clean, ethereal trail that makes each fragrance uniquely yours.' }
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVariants} className="flex gap-4 items-start">
                <span className="text-2xl leading-none mt-1">{item.icon}</span>
                <div>
                  <strong className="block text-white font-medium mb-1 text-[0.85rem]">{item.name}</strong>
                  <p className="text-[0.78rem] text-gray-500 leading-[1.6]">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Image Col */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="rounded-xl overflow-hidden"
        >
          <img src="/images/ingredients.png" alt="Fragrance Ingredients" className="w-full h-[400px] lg:h-[480px] object-cover block" />
        </motion.div>

      </div>
    </section>
  );
}
