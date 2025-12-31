"use client";

import { ChevronDown } from "lucide-react";

const UtilityBar = () => {
  return (
    <section className="relative -mt-16 z-20">
      <div className="container mx-auto px-6">
        <div className="bg-secondary rounded-lg shadow-xl border border-gray-200/80 p-6 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-4 max-w-4xl mx-auto">
          
          {/* Dropdowns */}
          <div className="w-full md:w-auto flex-grow relative">
            <select className="w-full appearance-none bg-transparent border-b-2 border-primary/20 py-2 px-1 text-primary/80 focus:outline-none focus:border-accent transition-colors duration-300">
              <option>Building Category</option>
              <option>Residential</option>
              <option>Commercial</option>
              <option>Agricultural</option>
            </select>
            <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50 pointer-events-none" />
          </div>

          <div className="w-full md:w-auto flex-grow relative">
            <select className="w-full appearance-none bg-transparent border-b-2 border-primary/20 py-2 px-1 text-primary/80 focus:outline-none focus:border-accent transition-colors duration-300">
              <option>Design Style</option>
              <option>Modern</option>
              <option>Traditional</option>
              <option>Rustic</option>
            </select>
            <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50 pointer-events-none" />
          </div>
          
          <div className="w-full md:w-auto flex-grow relative">
            <select className="w-full appearance-none bg-transparent border-b-2 border-primary/20 py-2 px-1 text-primary/80 focus:outline-none focus:border-accent transition-colors duration-300">
              <option>Project Scale</option>
              <option>Small</option>
              <option>Medium</option>
              <option>Large</option>
            </select>
            <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/50 pointer-events-none" />
          </div>

          {/* CTA Button */}
          <div className="w-full md:w-auto">
            <button className="w-full bg-primary text-secondary font-bold py-3 px-8 rounded-full hover:bg-primary/80 transition-colors duration-300">
              Find My Model
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UtilityBar;
