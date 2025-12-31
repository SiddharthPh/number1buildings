"use client";

import { ShieldCheck, Anchor, Award } from "lucide-react";

const features = [
  {
    name: "Certified Integrity",
    description:
      "Our buildings are engineered to meet the highest industry standards, ensuring structural integrity and code compliance across all 50 states.",
    icon: ShieldCheck,
  },
  {
    name: "Precision Anchoring",
    description:
      "We utilize state-of-the-art anchoring systems, providing a foundation of unparalleled stability and longevity for your structure.",
    icon: Anchor,
  },
  {
    name: "Lifetime Warranty",
    description:
      "Enjoy peace of mind with our comprehensive lifetime warranty on all structural components. We build to last, and we stand by it.",
    icon: Award,
  },
];

const SteelFrameSvg = () => (
    <svg
      className="w-full h-auto text-accent"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 100 100"
      strokeWidth="1"
    >
      <path d="M10 90 L10 10 L90 10 L90 90 Z" />
      <path d="M10 10 L50 50 L90 10" />
      <path d="M10 90 L50 50 L90 90" />
      <path d="M50 10 L50 90" />
      <path d="M10 50 L90 50" />
    </svg>
  );

const TechnicalExcellence = () => {
  return (
    <section className="bg-primary text-secondary">
      <div className="container mx-auto px-6 py-24 sm:py-32 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left Side: SVG */}
          <div className="w-full max-w-md mx-auto">
            <SteelFrameSvg />
          </div>

          {/* Right Side: Details */}
          <div>
            <h2 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">
              Technical Excellence
            </h2>
            <p className="mt-4 text-lg text-secondary/70">
              Engineered for life. Built for you.
            </p>
            <dl className="mt-12 space-y-10">
              {features.map((feature) => (
                <div key={feature.name} className="relative">
                  <dt>
                    <div className="absolute flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <feature.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="ml-16 text-lg font-medium leading-6 font-headline">
                      {feature.name}
                    </p>
                  </dt>
                  <dd className="mt-2 ml-16 text-base text-secondary/70">
                    {feature.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalExcellence;
