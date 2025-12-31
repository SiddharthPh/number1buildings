"use client";

import { Phone, Mail } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-primary text-secondary">
      <div className="container mx-auto px-6 py-20 text-center lg:px-8">
        <h2 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">
          Ready to Begin Your Build?
        </h2>
        <p className="mt-6 text-lg leading-8 text-secondary/70">
          Consult an expert today. We're here to help bring your vision to life.
        </p>
        
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 lg:gap-12">
          <a
            href="tel:336-710-5598"
            className="flex items-center gap-x-3 text-2xl font-body font-bold text-accent transition-colors duration-300 hover:text-white"
          >
            <Phone className="h-7 w-7" />
            <span>(336) 710-5598</span>
          </a>
          <a
            href="mailto:Sales.Number1Buildings@gmail.com"
            className="flex items-center gap-x-3 text-2xl font-body font-bold text-accent transition-colors duration-300 hover:text-white"
          >
            <Mail className="h-7 w-7" />
            <span>Sales.Number1Buildings@gmail.com</span>
          </a>
        </div>

        <div className="mt-12 border-t border-secondary/20 pt-8">
          <p className="text-base text-secondary/70">
            Available Monday – Saturday, 8 a.m. – 8 p.m. EST.
          </p>
          <p className="mt-4 text-sm text-secondary/50">
            &copy; {new Date().getFullYear()} Number 1 Buildings. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
