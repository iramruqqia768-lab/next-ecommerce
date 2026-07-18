"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";

// Links
const links = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/product" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Sidebar({ open, setOpen }) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 h-full w-64 bg-white dark:bg-black z-50 p-5"
          >
            {/* Close button */}
            <button
              onClick={() => setOpen(false)}
              className="mb-6 text-black dark:text-white"
            >
              <X />
            </button>

            {/* Links */}
            <ul className="space-y-4">
              {links.map((item) => {
                const isActive =
                  item.path === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.path);

                return (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      onClick={() => setOpen(false)}
                      className={`block text-lg transition ${
                        isActive
                          ? "text-black dark:text-white font-semibold"
                          : "text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}