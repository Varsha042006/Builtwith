import { founderPhotos } from "@/config/assets";

export type Founder = {
  id: "nikhil" | "varsha";
  name: string;
  role: string;
  roleShort: string;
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
    initials: "NK",
    bio: "Co-founder of BUILTWITH, working across the product from database design and server-side architecture to polished, accessible interfaces. Nikhil focuses on maintainable TypeScript codebases and on translating a client's requirements into software that is dependable in production. Biography pending final copy from the founder.",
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
    role: "Co-Founder & Creative Director",
    roleShort: "Creative Director",
    initials: "VA",
    bio: "Co-founder of BUILTWITH, shaping the visual and experiential side of every project — brand direction, interface design, layout systems and the small interaction details that make a product feel considered. Varsha works closely with clients to turn their ideas into a clear creative brief. Biography pending final copy from the founder.",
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
];
