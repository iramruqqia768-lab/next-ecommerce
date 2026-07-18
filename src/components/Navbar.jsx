"use client"; 
import Link from "next/link"; 
import { useState } from "react"; 
import { Menu, ShoppingCart } from "lucide-react"; 
import { motion } from "framer-motion"; 
import { usePathname } from "next/navigation"; 
import Sidebar from "@/components/Sidebar"; // 🛠️ Fixed import path to avoid build error
import ModeToggle from "@/components/ModeToggle"; 
import { useCart } from "@/context/CartContext"; 

// Links 
const links = [ 
  { name: "Home", path: "/" }, 
  { name: "Shop", path: "/shop" }, 
  { name: "About", path: "/about" }, 
  { name: "Contact", path: "/contact" }, 
]; 

export default function Navbar() { 
  const [open, setOpen] = useState(false); 
  const pathname = usePathname(); 
  const { cart } = useCart(); // 🛒 cart data 

  return ( 
    <> 
      <motion.nav 
        initial={{ y: 40, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 0.6 }} 
        className="sticky top-0 z-50 bg-white/40 dark:bg-black/30 backdrop-blur-xl border-b border-white/20 dark:border-white/10 shadow-lg" 
      > 
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4"> 
          
          {/* ⚡ Stable & Animated Logo Design */} 
          <Link href="/">
            <motion.div 
              className="text-xl font-extrabold tracking-tight text-black dark:text-white flex items-center gap-0.5 select-none cursor-pointer"
              whileHover={{ scale: 1.03 }} 
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <span>Home</span>
              <motion.span 
                className="text-amber-600 dark:text-amber-400 font-light transition-all duration-300"
                whileHover={{ textShadow: "0px 0px 8px rgba(217, 119, 6, 0.6)" }} 
              >
                Decore
              </motion.span>
              <span className="w-1.5 h-1.5 bg-amber-600 dark:bg-amber-400 rounded-full inline-block ml-0.5 self-end mb-1" />
            </motion.div>
          </Link> 

          {/* Desktop Links */} 
          <ul className="hidden md:flex gap-8 items-center"> 
            {links.map((item) => { 
              const isActive = item.path === "/" ? pathname === "/" : pathname.startsWith(item.path); 
              return ( 
                <li key={item.path} className="relative"> 
                  <Link 
                    href={item.path} 
                    className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition" 
                  > 
                    {item.name} 
                  </Link> 
                  {isActive && ( 
                    <motion.span layoutId="underline" className="absolute left-0 -bottom-1 h-0.5 w-full bg-black dark:bg-white rounded-full" /> 
                  )} 
                </li> 
              ); 
            })} 
          </ul> 

          {/* Right Side */} 
          <div className="flex items-center gap-4"> 
            <ModeToggle /> 

            {/* Cart */} 
            <Link href="/cart" className="relative"> 
              <ShoppingCart className="w-6 h-6 text-black dark:text-white" /> 
              {cart.length > 0 && ( 
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full"> 
                  {cart.length} 
                </span> 
              )} 
            </Link> 

            {/* Mobile Menu */} 
            <button 
              onClick={() => setOpen(true)} 
              className="md:hidden p-2 rounded-xl bg-white/30 dark:bg-white/10" 
            > 
              <Menu className="w-6 h-6" /> 
            </button> 
          </div> 
        </div> 
      </motion.nav> 
      <Sidebar open={open} setOpen={setOpen} /> 
    </> 
  ); 
}