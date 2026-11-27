export type ProcessStage = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  details: string[];
  duration: string;
  clientRole: string;
};

export const processStages: ProcessStage[] = [
  {
    id: "discovery",
    index: "01",
    title: "Discovery",
    tagline: "Understand the vision",
    description:
      "We understand the client's vision, goals, requirements and challenges before proposing anything.",
    details: [
      "A structured first conversation about your business, audience and what success looks like",
      "Review of any existing website, brand material or systems in use",
      "A written summary of requirements and open questions you can confirm",
    ],
    duration: "Kick-off conversation",
    clientRole: "Share context, goals and constraints",
  },
  {
    id: "planning",
    index: "02",
    title: "Planning",
    tagline: "Define the route",
    description:
      "We define the project scope, features, technology and implementation approach in writing.",
    details: [
      "Sitemap or feature map with priorities and explicit out-of-scope items",
      "Recommended technology and hosting approach, with trade-offs explained",
      "Milestone plan, responsibilities and a custom quotation for the agreed scope",
    ],
    duration: "Scope agreed together",
    clientRole: "Confirm priorities and approve scope",
  },
  {
    id: "design",
    index: "03",
    title: "Design",
    tagline: "Shape the experience",
    description:
      "We create the visual direction, UI/UX, layouts and user experience for the key journeys.",
    details: [
      "Visual direction: typography, colour, spacing and component language",
      "Wireframes and interface designs for the highest-value pages first",
      "Interactive review so you can respond to the actual layout, not a description",
    ],
    duration: "Iterative review loops",
    clientRole: "Give focused feedback on each review",
  },
  {
    id: "development",
    index: "04",
    title: "Development",
    tagline: "Build with care",
    description:
      "We build the application, integrate required functionality and test the solution across devices.",
    details: [
      "Responsive implementation using typed, maintainable code",
      "Server-side validation, secure configuration and error handling",
      "Cross-device and accessibility checks, with progress builds you can review",
    ],
    duration: "Depends on scope",
    clientRole: "Test real flows and report issues",
  },
  {
    id: "launch-support",
    index: "05",
    title: "Launch & Support",
    tagline: "Ship, then steady",
    description:
      "We deploy the completed project and provide agreed maintenance and support after launch.",
    details: [
      "Deployment with environment variables and production checks completed",
      "Handover walkthrough covering content updates and enquiry handling",
      "Agreed support and maintenance window, with a clear contact route",
    ],
    duration: "Handover + agreed support",
    clientRole: "Run final checks and go live",
  },
];

export const whyChoose = [
  {
    title: "Custom-Built Solutions",
    icon: "puzzle",
    description:
      "No repurposed template dressed up as a product. Every layout, field and flow is chosen for your requirements and agreed in scope.",
  },
  {
    title: "Modern and Creative Designs",
    icon: "palette",
    description:
      "Considered typography, purposeful motion and a visual system that feels current — designed to represent the quality of your work.",
  },
  {
    title: "Responsive Development",
    icon: "devices",
    description:
      "Designed mobile-first and tested across realistic screen sizes, so the experience holds together on phones, tablets and desktops.",
  },
  {
    title: "Clear Communication",
    icon: "messages",
    description:
      "Written scope, honest timelines and regular review points. If something changes, you hear it from us early — not at handover.",
  },
  {
    title: "Reliable Support",
    icon: "lifebuoy",
    description:
      "Post-launch support is agreed explicitly: what is covered, how quickly we respond and how new requests are handled.",
  },
  {
    title: "Client-Focused Approach",
    icon: "heart",
    description:
      "We build around how your business actually operates, including practical workflows like enquiry handling and content ownership.",
  },
] as const;

export const faqs = [
  {
    question: "What services does BUILTWITH provide?",
    answer:
      "We build business and corporate websites, real estate websites, e-commerce experiences, custom web applications, full-stack product development, AI and machine learning features, redesign and maintenance, mobile-friendly web applications, and technical SEO and performance work. Each service has its own detailed page, and the exact scope of your project is confirmed in writing.",
  },
  {
    question: "How do I start a project?",
    answer:
      "Send us an enquiry through the Start a Project form on this site, or contact a founder directly. Include what you want to build, roughly when you need it and any budget range you have in mind. We will reply with questions, an honest view of feasibility and a suggested next step.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "Every project receives a custom quotation depending on its scope and requirements. A small business site and a multi-role web application involve very different amounts of work. After a short discovery conversation we provide a written quotation covering what is included.",
  },
  {
    question: "How long does development take?",
    answer:
      "Development time depends on the complexity and requirements of the project. A focused marketing site is a different timeline from a custom application with authentication, integrations and reporting. We share a milestone plan with each proposal so you know what to expect.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. We start with an audit of performance, usability, accessibility and search fundamentals, then propose either a targeted improvement plan or a rebuild. Where possible we preserve URLs and metadata to limit disruption to existing traffic.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We are based in India and work remotely with clients in other countries. We agree communication channels, review times and payment terms in writing so time zones and expectations are clear from the start.",
  },
  {
    question: "Do you provide maintenance and support after launch?",
    answer:
      "Yes, as an agreed arrangement rather than an assumption. We define what is covered — updates, backups, content changes or monitoring — the response expectations, and how new feature requests are estimated separately.",
  },
] as const;

export const workPrinciples = [
  "Case studies are published only with client permission",
  "No fabricated logos, testimonials or project counts",
  "Every card below is a real, reusable template for future work",
] as const;
