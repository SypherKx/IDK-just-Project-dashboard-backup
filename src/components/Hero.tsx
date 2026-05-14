import heroPortrait from "@/assets/hero-portrait.png";
import workEcommerce from "@/assets/work-ecommerce.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen pt-28 pb-10 grid-bg overflow-hidden">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-50">
        <div className="w-[1200px] h-[1200px] radial-rings" />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-6 md:px-10">
        {/* Top row: BUILT FOR + ecommerce card */}
        <div className="grid grid-cols-12 gap-4 md:gap-6 items-start">
          <h1 className="col-span-12 md:col-span-8 font-display uppercase text-foreground text-[20vw] md:text-[15vw] animate-fade-up pb-4">
            Built For
          </h1>

          <div className="hidden md:block col-span-12 md:col-span-4 animate-scale-in">
            <div className="rounded-2xl overflow-hidden bg-primary aspect-[4/3] relative shadow-2xl">
              <img
                src={workEcommerce}
                alt="Flagship ecommerce site for jam brand"
                className="w-full h-full object-cover"
                width={768}
                height={1024}
              />
              <div className="absolute top-3 left-3 text-[10px] font-bold tracking-widest uppercase bg-background/80 text-foreground px-2 py-1 rounded">
                Smash Foods · Ecommerce
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row: portrait + GROWTH */}
        <div className="grid grid-cols-12 gap-4 md:gap-6 items-end -mt-2 md:-mt-10 relative z-10">
          <div className="col-span-12 md:col-span-4 animate-scale-in">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] relative shadow-2xl">
              <img
                src={heroPortrait}
                alt="Editorial portrait"
                className="w-full h-full object-cover"
                width={1024}
                height={768}
              />
            </div>
          </div>
          <h1 className="col-span-12 md:col-span-8 font-display uppercase text-foreground text-[20vw] md:text-[15vw] text-right animate-fade-up pb-8 pt-0 md:pt-0">
            Growth
          </h1>
        </div>

        {/* Bottom strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="hidden md:block">Scroll ↓</span>
          <a href="#contact" className="md:hidden bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold tracking-widest text-sm w-full max-w-[300px] text-center hover:scale-[1.02] transition-transform">
            Contact Now
          </a>
        </div>
      </div>
    </section>
  );
};
