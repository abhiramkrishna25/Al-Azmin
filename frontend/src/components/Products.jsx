import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { perfumes } from '../data';

export default function Products() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.1 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="shop" className="py-24 bg-black">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-[0.7rem] font-medium tracking-[0.18em] uppercase text-gold mb-4 inline-flex items-center gap-2">
            ✦ The Collection
          </p>
          <h2 className="font-serif text-4xl lg:text-[3.4rem] font-normal leading-[1.1] text-white mb-5">
            Signature <em className="italic text-gold">Fragrances</em>
          </h2>
          <p className="text-[0.9rem] text-gray-300 leading-[1.7] max-w-[500px] mx-auto font-light">
            Four pillars of Arabian perfumery — each a distinct world unto itself.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {perfumes.map((perfume, idx) => (
            <motion.div
              key={perfume.id}
              variants={cardVariants}
              className="group bg-black-card rounded-lg overflow-hidden border border-gray-800 transition-all duration-400 ease-out hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_0_0.5px_#8a6d28] hover:border-gold-dim cursor-pointer"
            >
              {/* Image Wrap */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#0d0d0d] to-[#1a1710]">
                <img
                  src={perfume.image}
                  alt={perfume.name}
                  className="w-full h-[280px] object-contain p-6 block transition-transform duration-500 ease-out group-hover:scale-105"
                />
                
                {/* Overlay Quick Add */}
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="px-7 py-3 bg-gold text-black rounded text-[0.72rem] font-semibold tracking-[0.1em] uppercase translate-y-2.5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-50 hover:bg-gold-light">
                    Quick Add
                  </button>
                </div>

                {/* Badges */}
                {idx === 0 && (
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-sm text-[0.6rem] font-semibold tracking-[0.1em] uppercase bg-gold text-black">
                    Bestseller
                  </span>
                )}
                {idx === 1 && (
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-sm text-[0.6rem] font-semibold tracking-[0.1em] uppercase bg-[#2a6e4a] text-white">
                    New
                  </span>
                )}
                {idx === 3 && (
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-sm text-[0.6rem] font-semibold tracking-[0.1em] uppercase bg-[#5a1a1a] text-white">
                    Limited
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="p-5">
                <span className="text-[0.65rem] text-gray-500 tracking-[0.08em]">{perfume.label} · {perfume.size}</span>
                <h3 className="font-serif text-[1.3rem] text-white my-1.5 font-normal">{perfume.name}</h3>
                <p className="text-[0.7rem] text-gray-500 truncate">{perfume.top} · {perfume.heart}</p>
                
                <div className="flex justify-between items-center mt-4">
                  <span className="font-serif text-[1.2rem] text-gold font-semibold">{perfume.price}</span>
                  <button className="w-9 h-9 rounded-full border border-gray-700 bg-transparent text-gray-300 flex items-center justify-center transition-colors duration-300 hover:bg-gold hover:border-gold hover:text-black">
                    <ShoppingBag size={14} strokeWidth={2} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
