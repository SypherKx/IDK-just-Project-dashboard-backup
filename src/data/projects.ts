import workCafe from "@/assets/work-cafe.jpg";
import workEyewear from "@/assets/work-eyewear.jpg";
import workDetailing from "@/assets/work-detailing.jpg";
import workPsychology from "@/assets/work-psychology.jpg";
import workEcommerce from "@/assets/work-ecommerce.jpg";
import shashankCar from "@/assets/shashank-car.png";
import shashankPsychology from "@/assets/shashank-psychology.png";

export type Project = {
  title: string;
  category: string;
  year: string;
  url: string;
  image: string;
  span: string;
};

export const projectsData: Project[] = [
  {
    title: "Shashank Car Detailing",
    category: "Car Detailing",
    year: "2024",
    url: "https://www.shashankcardetailing.com/",
    image: shashankCar,
    span: "md:col-span-7",
  },
  {
    title: "Psychologist Clinic",
    category: "Psychologist",
    year: "2024",
    url: "https://www.shashankcardetailing.com/",
    image: shashankPsychology,
    span: "md:col-span-5",
  },
  {
    title: "Onezero Coffee",
    category: "Café & Roastery",
    year: "2024",
    url: "https://onezerocoffee.vercel.app",
    image: workCafe,
    span: "md:col-span-7 md:row-span-2",
  },
  {
    title: "Chic Eyewear",
    category: "Eyewear · Ecommerce",
    year: "2024",
    url: "https://chic-eyewear-showcase.vercel.app",
    image: workEyewear,
    span: "md:col-span-5",
  },
  {
    title: "Kotohaus",
    category: "Car Detailing",
    year: "2025",
    url: "https://kotohaus.vercel.app",
    image: workDetailing,
    span: "md:col-span-5",
  },
  {
    title: "Calm Spaces",
    category: "Psychology Clinic",
    year: "2025",
    url: "https://calmspaces.vercel.app",
    image: workPsychology,
    span: "md:col-span-6",
  },
  {
    title: "Pixel Perfect",
    category: "Flagship Ecommerce",
    year: "2024",
    url: "https://pixel-perfect-page-inky.vercel.app",
    image: workEcommerce,
    span: "md:col-span-6",
  },
];
