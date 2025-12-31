"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const seriesData = [
  {
    name: "The Aspen",
    image: "/images/card_image.jpeg", // Replace with actual image
  },
  {
    name: "The Blackwell",
    image: "/images/card_image.jpeg", // Replace with actual image
  },
  {
    name: "The Cumberland",
    image: "/images/card_image.jpeg", // Replace with actual image
  },
];

const SeriesCard = ({ name, image }: { name: string; image: string }) => (
  <div className="group relative overflow-hidden rounded-lg shadow-md">
    <Image
      src={image}
      alt={name}
      width={600}
      height={800}
      className="object-cover w-full h-full transform transition-transform duration-500 ease-in-out group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out flex flex-col justify-end p-6">
      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ease-in-out">
        <span className="text-xs font-bold bg-accent text-primary px-2 py-1 rounded-full">
          Signature Series
        </span>
        <h3 className="text-2xl font-headline font-bold text-white mt-2">{name}</h3>
      </div>
    </div>
  </div>
);

const FeaturedSeries = () => {
  return (
    <section className="bg-secondary py-24 sm:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-left" style={{ paddingTop: '120px' }}>
          <h2 className="text-4xl font-bold font-headline tracking-tight text-primary sm:text-5xl">
            Featured Architectural Series
          </h2>
          <p className="mt-4 text-lg text-primary/70">
            Explore our curated collections, designed to inspire your next project.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-6 lg:gap-x-8">
          {seriesData.map((series) => (
            <SeriesCard key={series.name} {...series} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSeries;
