"use client";

const states = [
  "Alabama", "Arizona", "Arkansas", "California", "Colorado", "Florida",
  "Georgia", "Illinois", "Kansas", "Kentucky", "Louisiana", "Maryland",
  "Mississippi", "Missouri", "Nevada", "New Mexico", "North Carolina",
  "Oklahoma", "South Carolina", "Tennessee", "Texas", "Virginia", "Ohio", "Utah"
];

const ServiceArea = () => {
  return (
    <section className="bg-secondary py-24 sm:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold font-headline tracking-tight text-primary sm:text-5xl">
            National Reach, Local Expertise
          </h2>
          <p className="mt-6 text-lg leading-8 text-primary/70">
            We proudly serve customers across the nation, with dedicated teams in the following states:
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-4xl">
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-center sm:grid-cols-3 md:grid-cols-4">
            {states.map((state) => (
              <p key={state} className="text-lg font-medium text-accent">
                {state}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;
