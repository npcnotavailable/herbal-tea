"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useNavigationStore, type Section } from "@/store/useNavigationStore";

const navItems: { label: string; section: Section; href: string }[] = [
  { label: "Home", section: "home", href: "/" },
  { label: "Product", section: "product", href: "/product" },
  { label: "Experience", section: "experience", href: "/experience" },
  { label: "About", section: "about", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { setActiveSection } = useNavigationStore();

  const activeSection = navItems.find((item) => item.href === pathname)?.section ?? "home";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-midnight/80 backdrop-blur-md border-b border-white/5">
      <Link
        href="/"
        onClick={() => setActiveSection("home")}
        className="font-display-luxury text-xl text-soft-gold uppercase"
      >
        Herbal Tea
      </Link>

      <ul className="flex items-center gap-8">
        {navItems.map((item) => {
          const isActive = item.href === pathname;
          return (
            <li key={item.section} className="relative">
              <Link
                href={item.href}
                onClick={() => setActiveSection(item.section)}
                className={`text-sm tracking-luxury transition-colors duration-300 ${
                  isActive ? "text-soft-gold" : "text-platinum/50 hover:text-platinum"
                }`}
              >
                {item.label}
              </Link>
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute left-0 right-0 h-px bg-soft-gold rounded-full border border-soft-gold/30"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
