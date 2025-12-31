"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-primary/80 backdrop-blur-sm">
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <Image src="/images/logo.png" alt="Number 1 Buildings Logo" width={120} height={50} />
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex space-x-8 items-center">
          <Link href="/products" className="font-body text-secondary hover:text-accent transition-colors duration-300">Products</Link>
          <Link href="/financing" className="font-body text-secondary hover:text-accent transition-colors duration-300">Financing</Link>
          <Link href="/installed-buildings" className="font-body text-secondary hover:text-accent transition-colors duration-300">Installed Buildings</Link>
          <Link href="/build-your-own" className="font-body text-secondary hover:text-accent transition-colors duration-300">Build your own</Link>
        </div>

        {/* Contact Button */}
        <div>
          <a
            href="/contact"
            className="group inline-flex items-center justify-center rounded-full border-2 border-accent px-6 py-2 font-body text-sm font-bold text-secondary transition-colors duration-300 hover:bg-accent hover:text-primary"
          >
            Contact Expert
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
