import React from "react";

const features = [
  {
    title: "Freshly Made",
    description: "Prepared daily in small batches to ensure you always get the perfect texture and flavor.",
    icon: (
      <svg className="w-6 h-6 text-puri-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Premium Ingredients",
    description: "We use only high-quality potatoes, premium chocolate, and real fruit glazes.",
    icon: (
      <svg className="w-6 h-6 text-puri-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    title: "100% Home Baked",
    description: "Every donut is crafted with the same care and love you'd expect from a family kitchen.",
    icon: (
      <svg className="w-6 h-6 text-puri-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    title: "No Preservatives",
    description: "Pure, natural goodness without any artificial preservatives or enhancers.",
    icon: (
      <svg className="w-6 h-6 text-puri-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export function WhyPuri() {
  return (
    <section className="py-24 bg-white border-t border-dark-chocolate/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-dark-chocolate mb-4">
            Why Puri
          </h2>
          <p className="text-lg text-dark-chocolate/80">
            We believe that the best things in life are simple, honest, and made with care. Here is what makes our donuts special.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-dark-chocolate tracking-tight">
                {feature.title}
              </h3>
              <p className="text-dark-chocolate/70 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
