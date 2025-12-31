"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero1.jpeg')",
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-start justify-center text-left px-12 md:px-24">
        <div className="max-w-lg">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="font-headline text-3xl font-bold tracking-tight text-secondary sm:text-5xl lg:text-6xl"
          >
            Design Your Legacy.
            <br />
            <span className="text-accent">Build with Metal.</span>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeInOut" }}
          >
            <p className="mt-6 max-w-xl text-sm text-secondary/80">
              Unmatched durability meets modern design. Discover the future of
              premium barndominiums and metal buildings.
            </p>
            <div className="mt-10">
              <a
                href="#"
                className="group inline-flex items-center justify-center rounded-full border-2 border-accent px-8 py-3 font-body text-sm font-bold text-secondary transition-colors duration-300 hover:bg-accent/80 hover:text-primary"
              >
                <span>Explore your Taste</span>
                <ArrowRight className="ml-2 h-4 w-4 transform transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
