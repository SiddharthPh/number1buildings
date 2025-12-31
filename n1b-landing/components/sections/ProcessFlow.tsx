"use client";

import { Pencil, Landmark, Construction } from "lucide-react";

const steps = [
  {
    name: "1. Design & Quote",
    description:
      "Work with our experts to design your ideal building. We'll provide a transparent, detailed quote with no hidden fees.",
    icon: Pencil,
  },
  {
    name: "2. Secure Financing",
    description:
      "Explore flexible financing options tailored to your budget. Our partners make ownership accessible and straightforward.",
    icon: Landmark,
  },
  {
    name: "3. Fabrication & Delivery",
    description:
      "Your building is precision-fabricated in our state-of-the-art facility and delivered to your site, ready for assembly.",
    icon: Construction,
  },
];

const ProcessFlow = () => {
  return (
    <section className="bg-secondary py-24 sm:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold font-headline tracking-tight text-primary sm:text-5xl">
            The Path to Ownership
          </h2>
          <p className="mt-6 text-lg leading-8 text-primary/70">
            A streamlined process from concept to completion.
          </p>
        </div>

        <div className="mx-auto mt-20 grid max-w-none grid-cols-1 items-start gap-x-8 gap-y-16 sm:mt-24 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {steps.map((step) => (
            <div key={step.name} className="flex flex-col items-center text-center">
              <div className="rounded-full bg-accent/10 p-5 ring-2 ring-accent/20">
                <step.icon className="h-8 w-8 text-accent" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl font-semibold leading-7 font-headline text-primary">
                {step.name}
              </h3>
              <p className="mt-4 text-base leading-7 text-primary/70">
                {step.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-24 text-center">
            <p className="text-sm italic text-primary/60">
                Please note: Estimated lead times vary based on project complexity and seasonal demand. Your project manager will provide a detailed timeline.
            </p>
        </div>
      </div>
    </section>
  );
};

export default ProcessFlow;
