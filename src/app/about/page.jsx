"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Leaf, Palette, Truck } from "lucide-react";

// Optimized staggered scroll animation variants for cards
const cardContainerVariants = {
  offscreen: {},
  onscreen: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  offscreen: { opacity: 0, y: 40, scale: 0.98 },
  onscreen: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", bounce: 0.15, duration: 0.7 },
  },
};

export default function About() {
  return (
    <div className="bg-[#fcfcfc] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-500 overflow-hidden antialiased">

      {/* 1. Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="px-6 py-24 text-center max-w-3xl mx-auto space-y-4"
      >
        <span className="text-xs font-semibold tracking-widest text-cyan-600 dark:text-cyan-400 uppercase">
          Our Identity
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-1">
          About <span className="text-cyan-600 dark:text-cyan-400 font-light">HomeDecore</span>
        </h1>
        <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 font-light max-w-xl mx-auto leading-relaxed">
          We bring timeless midcentury modern decor to your home — blending
          vintage charm with contemporary simplicity.
        </p>
      </motion.div>

      {/* 2. Image + Content Section */}
      <div className="grid md:grid-cols-12 gap-10 md:gap-16 px-6 pb-28 items-center max-w-6xl mx-auto">

        {/* Left Side: Fixed & Responsive Image Container */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-6 relative aspect-4/3 w-full rounded-3xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-stone-200/80 dark:border-zinc-800/50 shadow-md group" 
        >
          <Image 
            src="/about.jpg"
            alt="Beautiful midcentury modern interior arrangement"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
            className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-stone-900/5 dark:bg-black/10 pointer-events-none" />
        </motion.div>

        {/* Right Side: Typography-Driven Narrative */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-6 space-y-6 text-left"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            Our <span className="font-light text-cyan-600 dark:text-cyan-400">Story</span>
          </h2>
          <div className="space-y-4 text-zinc-500 dark:text-zinc-400 font-light leading-relaxed text-base">
            <p>
              Founded with a passion for timeless interiors, our brand curates
              unique home decor pieces inspired by midcentury design. Every item
              is carefully selected to add warmth, character, and elegance to
              modern spaces.
            </p>
            <p>
              From handcrafted furniture elements to minimalist structural accessories, 
              we aim to help you build custom spaces that feel intensely personal yet architecturally sound.
            </p>
          </div>
        </motion.div>

      </div>

      {/* 3. Features Cards Section */}
      <motion.div 
        variants={cardContainerVariants}
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ once: true, amount: 0.15 }}
        className="px-6 pb-28 grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left max-w-6xl mx-auto"
      >

        {/* Card 1 */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ 
            y: -6, 
            boxShadow: "0 20px 30px rgba(6, 182, 212, 0.15), 0 1px 3px rgba(0,0,0,0.02)",
          }}
          className="bg-white dark:bg-zinc-900/60 p-8 rounded-2xl border border-stone-200/60 dark:border-zinc-900 hover:border-cyan-500/40 dark:hover:border-cyan-400/30 cursor-pointer transition-all duration-300 group"
        >
          <div className="text-cyan-600 dark:text-cyan-400 mb-5 bg-stone-50 dark:bg-zinc-800/50 w-12 h-12 flex items-center justify-center rounded-xl group-hover:bg-cyan-500/10 transition-colors duration-300 border border-stone-200/40 dark:border-zinc-700/30">
            <Leaf className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-semibold mb-2 tracking-tight">Quality Materials</h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm font-light leading-relaxed">
            We source verified, long-lasting premium materials suited for generational interior aesthetics.
          </p>
        </motion.div>

        {/* Card 2 */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ 
            y: -6, 
            boxShadow: "0 20px 30px rgba(6, 182, 212, 0.15), 0 1px 3px rgba(0,0,0,0.02)",
          }}
          className="bg-white dark:bg-zinc-900/60 p-8 rounded-2xl border border-stone-200/60 dark:border-zinc-900 hover:border-cyan-500/40 dark:hover:border-cyan-400/30 cursor-pointer transition-all duration-300 group"
        >
          <div className="text-cyan-600 dark:text-cyan-400 mb-5 bg-stone-50 dark:bg-zinc-800/50 w-12 h-12 flex items-center justify-center rounded-xl group-hover:bg-cyan-500/10 transition-colors duration-300 border border-stone-200/40 dark:border-zinc-700/30">
            <Palette className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-semibold mb-2 tracking-tight">Unique Designs</h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm font-light leading-relaxed">
            Every decorative layer is hand-picked directly by curators from across our network.
          </p>
        </motion.div>

        {/* Card 3 */}
        <motion.div 
          variants={cardVariants}
          whileHover={{ 
            y: -6, 
            boxShadow: "0 20px 30px rgba(6, 182, 212, 0.15), 0 1px 3px rgba(0,0,0,0.02)",
          }}
          className="bg-white dark:bg-zinc-900/60 p-8 rounded-2xl border border-stone-200/60 dark:border-zinc-900 hover:border-cyan-500/40 dark:hover:border-cyan-400/30 cursor-pointer transition-all duration-300 group sm:col-span-2 md:col-span-1"
        >
          <div className="text-cyan-600 dark:text-cyan-400 mb-5 bg-stone-50 dark:bg-zinc-800/50 w-12 h-12 flex items-center justify-center rounded-xl group-hover:bg-cyan-500/10 transition-colors duration-300 border border-stone-200/40 dark:border-zinc-700/30">
            <Truck className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-semibold mb-2 tracking-tight">Reliable Delivery</h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm font-light leading-relaxed">
            Secured, shockproof packing and trackable freight dispatch methods directly to your doorstep.
          </p>
        </motion.div>

      </motion.div>

    </div>
  );
}