import { founderPhotos } from "@/config/assets";

export type Founder = {
  id: "nikhil" | "varsha" | "nikhil-kp";
  name: string;
  role: string;
  roleShort: string;
  shortAbout: string;
  initials: string;
  /** Placeholder biography — replace with the founders' approved copy. */
  bio: string;
  /** Placeholder focus areas — not claims of years of experience. */
  skills: string[];
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  /** `null` = not provided yet. The UI shows a "coming soon" state. */
  socials: {
    linkedin: string | null;
    github: string | null;
    instagram: string | null;
  };
  photo: { src: string | null; alt: string; isPlaceholder: boolean };
};

export const founders: Founder[] = [
  {
    id: "nikhil",
    name: "Nikhil Kulkarni",
    role: "Co-Founder & Full-Stack Developer",
    roleShort: "Full-Stack Developer",
    shortAbout: "Server architecture, API design, and high-performance production frontend systems.",
    initials: "NK",
    bio: "Co-founder of BUILTWITH, leading server architecture, API design and modern frontend engineering. Focused on maintainable TypeScript codebases, high-performance systems and dependable production delivery.",
    skills: [
      "Full-stack web development",
      "Next.js & React",
      "API & database design",
      "AI / ML integration",
    ],
    email: "mrnikhilgk2006@gmail.com",
    phone: "+91 7483624198",
    phoneHref: "+917483624198",
    location: "India",
    socials: {
      linkedin: "https://www.linkedin.com/in/nikhil-kulkarni-b23800328/",
      github: "https://github.com/nikhilkulkarni123",
      instagram: null,
    },
    photo: founderPhotos.nikhil,
  },
  {
    id: "varsha",
    name: "Varsha A.",
    role: "Co-Founder & Creative Designer",
    roleShort: "Creative Designer",
    shortAbout: "Brand identity, creative direction, interface systems, and memorable user experiences.",
    initials: "VA",
    bio: "Co-founder of BUILTWITH, shaping the visual identity and user experience of every project — creative direction, UI/UX design, brand systems and interaction details that make digital products memorable.",
    skills: [
      "Brand & visual direction",
      "UI / UX design",
      "Design systems",
      "Content & interaction design",
    ],
    email: "varshvarsha507@gmail.com",
    phone: "+91 9964148474",
    phoneHref: "+919964148474",
    location: "India",
    socials: {
      linkedin: "https://www.linkedin.com/in/varsha-a-433846325/",
      github: null,
      instagram: null,
    },
    photo: founderPhotos.varsha,
  },
  {
    id: "nikhil-kp",
    name: "Nikhil K P",
    role: "Co-Founder & Full-Stack Developer",
    roleShort: "Full-Stack Developer",
    shortAbout: "Full-stack web architecture, backend scalability, and database engineering.",
    initials: "NKP",
    bio: "Co-founder of BUILTWITH, specializing in full-stack architecture, backend systems, database engineering and scalable web applications engineered for long-term growth.",
    skills: [
      "Full-stack web development",
      "Next.js & React",
      "Backend & API architecture",
      "Database design & optimization",
    ],
    email: "nikhilkpnikhil4@gmail.com",
    phone: "+91 88674 85119",
    phoneHref: "+918867485119",
    location: "India",
    socials: {
      linkedin: null,
      github: null,
      instagram: null,
    },
    photo: founderPhotos["nikhil-kp"],
  },
];

export function getFounder(id: string): Founder | undefined {
  return founders.find((f) => f.id === id);
}
