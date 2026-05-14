const items = [
  "Available Q3", "Brand", "Ecommerce", "Webflow", "Shopify", "Framer", "React", "Motion", "Identity", "Art Direction",
];

export const Marquee = () => {
  return (
    <div className="border-y border-border bg-background py-6 overflow-hidden">
      <div className="flex marquee whitespace-nowrap gap-12 font-display uppercase text-3xl md:text-5xl">
        {[...items, ...items, ...items, ...items].map((w, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className={i % 3 === 0 ? "text-primary" : "text-foreground"}>{w}</span>
            <span className="text-muted-foreground">★</span>
          </span>
        ))}
      </div>
    </div>
  );
};
