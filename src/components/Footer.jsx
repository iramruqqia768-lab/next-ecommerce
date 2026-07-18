"use client";

import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-zinc-950 text-black dark:text-gray-300 transition-colors duration-300 border-t border-gray-200 dark:border-zinc-800">

      <div className="max-w-7xl mx-auto px-10 py-12 grid md:grid-cols-4 gap-10 text-sm">

        {/* Brand */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Home decor
          </h2>
          <p className="leading-relaxed">
            Timeless midcentury modern decor curated with care to bring warmth
            and elegance to your space.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-medium text-gray-800 dark:text-white mb-4">Shop</h3>
          <ul className="space-y-2">
            <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Furniture</Link></li>
            <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Lighting</Link></li>
            <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Decor</Link></li>
            <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Vintage</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-medium text-gray-800 dark:text-white mb-4">Company</h3>
          <ul className="space-y-2">
            <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">About</Link></li>
            <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Contact</Link></li>
            <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Blog</Link></li>
            <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-medium text-gray-800 dark:text-white mb-4">
            Join our newsletter
          </h3>

          <p className="mb-4">
            Get updates about new collections and offers.
          </p>

          <div className="flex border border-gray-300 dark:border-zinc-700 rounded-xl overflow-hidden focus-within:ring-2 ring-black/5 dark:ring-white/5 transition-all">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-3 py-2.5 w-full outline-none bg-transparent text-black dark:text-white"
            />

            <button className="bg-black dark:bg-white text-white dark:text-black px-4 font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-100 dark:border-zinc-800 text-center py-6 text-xs text-gray-500 dark:text-gray-500">
        © {new Date().getFullYear()} Home decor. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;