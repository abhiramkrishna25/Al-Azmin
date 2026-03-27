import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="our-story" className="py-24 bg-black-soft">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-20 items-center"
      >
        {/* Image Column */}
        <motion.div variants={itemVariants} className="flex flex-col gap-6">
          <div className="relative rounded-lg overflow-hidden">
            <img src="/images/brand_hero.png" alt="Al Azmin Heritage" className="w-full h-[400px] lg:h-[480px] object-cover block" />
            <div className="absolute bottom-5 left-5 bg-black/75 backdrop-blur-md px-4 py-2 rounded text-[0.7rem] tracking-[0.1em] text-gold">
              Est. 1998 · Dubai, UAE
            </div>
          </div>
          
          {/* Stats Row */}
          <div className="flex border border-gray-800 rounded-lg overflow-hidden bg-black-card divide-x divide-gray-800">
            {[
              { num: '25+', label: 'Years of Craft' },
              { num: '60+', label: 'Unique Scents' },
              { num: '120K', label: 'Happy Clients' }
            ].map(stat => (
              <div key={stat.label} className="flex-1 py-6 px-4 text-center flex flex-col items-center justify-center">
                <span className="font-serif text-3xl lg:text-[2.2rem] text-gold font-normal block">{stat.num}</span>
                <span className="text-[0.68rem] text-gray-500 tracking-[0.08em] mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Text Column */}
        <motion.div variants={itemVariants} className="flex flex-col gap-5">
          <p className="text-[0.7rem] font-medium tracking-[0.18em] uppercase text-gold flex items-center gap-2">
            ✦ Our Story
          </p>
          <h2 className="font-serif text-4xl lg:text-[3rem] font-normal leading-[1.12] text-white">
            Where Heritage<br/><em className="italic text-gold">Meets Luxury</em>
          </h2>
          <div className="text-[0.9rem] text-gray-300 leading-relaxed space-y-4 font-light mt-2">
            <p>Al Azmin Perfume was born in the heart of Dubai in 1998, founded on a single belief: that a great fragrance is not merely a scent — it is a memory, an emotion, an identity.</p>
            <p>Our master perfumers travel the world in search of the rarest ingredients — the finest Cambodian oud, Bulgarian rose absolute, Somalian frankincense — blending them with precision and passion into creations that transcend time.</p>
            <p>Every bottle is a work of art. Every drop, a piece of our soul.</p>
          </div>
          <a href="#shop" className="inline-flex items-center gap-2 px-8 py-3.5 mt-4 bg-gold text-black text-[0.72rem] font-semibold tracking-[0.1em] uppercase rounded w-fit hover:bg-gold-light transition-colors duration-300">
            Discover Our Collections
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
