"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ModeToggle from "@/components/ModeToggle";

export default function Home() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const images = ["/d.png", "/r.png", "/s.png", "/h.png"];

  // Midcentury editorial grid variations for each card
  const gridClasses = [
    "col-span-1 row-span-2 h-[340px] md:h-[420px]", // Tall item
    "col-span-1 h-[160px] md:h-[200px]",           // Short item
    "col-span-1 h-[160px] md:h-[200px] mt-0 md:-mt-5", // Shifted item
    "col-span-1 h-[160px] md:h-[200px]",           // Anchored item
  ];

  return (
    <div
      ref={ref}
      className="relative min-h-screen grid lg:grid-cols-12 gap-12 lg:gap-8 px-6 sm:px-12 lg:px-20 py-24 bg-stone-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-500 overflow-hidden"
    >
      {/* Absolute Utility Layer */}
      {/* <div className="absolute top-6 right-6 sm:right-12 z-50">
        <ModeToggle />
      </div> */}

      {/* LEFT COLUMN: Editorial Copy (Spans 5 of 12 columns) */}
      <div className="lg:col-span-5 flex flex-col justify-center pr-0 lg:pr-6 z-10">
        <div className="space-y-1">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-amber-600 dark:text-amber-400 mb-4 block">
            Berlin Collection
          </span>
          
          <h1 className="text-5xl sm:text-6xl xl:text-7xl tracking-tight leading-[0.95]">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
              className="block font-extralight text-zinc-400 dark:text-zinc-500"
            >
              Midcentury
            </motion.span>
            
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.215, 0.61, 0.355, 1] }}
              className="block font-serif font-bold italic tracking-normal text-zinc-900 dark:text-zinc-100 my-1"
            >
              modern home
            </motion.span>
            
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.215, 0.61, 0.355, 1] }}
              className="block font-light tracking-wide"
            >
              decor.
            </motion.span>
          </h1>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 text-base md:text-lg text-zinc-500 dark:text-zinc-400 font-light leading-relaxed max-w-sm"
        >
          Curated vintage and retro home decor from Berlin, bringing timeless
          design and structural character to your space.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-8"
        >
          <a href="#explore" className="inline-flex items-center gap-4 text-sm uppercase tracking-widest font-semibold text-zinc-900 dark:text-white group">
            Explore Gallery
            <span className="w-12 h-1 bg-zinc-900 dark:bg-white group-hover:w-16 transition-all duration-300" />
          </a>
        </motion.div>
      </div>

      {/* RIGHT COLUMN: Asymmetric Gallery Grid (Spans 7 of 12 columns) */}
      <div className="lg:col-span-7 flex items-center justify-center">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 w-full max-w-2xl auto-rows-max">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: 0.3 + i * 0.12,
                ease: [0.16, 1, 0.3, 1]
              }}
              className={`${gridClasses[i]} relative rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-900 group border border-stone-200/60 dark:border-zinc-800/40`}
            >
              <Image
                src={img}
                alt="Curated midcentury modern decor showcase"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                priority={i === 0}
              />
              {/* Subtle inner overlay on dark mode */}
              <div className=" absolute inset-0 bg-black/5 dark:bg-black/10 pointer-events-none opacity-100 group-hover:opacity-0 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}