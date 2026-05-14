import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Nav } from "@/components/Nav";
import workCafe from "@/assets/work-cafe.jpg";
import workEyewear from "@/assets/work-eyewear.jpg";
import workDetailing from "@/assets/work-detailing.jpg";
import workPsychology from "@/assets/work-psychology.jpg";
import workEcommerce from "@/assets/work-ecommerce.jpg";
import workActive from "@/assets/work-active.jpg";
import workWellness from "@/assets/work-wellness.jpg";
import aboutCraft from "@/assets/about-craft.jpg";

const allProjects = [
  { title: "Onezero Coffee", category: "Café & Roastery", year: "2024", url: "https://onezerocoffee.vercel.app", image: workCafe, services: "Brand, Web, Photography" },
  { title: "Chic Eyewear", category: "Eyewear Ecommerce", year: "2024", url: "https://chic-eyewear-showcase.vercel.app", image: workEyewear, services: "Shopify, Art Direction" },
  { title: "Kotohaus", category: "Car Detailing", year: "2025", url: "https://kotohaus.vercel.app", image: workDetailing, services: "Brand, Web, Booking" },
  { title: "Calm Spaces", category: "Psychology Clinic", year: "2025", url: "https://calmspaces.vercel.app", image: workPsychology, services: "Identity, Web, Copy" },
  { title: "Pixel Perfect", category: "Flagship Ecommerce", year: "2024", url: "https://pixel-perfect-page-inky.vercel.app", image: workEcommerce, services: "Strategy, Design, Build" },
  { title: "Lunar Active", category: "Athletic Apparel", year: "2024", url: "#", image: workActive, services: "Brand, Ecommerce" },
  { title: "Vybrance Labs", category: "Wellness · Supplements", year: "2025", url: "#", image: workWellness, services: "Packaging, Web" },
  { title: "Atelier", category: "Art Studio", year: "2023", url: "#", image: aboutCraft, services: "Identity, Portfolio" },
];

const Work = () => {
  return (
    <main className="bg-background min-h-screen">
      <Nav />

      <section className="pt-32 pb-12 md:pt-40 md:pb-16 px-6 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <Link to="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors mb-10">
            <ArrowUpLeft className="w-4 h-4" /> Back home
          </Link>

          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-4">All Work / 2023–2025</p>
          <h1 className="font-display uppercase text-6xl md:text-8xl lg:text-[10rem] leading-[0.92] pb-2">
            The Archive.
          </h1>
          <p className="mt-8 text-muted-foreground max-w-xl text-lg leading-relaxed">
            Every flagship build we've shipped. Brands across food, fashion, wellness, automotive and beyond.
          </p>
        </div>
      </section>

      <section className="pb-32 px-6 md:px-10">
        <div className="mx-auto max-w-[1500px] divide-y divide-border border-y border-border">
          {allProjects.map((p, i) => (
            <a
              key={p.title}
              href={p.url}
              target={p.url.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group grid grid-cols-12 gap-4 md:gap-6 items-center py-6 md:py-8 hover:bg-secondary/30 transition-colors px-2"
            >
              <span className="col-span-1 text-xs text-muted-foreground tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div className="col-span-2 md:col-span-1">
                <div className="aspect-square rounded-md overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
              </div>
              <h3 className="col-span-9 md:col-span-4 font-display uppercase text-2xl md:text-4xl">{p.title}</h3>
              <span className="hidden md:inline-block md:col-span-3 text-sm text-muted-foreground uppercase tracking-widest">{p.category}</span>
              <span className="hidden md:inline-block md:col-span-2 text-xs text-muted-foreground">{p.services}</span>
              <div className="hidden md:flex md:col-span-1 justify-end">
                <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mx-auto max-w-[1500px] mt-20 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">More on the way</p>
          <a
            href="https://wa.me/917307596052?text=Hi%21%20I%20am%20interested%20in%20discussing%20a%20new%20project%20with%20you."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-8 py-4 text-sm font-bold uppercase tracking-wider hover:scale-[1.03] transition-transform"
          >
            Start a project <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </main>
  );
};

export default Work;
