import aboutCraft from "@/assets/about-craft.jpg";

export const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 grid md:grid-cols-12 gap-10 md:gap-16 items-center">
        <div className="md:col-span-5 relative">
          <div className="rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
            <img src={aboutCraft} alt="At work in the studio" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-2xl px-6 py-5 shadow-xl">
            <div className="font-display text-5xl leading-none">07</div>
            <div className="text-[10px] uppercase tracking-widest font-bold mt-1">Years crafting</div>
          </div>
        </div>

        <div className="md:col-span-7">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">About</p>
          <h2 className="font-display uppercase text-5xl md:text-7xl leading-[0.95] pb-2">
            Independent.<br/>
            <span className="text-stroke">Obsessive.</span><br/>
            Built for brands<br/>that move<span className="text-primary">.</span>
          </h2>
          <p className="mt-8 text-muted-foreground text-lg max-w-xl leading-relaxed">
            A small, senior team of designers and engineers. No middle-men, no
            account managers, just direct collaboration with the people doing the
            work. We take on a handful of projects each quarter, by invitation
            and recommendation.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { k: "120+", v: "Projects shipped" },
              { k: "4.9/5", v: "Client rating" },
              { k: "12", v: "Awards" },
            ].map((s) => (
              <div key={s.k}>
                <div className="font-display text-4xl md:text-5xl text-primary">{s.k}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
