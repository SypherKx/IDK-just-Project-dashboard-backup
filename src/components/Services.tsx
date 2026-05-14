const services = [
  { num: "01", title: "Brand Identity", desc: "Logos, systems and visual languages built to outlive trends." },
  { num: "02", title: "Web Design", desc: "Custom marketing sites engineered for storytelling and speed." },
  { num: "03", title: "Ecommerce", desc: "Shopify and headless flagships that convert and scale." },
  { num: "04", title: "Development", desc: "Hand-coded React, Next.js and Framer. Pixel perfect, always." },
  { num: "05", title: "Art Direction", desc: "Photography, motion and creative direction end to end." },
  { num: "06", title: "Growth", desc: "Conversion optimization, A/B testing and analytics setup." },
];

export const Services = () => {
  return (
    <section id="services" className="relative py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="mb-16 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">What We Do</p>
          <h2 className="font-display uppercase text-5xl md:text-7xl lg:text-8xl leading-[0.95] pb-2">
            One studio.<br/>Six disciplines<span className="text-primary">.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-border">
          {services.map((s) => (
            <div
              key={s.num}
              className="group relative p-8 md:p-10 border-b border-r border-border hover:bg-primary transition-colors duration-500 cursor-pointer"
            >
              <span className="font-display text-primary group-hover:text-primary-foreground text-sm uppercase tracking-widest">
                {s.num}
              </span>
              <h3 className="font-display uppercase text-4xl md:text-5xl mt-4 group-hover:text-primary-foreground transition-colors">
                {s.title}
              </h3>
              <p className="mt-6 text-muted-foreground group-hover:text-primary-foreground/80 text-base leading-relaxed transition-colors">
                {s.desc}
              </p>
              <div className="mt-10 h-px w-12 bg-foreground group-hover:bg-primary-foreground transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
