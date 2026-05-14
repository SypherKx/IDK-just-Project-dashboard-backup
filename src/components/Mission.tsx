import { useEffect, useRef, useState } from "react";
import workCafe from "@/assets/work-cafe.jpg";
import workActive from "@/assets/work-active.jpg";
import aboutCraft from "@/assets/about-craft.jpg";
import workWellness from "@/assets/work-wellness.jpg";
import workEyewear from "@/assets/work-eyewear.jpg";
import workDetailing from "@/assets/work-detailing.jpg";

const FULL_TEXT =
  "We launch engaging digital flagship experiences for brands shaping what's next, from emerging consumer startups to category-defining enterprises.";

const words = FULL_TEXT.split(" ");

// Tiles with randomized vertical offsets to feel less rigid
const leftTiles = [
  { src: aboutCraft, label: "Atelier", offset: 0, rotate: -2 },
  { src: workActive, label: "Lunar Active", offset: 28, rotate: 1.5 },
  { src: workCafe, label: "Onezero Coffee", offset: 70, rotate: -1 },
];
const rightTiles = [
  { src: workEyewear, label: "Chic Eyewear", offset: 60, rotate: 2 },
  { src: workWellness, label: "Vybrance Labs", offset: 12, rotate: -1.5 },
  { src: workDetailing, label: "Kotohaus", offset: 90, rotate: 1 },
];

export const Mission = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handle = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;
      // Start filling when the section enters mid-screen, finish when leaving
      const total = rect.height + vh;
      const seen = vh - rect.top;
      const p = Math.min(1, Math.max(0, seen / total));
      // Tweak so fill happens during middle 60% of scroll
      const adjusted = Math.min(1, Math.max(0, (p - 0.2) / 0.55));
      setProgress(adjusted);
    };
    handle();
    window.addEventListener("scroll", handle, { passive: true });
    window.addEventListener("resize", handle);
    return () => {
      window.removeEventListener("scroll", handle);
      window.removeEventListener("resize", handle);
    };
  }, []);

  const filledCount = Math.round(progress * words.length);

  return (
    <section ref={ref} className="relative py-28 md:py-40 grid-bg overflow-hidden">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-50">
        <div className="w-[1200px] h-[1200px] radial-rings" />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {/* Left tiles */}
          <div className="hidden md:block md:col-span-2 relative min-h-[700px]">
            {leftTiles.map((t, i) => (
              <figure
                key={i}
                className="absolute left-0 w-32 lg:w-44 rounded-md overflow-hidden aspect-[4/5] shadow-xl"
                style={{
                  top: `${t.offset + i * 15}%`,
                  transform: `rotate(${t.rotate}deg)`,
                }}
              >
                <img src={t.src} alt={t.label} loading="lazy" className="w-full h-full object-cover" />
                <figcaption className="absolute bottom-2 left-2 text-[9px] uppercase tracking-widest font-bold bg-background/85 px-2 py-1 rounded">
                  {t.label}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Center: scroll-fill text */}
          <div className="col-span-12 md:col-span-8 text-center px-4 flex items-center justify-center">
            <p className="font-display uppercase max-w-4xl mx-auto text-4xl md:text-6xl lg:text-7xl leading-[1.1] md:leading-[1.1] tracking-tight">
              {words.map((w, i) => (
                <span
                  key={i}
                  className="transition-colors duration-300"
                  style={{ color: i < filledCount ? "hsl(0 0% 100%)" : "hsl(0 0% 22%)" }}
                >
                  {w}{" "}
                </span>
              ))}
            </p>
          </div>

          {/* Right tiles */}
          <div className="hidden md:block md:col-span-2 relative min-h-[700px]">
            {rightTiles.map((t, i) => (
              <figure
                key={i}
                className="absolute right-0 w-32 lg:w-44 rounded-md overflow-hidden aspect-[4/5] shadow-xl"
                style={{
                  top: `${t.offset + i * 15}%`,
                  transform: `rotate(${t.rotate}deg)`,
                }}
              >
                <img src={t.src} alt={t.label} loading="lazy" className="w-full h-full object-cover" />
                <figcaption className="absolute bottom-2 left-2 text-[9px] uppercase tracking-widest font-bold bg-background/85 px-2 py-1 rounded">
                  {t.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
