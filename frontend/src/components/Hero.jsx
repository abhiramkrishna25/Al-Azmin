import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { perfumes } from '../data';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % perfumes.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const perfume = perfumes[currentSlide];

  // Framer Motion Variants
  const fadeUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const imageVariant = {
    initial: { opacity: 0, scale: 0.85, x: 120 },
    animate: { opacity: 1, scale: 1, x: 0 },
    exit: { opacity: 0, scale: 0.85, x: -120 },
  };

  const textSlide = {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
  };

  const detailSlide = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  };

  return (
    <section id="collection" className="relative w-full h-screen min-h-[700px] bg-black flex flex-col overflow-hidden">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_1.35fr_0.8fr] items-center px-6 lg:px-12 pt-24 gap-6 relative z-10">
        
        {/* Left Content */}
        <div className="flex flex-col gap-5 pl-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={perfume.id + 'label'}
              variants={detailSlide}
              initial="initial" animate="animate" exit="exit"
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="inline-flex items-center gap-2"
            >
              <span className="text-[0.6rem] text-gold">✦</span>
              <span className="text-[0.68rem] font-medium uppercase tracking-[0.15em] text-gray-300">
                {perfume.label}
              </span>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.h1
              key={perfume.id + 'title'}
              variants={textSlide}
              initial="initial" animate="animate" exit="exit"
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-serif text-5xl lg:text-[4.2rem] font-normal leading-[1.0] tracking-[-0.01em] text-white"
            >
              {perfume.name}
            </motion.h1>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={perfume.id + 'desc'}
              variants={textSlide}
              initial="initial" animate="animate" exit="exit"
              transition={{ duration: 0.6, delay: 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-[0.8rem] font-light leading-relaxed text-gray-300 max-w-[320px]"
            >
              {perfume.description}
            </motion.p>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={perfume.id + 'details'}
              variants={detailSlide}
              initial="initial" animate="animate" exit="exit"
              transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex gap-8 mt-2"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[0.65rem] font-medium text-gray-500 uppercase tracking-[0.1em]">Top Notes</span>
                <span className="text-[0.75rem] font-light text-gray-300">{perfume.top}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[0.65rem] font-medium text-gray-500 uppercase tracking-[0.1em]">Heart</span>
                <span className="text-[0.75rem] font-light text-gray-300">{perfume.heart}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[0.65rem] font-medium text-gray-500 uppercase tracking-[0.1em]">Size</span>
                <span className="text-[0.75rem] font-light text-gray-300">{perfume.size}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={perfume.id + 'price'}
              variants={detailSlide}
              initial="initial" animate="animate" exit="exit"
              transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex items-center gap-5 mt-3"
            >
              <span className="font-serif text-2xl font-semibold text-gold">{perfume.price}</span>
              <button className="px-7 py-3 bg-gold text-black border border-gold text-[0.72rem] font-semibold tracking-[0.1em] uppercase rounded hover:bg-transparent hover:text-gold transition-all duration-300">
                Add to Cart
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Center Image */}
        <div className="hidden lg:flex justify-center items-center relative h-full">
          <div className="relative w-[400px] h-[500px] flex justify-center items-center">
            {/* Glow */}
            <div
              className="absolute w-[280px] h-[280px] rounded-full pointer-events-none transition-colors duration-700 ease-out"
              style={{ background: `radial-gradient(circle, ${perfume.glowColor} 0%, transparent 70%)` }}
            />
            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.img
                key={perfume.id + 'image'}
                src={perfume.image}
                alt={perfume.name}
                variants={imageVariant}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute max-w-full max-h-full object-contain drop-shadow-[0_0_60px_rgba(201,168,76,0.08)] z-10"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Right Content */}
        <div className="hidden lg:flex flex-col gap-6 pr-3 pl-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex gap-2"
          >
            {perfumes.map((p, idx) => (
              <div
                key={p.id}
                onClick={() => setCurrentSlide(idx)}
                className={`w-[60px] h-[60px] rounded overflow-hidden cursor-pointer relative border-[1.5px] transition-colors duration-300 ${
                  currentSlide === idx ? 'border-gold' : 'border-transparent'
                }`}
              >
                <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 hover:opacity-0 ${currentSlide === idx ? 'opacity-0' : 'opacity-100'}`} />
                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col gap-2.5 mt-4"
          >
            <h3 className="text-[0.8rem] font-medium text-white/90 leading-[1.4]">The Art of Arabian Perfumery</h3>
            <p className="text-[0.68rem] font-light text-gray-500 leading-[1.65]">
              Each Al Azmin creation is a handcrafted masterpiece, blended with the finest ingredients sourced from across the world — a tradition passed down through generations.
            </p>
            <span className="text-[0.68rem] text-gray-400 italic">— Azmin Al Rashidi, Founder</span>
          </motion.div>

          <motion.a
            href="#shop"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-2 inline-flex items-center justify-center px-7 py-3 border border-gray-700 rounded text-white text-[0.72rem] tracking-[0.06em] uppercase hover:border-gold hover:text-black hover:bg-gold transition-colors duration-400"
          >
            Explore Collection
          </motion.a>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="flex justify-between items-center px-6 lg:px-14 py-6 z-20">
        <div className="flex gap-2">
          {perfumes.map((_, idx) => (
            <span
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-1.5 h-1.5 rounded-full cursor-pointer transition-all duration-300 ${
                currentSlide === idx ? 'bg-gold scale-125' : 'bg-gray-700 hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-3.5">
          <span className="text-[0.68rem] text-gray-500 tracking-[0.05em]">Follow us</span>
          <div className="flex gap-3">
            {['Ig', 'Tw', 'Fb'].map((social) => (
              <a key={social} href="#" className="text-[0.7rem] font-medium text-gray-300 hover:text-gold transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
