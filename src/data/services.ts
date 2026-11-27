export type ServiceIconKey =
  | "building"
  | "home"
  | "cart"
  | "app"
  | "layers"
  | "sparkles"
  | "refresh"
  | "mobile"
  | "search";

export type ServiceFaq = { question: string; answer: string };
export type FeatureItem = { title: string; description: string };

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: ServiceIconKey;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  overview: string[];
  problems: string[];
  features: FeatureItem[];
  approach: FeatureItem[];
  benefits: string[];
  useCases: FeatureItem[];
  faqs: ServiceFaq[];
  related: string[];
};

const scopeNote =
  "Exact scope is agreed per project — the capabilities below are options we discuss and confirm together, not a fixed package.";

export const scopeDisclaimer = scopeNote;

export const services: Service[] = [
  {
    slug: "business-corporate-websites",
    title: "Business & Corporate Websites",
    shortTitle: "Business Websites",
    icon: "building",
    summary:
      "Credible, fast corporate websites that explain what you do, earn trust and turn visitors into enquiries.",
    metaTitle: "Business & Corporate Website Development",
    metaDescription:
      "BUILTWITH designs and builds professional business websites — clear structure, responsive layouts, CMS-ready pages and enquiry flows that work.",
    overview: [
      "Your website is often the first serious impression a client has of your business. We build corporate sites that look considered, load quickly and answer the questions a buyer actually arrives with: what you offer, who you serve, proof that you can deliver and how to start a conversation.",
      "Every build begins with the content structure rather than decoration. We map the pages your business needs, define a clear hierarchy, then design a visual system that gives your brand a confident, modern presence on desktop and mobile.",
      scopeNote,
    ],
    problems: [
      "A dated website that undersells the quality of your actual work",
      "Visitors who cannot quickly understand your services or next step",
      "Pages that break or feel cramped on phones and tablets",
      "Enquiries scattered across personal inboxes with no follow-up",
      "Slow loading that costs you mobile visitors and search visibility",
    ],
    features: [
      {
        title: "Information architecture",
        description:
          "A planned sitemap and navigation structure so every service, proof point and contact route has an obvious home.",
      },
      {
        title: "Responsive design system",
        description:
          "Reusable layouts, type scale and components that stay consistent as your site grows to more pages.",
      },
      {
        title: "Service & landing pages",
        description:
          "Dedicated pages per service with clear explanations, use cases and calls to action — ready for future SEO work.",
      },
      {
        title: "Enquiry capture",
        description:
          "Accessible contact forms with server-side validation, spam protection and email notification wired to your inbox.",
      },
      {
        title: "Editable content",
        description:
          "A CMS can be integrated where your team needs to publish news, careers or case studies without developer help.",
      },
      {
        title: "Analytics readiness",
        description:
          "Clean event hooks and metadata so measurement can be added when you are ready.",
      },
    ],
    approach: [
      {
        title: "Discovery",
        description:
          "We learn about your business, audience, competitors and the actions a visitor should take.",
      },
      {
        title: "Structure",
        description:
          "Sitemap, page-by-page content outline and a wireframe of the key journeys before visual design.",
      },
      {
        title: "Design",
        description:
          "A focused visual direction applied to the highest-value pages first, reviewed together with you.",
      },
      {
        title: "Build & launch",
        description:
          "Responsive development, accessibility checks, cross-browser testing, deployment and a handover walkthrough.",
      },
    ],
    benefits: [
      "A professional first impression that matches your real capability",
      "Fewer repeated questions because content is clear and complete",
      "A foundation you can extend with new pages and features",
      "Enquiries delivered to a business inbox with context",
    ],
    useCases: [
      {
        title: "Service businesses",
        description:
          "Consultancies, agencies and professional firms that need to explain expertise and capture qualified leads.",
      },
      {
        title: "Manufacturing & trading",
        description:
          "Product catalogues, capability pages and enquiry forms replacing an outdated brochure site.",
      },
      {
        title: "Clinics, studios & institutions",
        description:
          "Clear service, team and appointment information with strong mobile usability.",
      },
    ],
    faqs: [
      {
        question: "Can you work with our existing brand guidelines?",
        answer:
          "Yes. If you already have a logo, colour palette or brand document we design within it. If guidelines are incomplete we can define the missing pieces.",
      },
      {
        question: "Will I be able to update the content myself?",
        answer:
          "Where editing is important we integrate a CMS and provide a walkthrough. For static pages, updates can be handled as part of a support arrangement.",
      },
      {
        question: "Do you write the content?",
        answer:
          "We can structure and refine content from your inputs. Full copywriting is scoped separately and agreed in writing.",
      },
    ],
    related: ["website-redesign-maintenance", "seo-website-optimization"],
  },
  {
    slug: "real-estate-websites",
    title: "Real Estate Websites",
    shortTitle: "Real Estate",
    icon: "home",
    summary:
      "Property-focused websites with searchable listings, rich media and enquiry flows built for serious buyers.",
    metaTitle: "Real Estate Website Development",
    metaDescription:
      "Property websites by BUILTWITH: listing catalogues, filters, location pages, media galleries and enquiry workflows for developers and agents.",
    overview: [
      "Property buyers research quietly and then move quickly. A real estate site has to make inventory easy to browse, present each property with trustworthy detail and make it effortless to ask a question or book a site visit.",
      "We build listing experiences around structured property data: location, configuration, price range, availability and media. Filters and shareable listing URLs make the site useful to buyers and referenceable in your sales conversations.",
      scopeNote,
    ],
    problems: [
      "Listings buried in PDFs or social posts instead of a searchable catalogue",
      "Heavy image galleries that are slow on mobile data",
      "No distinction between available, booked and sold inventory",
      "Enquiries with no property context, making follow-up harder",
    ],
    features: [
      {
        title: "Listing catalogue & filters",
        description:
          "Browse by location, property type, budget and configuration with URLs that can be shared directly.",
      },
      {
        title: "Rich property pages",
        description:
          "Gallery, specifications, amenities, floor plans, map location and clear enquiry actions in one layout.",
      },
      {
        title: "Media performance",
        description:
          "Responsive images, modern formats and lazy loading so large galleries stay usable on mobile networks.",
      },
      {
        title: "Agent & project pages",
        description:
          "Project-level landing pages and team profiles for developers, agencies and individual consultants.",
      },
      {
        title: "Enquiry & site-visit flow",
        description:
          "Capture intent, preferred dates and the property in question, then route it to the right person.",
      },
      {
        title: "Availability workflow",
        description:
          "A lightweight admin or CMS workflow can be added so your team controls listing status.",
      },
    ],
    approach: [
      {
        title: "Inventory audit",
        description: "We review how listings are stored today and define the data fields required.",
      },
      {
        title: "Buyer journey map",
        description: "Search, compare, shortlist and enquire — mapped before design starts.",
      },
      {
        title: "Design & build",
        description: "Listing templates, detail pages and enquiry flows built responsively.",
      },
      {
        title: "Content load & QA",
        description: "Initial listings loaded and checked, then launch support for your sales team.",
      },
    ],
    benefits: [
      "Buyers self-serve more of the early research",
      "Consistent, complete presentation for every property",
      "Clear property context attached to each enquiry",
      "A catalogue that grows without redesigning the site",
    ],
    useCases: [
      {
        title: "Property developers",
        description: "Project microsites with unit types, amenities, location context and site-visit bookings.",
      },
      {
        title: "Real estate agencies",
        description: "Searchable resale and rental inventory with agent contact routes.",
      },
      {
        title: "Vacation & serviced stays",
        description: "Property galleries, availability information and direct enquiry instead of marketplace dependency.",
      },
    ],
    faqs: [
      {
        question: "Can listings sync from our CRM or portal?",
        answer:
          "If your provider offers an API or export we can evaluate integration. Many projects start with a managed CMS and add sync later.",
      },
      {
        question: "Can you host virtual tours or drone video?",
        answer:
          "Yes, with performance care. Heavy media is lazy-loaded or embedded so core page speed is not compromised.",
      },
    ],
    related: ["business-corporate-websites", "custom-web-applications"],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortTitle: "E-commerce",
    icon: "cart",
    summary:
      "Online stores with reliable catalogues, frictionless checkout and the operational details that reduce support load.",
    metaTitle: "E-commerce Development",
    metaDescription:
      "Custom and headless e-commerce builds: product catalogues, cart and checkout flows, payments, order management and mobile-first shopping experiences.",
    overview: [
      "A store is an operations product as much as a storefront. We build e-commerce experiences where finding a product, understanding it, paying and receiving it all work predictably — and where your team can manage orders without friction.",
      "We can build a focused custom storefront, or connect a proven commerce backend to a faster, more distinctive front end. Payment gateway choice, shipping rules, taxes and fulfilment all depend on your business, so we scope them explicitly.",
      scopeNote,
    ],
    problems: [
      "Slow or confusing product pages that increase drop-off",
      "Cart and checkout friction on mobile devices",
      "Manual order tracking across spreadsheets and chat messages",
      "Inconsistent product data and stock levels",
      "Payment or shipping details that are unclear before checkout",
    ],
    features: [
      {
        title: "Catalogue & search",
        description:
          "Categories, variants, filters and search patterns designed around how your customers actually shop.",
      },
      {
        title: "Product pages",
        description:
          "Clear pricing, variants, media galleries, specifications and honest availability information.",
      },
      {
        title: "Cart & checkout",
        description:
          "Mobile-first cart, transparent totals and a checkout flow with server-side validation.",
      },
      {
        title: "Payments",
        description:
          "Integration with an appropriate gateway such as Razorpay or Stripe, configured to your business requirements.",
      },
      {
        title: "Orders & notifications",
        description:
          "Order records, confirmation emails and status updates so customers know what happens next.",
      },
      {
        title: "Store management",
        description:
          "Admin or CMS workflows for products, stock and fulfilment, with role-based access where needed.",
      },
    ],
    approach: [
      {
        title: "Commerce discovery",
        description:
          "Products, pricing, shipping regions, payment methods, returns and the fulfilment process.",
      },
      {
        title: "Store architecture",
        description:
          "Choose the right build approach for your catalogue size, team and budget before writing code.",
      },
      {
        title: "Design & develop",
        description:
          "Shopping flow built end to end, with test orders and edge cases verified.",
      },
      {
        title: "Go live",
        description:
          "Payment and tax checks, launch checklist, monitoring setup and a staff walkthrough.",
      },
    ],
    benefits: [
      "Fewer manual steps between order and fulfilment",
      "Storefront performance on mobile devices",
      "Clear product information that reduces support questions",
      "A maintainable foundation for adding products and features",
    ],
    useCases: [
      {
        title: "D2C brands",
        description: "A distinctive branded storefront with direct customer relationships.",
      },
      {
        title: "Local retail",
        description: "Catalogue plus online ordering or pickup, integrated with existing operations.",
      },
      {
        title: "Catalogue businesses",
        description: "Wholesale or enquiry-led catalogues with tiered pricing or quote requests instead of instant checkout.",
      },
    ],
    faqs: [
      {
        question: "Do you support online payments in India?",
        answer:
          "Yes. We integrate a gateway appropriate to your business and region, such as Razorpay or Stripe. Merchant account approval and fees are handled directly with the provider.",
      },
      {
        question: "Can you migrate an existing store?",
        answer:
          "Usually. We review product data, URLs and orders, then plan redirects so existing search visibility is preserved.",
      },
      {
        question: "Is shipping automated?",
        answer:
          "Shipping rates and label generation depend on your courier partners and volumes. We scope and agree any courier integration before building.",
      },
    ],
    related: ["business-corporate-websites", "seo-website-optimization"],
  },
  {
    slug: "custom-web-applications",
    title: "Custom Web Applications",
    shortTitle: "Web Applications",
    icon: "app",
    summary:
      "Purpose-built dashboards, portals and internal tools that replace manual processes with reliable software.",
    metaTitle: "Custom Web Application Development",
    metaDescription:
      "Custom web applications built around your workflow — dashboards, portals, booking systems, reporting tools and secure role-based access.",
    overview: [
      "When a generic tool forces your team into someone else's process, the cost shows up quietly: duplicated data entry, missed follow-ups and reports nobody trusts. We design applications around the workflow you actually run.",
      "Our builds typically start with a narrow, high-value slice — one workflow done properly — then expand. That keeps early delivery realistic and gives you usable software to give feedback on.",
      scopeNote,
    ],
    problems: [
      "Critical operations living in spreadsheets and WhatsApp threads",
      "Multiple versions of the truth across departments",
      "Manual reporting that consumes hours every week",
      "Client or vendor portals handled by email attachments",
      "Software that cannot adapt to your actual approvals process",
    ],
    features: [
      {
        title: "Role-based access",
        description:
          "Separate permissions for admins, staff and clients, with server-side enforcement rather than hidden buttons.",
      },
      {
        title: "Dashboards & reporting",
        description:
          "Operational views and exports built around the decisions your team makes each day.",
      },
      {
        title: "Workflow automation",
        description:
          "Approvals, reminders, status transitions and notifications that reduce manual chasing.",
      },
      {
        title: "Integrations",
        description:
          "Connections to payment providers, email, messaging, storage or existing internal systems where APIs allow.",
      },
      {
        title: "Audit & history",
        description:
          "Track who changed what, with structured records for accountability and troubleshooting.",
      },
      {
        title: "Secure data handling",
        description:
          "Server-side validation, authentication patterns and environment-managed secrets as standard practice.",
      },
    ],
    approach: [
      {
        title: "Process discovery",
        description:
          "Map the current workflow, pain points, users and data, then agree what success looks like.",
      },
      {
        title: "Scope the first release",
        description:
          "Prioritise the smallest version that delivers real value and can be tested by real users.",
      },
      {
        title: "Build in iterations",
        description:
          "Short cycles with demo builds so requirements stay grounded in working software.",
      },
      {
        title: "Roll out & refine",
        description:
          "Data migration, user onboarding, feedback loop and a prioritised backlog for the next phase.",
      },
    ],
    benefits: [
      "Software that reflects your process instead of fighting it",
      "Less duplicate entry and fewer manual errors",
      "Data available in one place for decisions and reporting",
      "An architecture you own and can extend",
    ],
    useCases: [
      {
        title: "Booking & scheduling",
        description:
          "Availability, reservations, reminders and staff assignment for service businesses.",
      },
      {
        title: "Client portals",
        description:
          "Secure document sharing, status tracking and communication in one place.",
      },
      {
        title: "Internal operations",
        description:
          "Inventory, projects, field reporting or approvals replacing spreadsheet coordination.",
      },
    ],
    faqs: [
      {
        question: "How do you keep an application project predictable?",
        answer:
          "By scoping a first release with explicit deliverables, agreeing what is out of scope, and reviewing working software regularly instead of waiting for one large reveal.",
      },
      {
        question: "Can you integrate with our existing software?",
        answer:
          "Where the provider exposes an API or export, integration is usually possible. We verify the technical details before committing to it.",
      },
      {
        question: "Who owns the code?",
        answer:
          "Ownership terms are stated in the project agreement. Our default approach is a transparent handover of the repository at completion.",
      },
    ],
    related: ["full-stack-development", "ai-machine-learning-solutions"],
  },
  {
    slug: "full-stack-development",
    title: "Full-Stack Development",
    shortTitle: "Full-Stack",
    icon: "layers",
    summary:
      "End-to-end product engineering — interface, server, database and deployment maintained as one coherent system.",
    metaTitle: "Full-Stack Product Development",
    metaDescription:
      "End-to-end full-stack development with Next.js, React, TypeScript, Node and PostgreSQL — frontend, APIs, databases and deployment.",
    overview: [
      "Full-stack development means one team is accountable for the whole path a request takes: the interface a person uses, the API that serves it, the database that protects it and the environment it runs in. That coherence removes the gaps where bugs and delays usually live.",
      "We work primarily with TypeScript across the stack — React and Next.js on the front end, Node-based server routes, and relational databases such as PostgreSQL, modelled with a migration workflow.",
      scopeNote,
    ],
    problems: [
      "Front-end and back-end teams waiting on each other",
      "Inconsistent data contracts between client and server",
      "Schema changes that break production without warning",
      "Secrets accidentally shipped to the browser",
      "Deployments that only one person knows how to run",
    ],
    features: [
      {
        title: "Typed interfaces",
        description:
          "TypeScript across client and server so data contracts are checked before they reach production.",
      },
      {
        title: "API design",
        description:
          "REST or route-based endpoints with validation, consistent error shapes and safe logging.",
      },
      {
        title: "Database modelling",
        description:
          "Relational schemas, indexes and migrations maintained through a versioned workflow.",
      },
      {
        title: "Authentication",
        description:
          "Sign-in, sessions and role checks implemented with established libraries rather than custom cryptography.",
      },
      {
        title: "CI-friendly delivery",
        description:
          "Environment variables, build scripts and preview deployments so changes can be reviewed safely.",
      },
      {
        title: "Operational clarity",
        description:
          "Documentation and handover covering how to run, deploy and extend the project.",
      },
    ],
    approach: [
      {
        title: "Technical discovery",
        description:
          "Constraints, existing systems, data sensitivity and the team who will maintain the result.",
      },
      {
        title: "Architecture",
        description:
          "Agree the stack, data model, hosting and integration boundaries with trade-offs explained plainly.",
      },
      {
        title: "Vertical slices",
        description:
          "Deliver complete features end to end so each increment is testable and demonstrable.",
      },
      {
        title: "Harden & handover",
        description:
          "Validation, error handling, performance checks, deployment runbook and repository handover.",
      },
    ],
    benefits: [
      "One accountable team across the whole request path",
      "Fewer integration surprises during launch",
      "A codebase your future developers can read",
      "Clean separation of secrets from source control",
    ],
    useCases: [
      {
        title: "SaaS product builds",
        description: "Subscription products with accounts, billing and an admin layer.",
      },
      {
        title: "API platforms",
        description: "Versioned endpoints and documentation for partners or mobile clients.",
      },
      {
        title: "Existing product rescue",
        description: "Stabilise, refactor and extend a product that has outgrown its original structure.",
      },
    ],
    faqs: [
      {
        question: "Which technologies do you use?",
        answer:
          "Most projects use Next.js, React, TypeScript, Node.js, PostgreSQL and Tailwind CSS, deployed on Vercel or a comparable host. We recommend the simplest stack that fits the requirements.",
      },
      {
        question: "Can you take over an existing codebase?",
        answer:
          "Often. We start with a technical review, report on risks and agree a stabilisation plan before adding features.",
      },
      {
        question: "Do you provide ongoing support?",
        answer:
          "Support and maintenance arrangements are agreed per project, with response expectations documented.",
      },
    ],
    related: ["custom-web-applications", "ai-machine-learning-solutions"],
  },
  {
    slug: "ai-machine-learning-solutions",
    title: "AI & Machine Learning Solutions",
    shortTitle: "AI & ML",
    icon: "sparkles",
    summary:
      "Practical AI features that handle real work — assistants, document understanding, recommendations and automation.",
    metaTitle: "AI & Machine Learning Solutions",
    metaDescription:
      "Practical AI and machine learning integration: LLM assistants, document processing, smart search, classification and workflow automation.",
    overview: [
      "We approach AI as an engineering decision, not a headline. Before building, we ask whether the problem is well defined, whether the data exists, and whether the output can be checked by a human where the stakes require it.",
      "Typical work includes assistants grounded in your own documents, extraction from unstructured files, classification and prioritisation, and automation of repetitive steps inside an existing product. Where a simpler rule-based solution performs better, we say so.",
      scopeNote,
    ],
    problems: [
      "Large document sets that cannot be searched or summarised reliably",
      "Repetitive manual triage, extraction and data entry",
      "Customer questions answered inconsistently by different staff",
      "AI features built without evaluation or fallbacks",
      "Sensitive data sent to third-party models without review",
    ],
    features: [
      {
        title: "Retrieval-augmented assistants",
        description:
          "Assistants that answer from your approved documents, with citations and a clear fallback when unsure.",
      },
      {
        title: "Document processing",
        description:
          "Extract structured fields from invoices, forms, resumes or reports and route them into your workflow.",
      },
      {
        title: "Classification & scoring",
        description:
          "Categorise incoming items or prioritise leads using models validated against your own examples.",
      },
      {
        title: "Smart search",
        description:
          "Semantic search across your content so users find relevant answers without exact keyword matches.",
      },
      {
        title: "Evaluation plans",
        description:
          "Before launch, define test cases and quality thresholds — with human review where errors are costly.",
      },
      {
        title: "Responsible integration",
        description:
          "Server-side API key handling, rate limits, usage tracking and clear data-handling decisions.",
      },
    ],
    approach: [
      {
        title: "Problem framing",
        description:
          "Define the task, the decision it supports and how success would be measured.",
      },
      {
        title: "Feasibility check",
        description:
          "Assess data quality, volume, privacy constraints and the cost of model calls before committing.",
      },
      {
        title: "Prototype & evaluate",
        description:
          "Build a small evaluation set, measure output quality, and iterate with your team's judgement.",
      },
      {
        title: "Integrate & monitor",
        description:
          "Ship inside your product with logging, cost awareness, guardrails and a human-review path.",
      },
    ],
    benefits: [
      "Less time spent on repetitive document and inbox work",
      "Faster access to information your team already owns",
      "AI features with measurable expectations, not vague promises",
      "Your credentials and data handled deliberately",
    ],
    useCases: [
      {
        title: "Knowledge assistants",
        description:
          "Internal help desks answering policy and process questions from approved documentation.",
      },
      {
        title: "Document intake",
        description:
          "Supplier invoices, application forms or reports read into structured records.",
      },
      {
        title: "Content operations",
        description:
          "Drafting, classification and tagging assistance with human approval before publishing.",
      },
    ],
    faqs: [
      {
        question: "Will AI be fully accurate?",
        answer:
          "No system is. We define where automation is acceptable and where a human must confirm, then measure quality against your examples. We do not promise perfect accuracy.",
      },
      {
        question: "Which models do you use?",
        answer:
          "It depends on the task, budget and data sensitivity. We can use managed model APIs or open models you control, and we keep the provider abstracted so it can be changed.",
      },
      {
        question: "Is our data used to train models?",
        answer:
          "That depends on the provider and configuration. We document the data flow for your project and recommend configurations that avoid unwanted training use.",
      },
    ],
    related: ["custom-web-applications", "full-stack-development"],
  },
  {
    slug: "website-redesign-maintenance",
    title: "Website Redesign & Maintenance",
    shortTitle: "Redesign & Care",
    icon: "refresh",
    summary:
      "Refreshes and ongoing care for sites that need to look current, perform reliably and stay secure.",
    metaTitle: "Website Redesign & Maintenance",
    metaDescription:
      "Website redesign, performance and accessibility improvements, security updates, backups and dependable ongoing maintenance.",
    overview: [
      "Redesign is not a fresh coat of paint. We start by measuring what is actually underperforming — page speed, mobile usability, unclear navigation, accessibility issues, weak conversion paths — then fix the causes rather than only the surface.",
      "Maintenance keeps a site trustworthy after launch: dependency updates, broken-link checks, backups, content changes and monitoring. Agreements are scoped clearly so you know what is covered and what is a new request.",
      scopeNote,
    ],
    problems: [
      "A site that looks dated next to competitors",
      "Poor mobile experience and slow page loads",
      "Accessibility barriers for keyboard and screen-reader users",
      "Outdated dependencies with known security issues",
      "No backup or recovery plan, and no clear support contact",
    ],
    features: [
      {
        title: "Performance audit",
        description:
          "Review of loading, rendering and asset weight, with prioritised fixes tied to real impact.",
      },
      {
        title: "UX refinement",
        description:
          "Navigation, hierarchy and conversion improvements based on how visitors actually behave.",
      },
      {
        title: "Visual refresh",
        description:
          "A considered update to typography, colour and layout while keeping brand equity intact.",
      },
      {
        title: "Accessibility fixes",
        description:
          "Semantic structure, contrast, focus states, labels and keyboard usability improvements.",
      },
      {
        title: "Technical care",
        description:
          "Dependency updates, database housekeeping, security patches and backup verification.",
      },
      {
        title: "Content support",
        description:
          "An agreed monthly allowance for edits, new pages and small enhancements.",
      },
    ],
    approach: [
      {
        title: "Audit",
        description:
          "Performance, accessibility, SEO fundamentals and content review with a written summary.",
      },
      {
        title: "Prioritise",
        description:
          "Separate quick, high-impact fixes from structural work and agree the sequence.",
      },
      {
        title: "Implement",
        description:
          "Fix, redesign and rebuild in reviewable increments, with analytics preserved.",
      },
      {
        title: "Maintain",
        description:
          "Ongoing care with a documented scope, response expectations and monthly reporting.",
      },
    ],
    benefits: [
      "A site that feels current and works well on every screen",
      "Fewer performance and accessibility complaints",
      "Reduced technical risk through regular updates",
      "A named support route instead of ad-hoc fixes",
    ],
    useCases: [
      {
        title: "Aging corporate sites",
        description: "Rebuild on a modern foundation while migrating existing content and URLs.",
      },
      {
        title: "Post-launch care",
        description: "Hosting, updates and incremental improvements after a successful launch.",
      },
      {
        title: "Accessibility remediation",
        description: "Targeted fixes for public-sector, education or enterprise requirements.",
      },
    ],
    faqs: [
      {
        question: "Will a redesign hurt our search rankings?",
        answer:
          "It should not if handled properly. We plan URL mapping, redirects and metadata preservation. Rankings are influenced by many factors, so no one can guarantee positions.",
      },
      {
        question: "Can you maintain a site you did not build?",
        answer:
          "Often, after a review. We assess the codebase and platform first, then tell you honestly whether maintenance or a rebuild is the better path.",
      },
    ],
    related: ["business-corporate-websites", "seo-website-optimization"],
  },
  {
    slug: "mobile-friendly-web-applications",
    title: "Mobile-Friendly Web Applications",
    shortTitle: "Mobile Web Apps",
    icon: "mobile",
    summary:
      "Mobile-first progressive web experiences that feel fast and usable on real devices, not just desktop previews.",
    metaTitle: "Mobile-Friendly Web Application Development",
    metaDescription:
      "Mobile-first web applications and progressive web apps: responsive layouts, touch-friendly interfaces, offline-aware behaviour and installability.",
    overview: [
      "Many visitors will only ever see your product on a mid-range phone over a mobile connection. We design mobile-first, then scale up — testing on real device sizes, with touch targets, form inputs and reading widths treated as first-class constraints.",
      "Where installability genuinely helps, we can ship a progressive web app: an installable experience with caching and home-screen access, without the cost of maintaining separate native applications.",
      scopeNote,
    ],
    problems: [
      "Desktop layouts squeezed onto phones",
      "Tap targets too small or inputs that trigger awkward zoom",
      "Large assets and scripts that overwhelm mobile connections",
      "Core tasks that require too many steps on a phone",
      "No usable offline or poor-network behaviour",
    ],
    features: [
      {
        title: "Mobile-first layouts",
        description:
          "Type, spacing and components designed for small screens first, then progressively enhanced.",
      },
      {
        title: "Touch-optimised UI",
        description:
          "Comfortable targets, thumb-friendly actions and intentional focus behaviour on form fields.",
      },
      {
        title: "Performance budgets",
        description:
          "Responsive images, modern formats, lazy loading and controlled JavaScript to protect load times.",
      },
      {
        title: "Progressive web app options",
        description:
          "Web app manifest, install prompts and caching where they add real value for your users.",
      },
      {
        title: "Device testing",
        description:
          "Checked across realistic viewport sizes and orientations, including notches and safe areas.",
      },
      {
        title: "Accessible interactions",
        description:
          "Keyboard support, visible focus and screen-reader labels even in touch-focused interfaces.",
      },
    ],
    approach: [
      {
        title: "Device reality check",
        description:
          "Identify the devices, networks and behaviours your audience actually uses.",
      },
      {
        title: "Mobile journey design",
        description:
          "Strip each task to its essential steps and design the small-screen flow first.",
      },
      {
        title: "Build & benchmark",
        description:
          "Performance budgets and device testing alongside feature development.",
      },
      {
        title: "Launch & observe",
        description:
          "Deploy, monitor real usage, then refine the friction points that show up in data.",
      },
    ],
    benefits: [
      "Tasks completed comfortably one-handed",
      "Better retention from visitors on mobile data",
      "One codebase instead of separate native apps",
      "Installable access where it makes sense",
    ],
    useCases: [
      {
        title: "Field teams",
        description: "Simple capture and reporting tools used on phones at client sites.",
      },
      {
        title: "Booking flows",
        description: "Appointment and reservation experiences built around mobile completion.",
      },
      {
        title: "Customer portals",
        description: "Installable account access with status, documents and messaging.",
      },
    ],
    faqs: [
      {
        question: "Do we need a native app instead?",
        answer:
          "Only if you rely on deep native capabilities, heavy background processing or app-store distribution. For most business use cases a well-built web app is faster to launch and easier to maintain.",
      },
      {
        question: "Can it work offline?",
        answer:
          "Some flows can, using caching and local storage. Genuine offline capability requires deliberate design and is scoped as its own feature.",
      },
    ],
    related: ["custom-web-applications", "website-redesign-maintenance"],
  },
  {
    slug: "seo-website-optimization",
    title: "SEO & Website Optimization",
    shortTitle: "SEO & Performance",
    icon: "search",
    summary:
      "Technical SEO, performance and structural improvements that help search engines understand and serve your content.",
    metaTitle: "SEO & Website Optimization",
    metaDescription:
      "Technical SEO and website performance work: metadata, structured data, sitemaps, Core Web Vitals, accessibility fundamentals and search-friendly content structure.",
    overview: [
      "SEO work that lasts is mostly fundamentals: clean technical structure, fast pages, genuinely useful content and a site that search engines can crawl without confusion. We fix those before discussing anything speculative.",
      "We are honest about what can and cannot be promised. Search positions depend on competition, content and search engine algorithms. We do not guarantee rankings — we make the technical foundation correct and measurable, and report on what changed.",
      scopeNote,
    ],
    problems: [
      "Pages missing clear titles, descriptions or heading hierarchy",
      "Duplicate or conflicting URLs diluting search signals",
      "Slow Core Web Vitals, especially on mobile",
      "Missing sitemap, robots configuration or structured data",
      "Content with no clear target intent or internal linking",
    ],
    features: [
      {
        title: "Technical audit",
        description:
          "Crawlability, indexing, canonical URLs, status codes, sitemap and robots directives.",
      },
      {
        title: "Metadata system",
        description:
          "Titles, descriptions and Open Graph data generated per page, centrally maintained.",
      },
      {
        title: "Structured data",
        description:
          "Relevant schema markup such as Organization, Service and FAQ where it applies.",
      },
      {
        title: "Core Web Vitals",
        description:
          "Image, font and script optimisation targeting loading, stability and interaction metrics.",
      },
      {
        title: "Content structure",
        description:
          "Heading hierarchy, internal linking and intent-aligned page organisation.",
      },
      {
        title: "Measurement setup",
        description:
          "Search Console verification and analytics so improvements can be tracked over time.",
      },
    ],
    approach: [
      {
        title: "Baseline audit",
        description:
          "Document the current technical state, page inventory and indexing status.",
      },
      {
        title: "Prioritise fixes",
        description:
          "Rank issues by impact and effort, then agree a realistic implementation order.",
      },
      {
        title: "Implement & validate",
        description:
          "Ship fixes with metadata, sitemap and redirects checked after deployment.",
      },
      {
        title: "Measure & iterate",
        description:
          "Review search data and performance trends, then refine the next round of work.",
      },
    ],
    benefits: [
      "Search engines can crawl and understand your pages",
      "Faster, more stable pages for real visitors",
      "Shareable link previews across messaging platforms",
      "A measurable baseline instead of guesswork",
    ],
    useCases: [
      {
        title: "New website launches",
        description: "Correct technical setup from day one, including sitemap and structured data.",
      },
      {
        title: "Redesign migrations",
        description: "Preserve URLs and metadata, and plan redirects to limit disruption.",
      },
      {
        title: "Local businesses",
        description: "Service and location page structure with technical fixes and clear contact paths.",
      },
    ],
    faqs: [
      {
        question: "Can you guarantee first-page rankings?",
        answer:
          "No — and be cautious of anyone who does. Search results depend on competition, content quality and algorithms we do not control. Our commitment is sound technical work and transparent reporting.",
      },
      {
        question: "Do you write SEO content?",
        answer:
          "We can structure and advise on content, and write technical and service copy. Long-form content campaigns are scoped separately with the volumes you need.",
      },
    ],
    related: ["business-corporate-websites", "website-redesign-maintenance"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export const serviceNames = services.map((service) => service.title);
