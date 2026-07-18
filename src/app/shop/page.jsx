"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    name: "Lyra Lounge Chair",
    tagline: "Sculpted comfort",
    description: "Hand-shaped oak frame wrapped in boucle.",
    price: "$1,240",
    img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80",
    accent: "bg-yellow-400 dark:bg-yellow-500",
  },
  {
    id: 2,
    name: "Halo Pendant",
    tagline: "Light, distilled",
    description: "Brushed brass ambient lighting.",
    price: "$480",
    img: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80",
    accent: "bg-blue-400 dark:bg-blue-500",
  },
  {
    id: 3,
    name: "Monolith Sofa",
    tagline: "Architectural ease",
    description: "Low-slung modular seating.",
    price: "$3,950",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
    accent: "bg-purple-400 dark:bg-purple-500",
  },
];

export default function Page() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0);

  const { addToCart } = useCart();

  const current = slides[active];

  const go = (next) => {
    setDirection(next > active ? 1 : -1);
    setActive((next + slides.length) % slides.length);
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-white text-black dark:bg-black dark:text-white transition-colors duration-500">

      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute -top-40 -left-40 w-100 h-100 blur-3xl rounded-full bg-yellow-300 dark:hidden" />
        <div className="hidden dark:block absolute -top-40 -left-40 w-100 h-100 blur-3xl rounded-full bg-purple-600" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-10"
      >
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
            >
              <p className="uppercase tracking-widest text-sm text-gray-600 dark:text-gray-300">
                {current.tagline}
              </p>

              <h1 className="text-4xl md:text-6xl font-light mt-3">
                {current.name}
              </h1>

              <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-md">
                {current.description}
              </p>

              <p className="mt-6 text-2xl">{current.price}</p>

              <motion.button
                onClick={() =>
                  addToCart({
                    id: current.id,
                    title: current.name,
                    price: Number(current.price.replace(/[$,]/g, "")),
                    image: current.img,
                  })
                }
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`mt-6 px-6 py-3 rounded-full font-medium text-black ${current.accent}`}
              >
                Buy Now
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex-1 flex justify-center">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.id}
              src={current.img}
              alt={current.name}
              className="w-87 md:w-100 h-100 object-cover rounded-3xl shadow-2xl cursor-grab active:cursor-grabbing"
              initial={{ opacity: 0, x: direction * 100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction * -100, scale: 0.9 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(active + 1);
                else if (info.offset.x > 80) go(active - 1);
              }}
              transition={{ type: "spring", stiffness: 150 }}
              draggable={false}
            />
          </AnimatePresence>
        </div>
      </motion.div>

      <div className="flex items-center justify-center gap-6 pb-10">
        <button
          onClick={() => go(active - 1)}
          className="p-3 rounded-full bg-black/10 dark:bg-white/10 hover:scale-105 transition"
        >
          <ChevronLeft />
        </button>

        <div className="flex gap-3">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => go(i)}
              className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition ${
                i === active
                  ? "scale-110 border-black dark:border-white"
                  : "opacity-50"
              }`}
            >
              <img
                src={s.img}
                alt={s.name}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        <button
          onClick={() => go(active + 1)}
          className="p-3 rounded-full bg-black/10 dark:bg-white/10 hover:scale-105 transition"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}