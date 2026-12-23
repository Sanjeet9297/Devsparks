export interface ServicePageContent {
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  h1Prefix: string;
  h1Highlight: string;
  intro: string;
  benefits: { title: string; description: string }[];
  features: string[];
  technologies: string[];
  process: { step: string; title: string; description: string }[];
  deliverableExamples: { title: string; scope: string; stack: string[] }[];
  faqs: { question: string; answer: string }[];
}

export const SERVICE_PAGES: Record<string, ServicePageContent> = {
  "web-development": {
    slug: "web-development",
    name: "Web Development",
    seoTitle: "Web Development Company | Custom Websites & Next.js Apps",
    seoDescription:
      "High-performance, SEO-ready, and responsive website development services using React.js, Next.js, TypeScript, and Laravel for businesses in India and worldwide.",
    keywords: [
      "Web Development Company",
      "Website Development Services",
      "Next.js Development",
      "React.js Development",
      "Custom Website Development India",
    ],
    h1Prefix: "High-Performance",
    h1Highlight: "Web Development",
    intro:
      "We engineer fast, responsive, and conversion-focused websites and web applications built to represent your brand credibly and turn visitors into business enquiries.",
    benefits: [
      {
        title: "Fast Core Web Vitals",
        description:
          "Clean, optimized frontend architecture that loads quickly on desktop and mobile networks.",
      },
      {
        title: "SEO-Ready Foundation",
        description:
          "Semantic HTML, structured metadata, clean URLs, and schema markup built in from day one.",
      },
      {
        title: "Responsive Across Devices",
        description:
          "Layouts tested across mobile phones, tablets, laptops, and wide desktop displays.",
      },
      {
        title: "Conversion-Focused UX",
        description:
          "Clear information hierarchy, intuitive navigation, and friction-free enquiry flows.",
      },
    ],
    features: [
      "Custom corporate & agency websites",
      "Next.js & React web applications",
      "Admin dashboards & CMS integration",
      "Technical SEO & schema implementation",
      "Performance & accessibility optimization",
      "Third-party API & CRM integrations",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Laravel",
      "PostgreSQL",
    ],
    process: [
      {
        step: "01",
        title: "Requirements & Sitemap",
        description:
          "Define target audience, page structure, and conversion goals.",
      },
      {
        step: "02",
        title: "UI/UX & Wireframes",
        description:
          "Design responsive layouts aligned with your brand identity.",
      },
      {
        step: "03",
        title: "Full-Stack Build",
        description:
          "Implement frontend, backend APIs, forms, and SEO metadata.",
      },
      {
        step: "04",
        title: "QA & Launch",
        description:
          "Verify speed, mobile responsiveness, analytics, and deploy to production.",
      },
    ],
    deliverableExamples: [
      {
        title: "Corporate & Agency Websites",
        scope:
          "Multi-page marketing websites with service landing pages, enquiry forms, and CMS.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        title: "Custom Web Portals",
        scope:
          "Authenticated client portals, booking workflows, and role-based admin dashboards.",
        stack: ["React.js", "Node.js", "MongoDB"],
      },
    ],
    faqs: [
      {
        question: "How long does a custom website take to build?",
        answer:
          "Most business websites take 2–3 weeks from discovery to launch, while larger web portals with custom backends take 4–8 weeks.",
      },
      {
        question: "Will my website be mobile-friendly and SEO-optimized?",
        answer:
          "Yes. Every website we build is responsive across mobile, tablet, and desktop, with clean heading hierarchy, meta tags, canonical URLs, and XML sitemaps.",
      },
      {
        question: "Can you redesign an existing slow or outdated website?",
        answer:
          "Yes. We audit your existing site, preserve working URLs and SEO value, and upgrade the design, performance, and codebase.",
      },
      {
        question: "Do you provide hosting and post-launch support?",
        answer:
          "Yes, we assist with deployment on Vercel, AWS, or VPS hosting and provide ongoing maintenance and updates.",
      },
    ],
  },

  "mobile-app-development": {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    seoTitle: "Mobile App Development Company | Android & iOS Apps",
    seoDescription:
      "End-to-end Android and iOS mobile app development using React Native and modern APIs for startups and growing businesses in India and worldwide.",
    keywords: [
      "Mobile App Development Company",
      "Android App Development",
      "iOS App Development",
      "React Native Development India",
    ],
    h1Prefix: "Android & iOS",
    h1Highlight: "Mobile App Development",
    intro:
      "We build reliable, intuitive mobile applications for Android and iOS that deliver smooth user experiences and connect seamlessly with your backend systems.",
    benefits: [
      {
        title: "Cross-Platform Efficiency",
        description:
          "Share core business logic across Android and iOS with React Native for faster time to market.",
      },
      {
        title: "Native-Feel Performance",
        description:
          "Smooth navigation, responsive gestures, and optimized asset loading on real devices.",
      },
      {
        title: "Secure API & Auth",
        description:
          "Token-based authentication, encrypted storage, and reliable REST/GraphQL backend sync.",
      },
      {
        title: "Store-Ready Delivery",
        description:
          "Guided preparation for Google Play Store and Apple App Store review and release.",
      },
    ],
    features: [
      "Cross-platform React Native apps",
      "Native Android application development",
      "Push notifications & real-time updates",
      "Payment gateway & map integrations",
      "Offline caching & local persistence",
      "Admin panel & analytics backend",
    ],
    technologies: [
      "React Native",
      "Android",
      "iOS",
      "Flutter",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Firebase",
      "MongoDB",
      "PostgreSQL",
    ],
    process: [
      {
        step: "01",
        title: "Product & Flow Mapping",
        description:
          "Map user roles, core screens, and offline/online requirements.",
      },
      {
        step: "02",
        title: "Mobile UI/UX Design",
        description:
          "Design thumb-friendly interfaces following Android and iOS conventions.",
      },
      {
        step: "03",
        title: "App & API Engineering",
        description:
          "Build mobile screens, state management, and secure backend APIs.",
      },
      {
        step: "04",
        title: "Device Testing & Release",
        description:
          "Test across screen sizes and assist with Play Store and App Store publishing.",
      },
    ],
    deliverableExamples: [
      {
        title: "On-Demand & Booking Apps",
        scope:
          "Customer and partner mobile apps with live status tracking, notifications, and payments.",
        stack: ["React Native", "Node.js", "Firebase"],
      },
      {
        title: "Business Companion Apps",
        scope:
          "Mobile dashboards for field teams, inventory updates, and customer service workflows.",
        stack: ["React Native", "TypeScript", "MongoDB"],
      },
    ],
    faqs: [
      {
        question: "Do you build apps for both Android and iOS?",
        answer:
          "Yes. Using React Native we can target both Android and iOS from a unified codebase, or build dedicated Android applications where required.",
      },
      {
        question: "Can you also build the backend API and admin dashboard?",
        answer:
          "Yes. We build the complete system—mobile app, backend APIs, database, and web-based admin panel.",
      },
      {
        question: "How long does mobile app development take?",
        answer:
          "An MVP mobile app typically takes 5–8 weeks depending on integrations, user roles, and store review timelines.",
      },
      {
        question: "Will I own the source code?",
        answer:
          "Yes. Upon final milestone completion, full ownership of the custom source code is transferred to you.",
      },
    ],
  },

  "custom-software": {
    slug: "custom-software",
    name: "Custom Software Development",
    seoTitle: "Custom Software Development Company | Tailored Business Systems",
    seoDescription:
      "Tailored custom software development, internal business tools, CRM/ERP portals, and scalable REST APIs built around your exact operational workflows.",
    keywords: [
      "Custom Software Development",
      "Custom Software Development India",
      "Business Software Solutions",
      "API Development Company",
    ],
    h1Prefix: "Tailored",
    h1Highlight: "Custom Software Development",
    intro:
      "Off-the-shelf tools rarely fit every workflow. We design and engineer custom software, internal operations portals, and APIs built around how your business actually works.",
    benefits: [
      {
        title: "Built Around Your Workflows",
        description:
          "Eliminate manual spreadsheets and disconnected tools with software tailored to your operations.",
      },
      {
        title: "Role-Based Security",
        description:
          "Granular permissions, audit logs, and secure authentication for teams and stakeholders.",
      },
      {
        title: "System Integrations",
        description:
          "Connect payment gateways, accounting tools, ERPs, webhooks, and third-party APIs.",
      },
      {
        title: "Maintainable Architecture",
        description:
          "Clean modular codebases engineered for long-term reliability and future expansion.",
      },
    ],
    features: [
      "Custom CRM, ERP & operations portals",
      "Role-based admin & reporting dashboards",
      "REST & GraphQL API development",
      "Legacy system modernization",
      "Automated invoicing & workflow tools",
      "Database architecture & optimization",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "PHP",
      "Laravel",
      "Java",
      "React.js",
      "Next.js",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Docker",
    ],
    process: [
      {
        step: "01",
        title: "Workflow Audit",
        description:
          "Analyze existing processes, bottlenecks, and integration points.",
      },
      {
        step: "02",
        title: "System Architecture",
        description:
          "Design database schemas, API contracts, and user permission models.",
      },
      {
        step: "03",
        title: "Iterative Engineering",
        description:
          "Deliver working modules in milestones with regular stakeholder reviews.",
      },
      {
        step: "04",
        title: "Deployment & Training",
        description:
          "Deploy securely, migrate data if needed, and support team onboarding.",
      },
    ],
    deliverableExamples: [
      {
        title: "Operations & Inventory Portals",
        scope:
          "Multi-role dashboards for order tracking, vendor management, and automated reporting.",
        stack: ["Laravel", "MySQL", "React.js"],
      },
      {
        title: "API & Integration Middleware",
        scope:
          "Secure backend services connecting web apps, mobile clients, and external platforms.",
        stack: ["Node.js", "Express.js", "PostgreSQL"],
      },
    ],
    faqs: [
      {
        question: "When should a business choose custom software over SaaS tools?",
        answer:
          "When off-the-shelf software forces manual workarounds, lacks key integrations, or charges high per-seat fees as your team grows.",
      },
      {
        question: "Can you integrate with our existing database or software?",
        answer:
          "Yes. We regularly build APIs and connectors that integrate with existing MySQL, PostgreSQL, MongoDB, and third-party services.",
      },
      {
        question: "How do you ensure code quality and security?",
        answer:
          "We follow input validation, parameterized queries/ORM protections, role-based access control, and structured testing.",
      },
      {
        question: "Do you support the software after launch?",
        answer:
          "Yes, we offer ongoing maintenance, monitoring, and feature iteration retainers.",
      },
    ],
  },

  "ai-automation": {
    slug: "ai-automation",
    name: "AI Development & Automation",
    seoTitle: "AI Development Services & Workflow Automation | DevSparks",
    seoDescription:
      "Practical AI development services, LLM integrations, intelligent assistants, and workflow automation solutions to help businesses save time and scale.",
    keywords: [
      "AI Development Services",
      "AI Workflow Automation",
      "AI Integration Company",
      "Business Process Automation",
    ],
    h1Prefix: "Practical",
    h1Highlight: "AI Development & Automation",
    intro:
      "We help businesses integrate practical AI capabilities and automated workflows into their existing products and operations—reducing repetitive manual work and improving response speed.",
    benefits: [
      {
        title: "Reduce Manual Overhead",
        description:
          "Automate repetitive data entry, document summaries, lead routing, and support triage.",
      },
      {
        title: "Seamless Product Integration",
        description:
          "Embed AI features directly into your web app, CRM, or internal dashboard.",
      },
      {
        title: "Controlled & Reliable Outputs",
        description:
          "Structured prompts, validation layers, and fallback handling for production reliability.",
      },
      {
        title: "Measurable ROI",
        description:
          "Focus on practical automation use cases that save real team hours.",
      },
    ],
    features: [
      "AI-powered customer & internal assistants",
      "Document & data extraction pipelines",
      "Automated lead qualification & routing",
      "Custom API & webhook workflow orchestration",
      "Knowledge-base search & retrieval",
      "Usage monitoring & cost controls",
    ],
    technologies: [
      "Node.js",
      "TypeScript",
      "Next.js",
      "Python",
      "REST APIs",
      "MongoDB",
      "PostgreSQL",
      "AWS",
    ],
    process: [
      {
        step: "01",
        title: "Use-Case Discovery",
        description:
          "Identify high-impact repetitive workflows suited for automation or AI.",
      },
      {
        step: "02",
        title: "Prototype & Evaluation",
        description:
          "Validate accuracy, latency, and edge cases before full integration.",
      },
      {
        step: "03",
        title: "Production Integration",
        description:
          "Connect APIs, guardrails, logging, and user interfaces cleanly.",
      },
      {
        step: "04",
        title: "Monitoring & Tuning",
        description:
          "Track reliability and refine prompts or rules based on real usage.",
      },
    ],
    deliverableExamples: [
      {
        title: "Intelligent Support & Knowledge Assistants",
        scope:
          "Context-aware assistants grounded in your business documentation and FAQs.",
        stack: ["Next.js", "Node.js", "APIs"],
      },
      {
        title: "Automated Back-Office Workflows",
        scope:
          "Scheduled and webhook-driven pipelines for summarizing, classifying, and routing data.",
        stack: ["Node.js", "PostgreSQL", "AWS"],
      },
    ],
    faqs: [
      {
        question: "Can you add AI features to our existing website or software?",
        answer:
          "Yes. We can integrate AI assistants, search, or automation workflows into your existing web app or backend via secure APIs.",
      },
      {
        question: "How do you handle data privacy with AI?",
        answer:
          "We design integrations with minimal data exposure, server-side API keys, and clear boundaries around what data is sent to external models.",
      },
      {
        question: "Do we need a huge dataset to get started?",
        answer:
          "No. Many effective automation and assistant workflows work immediately using structured prompts and your existing documents.",
      },
      {
        question: "Can you automate non-AI workflows too?",
        answer:
          "Yes. Often a reliable webhook, scheduled job, or API integration solves the problem faster and more predictably.",
      },
    ],
  },

  "saas-development": {
    slug: "saas-development",
    name: "SaaS Development",
    seoTitle: "SaaS Development Company | Scalable MVP & Multi-Tenant Platforms",
    seoDescription:
      "Full-cycle SaaS development company building scalable multi-tenant web applications, subscription billing, and startup MVPs using Next.js, Node.js, and PostgreSQL.",
    keywords: [
      "SaaS Development Company",
      "SaaS MVP Development",
      "Multi-Tenant Web Application",
      "Startup Software Development",
    ],
    h1Prefix: "Scalable",
    h1Highlight: "SaaS Development",
    intro:
      "From validating an early startup MVP to engineering a multi-tenant SaaS platform, we build subscription-ready software products with clean architecture and room to scale.",
    benefits: [
      {
        title: "Faster MVP Launch",
        description:
          "Prioritize core features that validate demand without over-engineering early versions.",
      },
      {
        title: "Multi-Tenant Architecture",
        description:
          "Clean tenant isolation, organization workspaces, and role-based team access.",
      },
      {
        title: "Subscription & Billing Ready",
        description:
          "Plan tiers, usage limits, webhooks, and payment gateway integration.",
      },
      {
        title: "Built to Scale",
        description:
          "Modular backend and database design ready for growing user bases.",
      },
    ],
    features: [
      "Multi-tenant workspaces & user roles",
      "Authentication, onboarding & invites",
      "Subscription billing & plan management",
      "Analytics & customer dashboards",
      "Public APIs & webhook systems",
      "Cloud deployment & CI/CD setup",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "AWS",
      "Docker",
    ],
    process: [
      {
        step: "01",
        title: "MVP Scoping",
        description:
          "Separate must-have launch features from phase-two enhancements.",
      },
      {
        step: "02",
        title: "UX & Data Modeling",
        description:
          "Design onboarding flows, tenant permissions, and database structure.",
      },
      {
        step: "03",
        title: "Core Platform Build",
        description:
          "Engineer frontend app, backend APIs, billing, and admin controls.",
      },
      {
        step: "04",
        title: "Beta Launch & Iteration",
        description:
          "Deploy to production, gather real user feedback, and iterate rapidly.",
      },
    ],
    deliverableExamples: [
      {
        title: "B2B SaaS Workspaces",
        scope:
          "Team-based web platforms with role permissions, billing, and analytics dashboards.",
        stack: ["Next.js", "Node.js", "PostgreSQL"],
      },
      {
        title: "Startup MVP Platforms",
        scope:
          "Focused first-version products built to onboard early users and validate product-market fit.",
        stack: ["React.js", "Express.js", "MongoDB"],
      },
    ],
    faqs: [
      {
        question: "Can you help scope an MVP if I only have an idea?",
        answer:
          "Yes. We help founders break down their vision into a realistic MVP feature set, user flows, and technical roadmap before coding begins.",
      },
      {
        question: "How long does a SaaS MVP take to build?",
        answer:
          "Most focused SaaS MVPs take 6–10 weeks depending on integrations, user roles, and billing complexity.",
      },
      {
        question: "Which tech stack do you recommend for SaaS?",
        answer:
          "We commonly recommend Next.js + TypeScript on the frontend with Node.js/Express or Laravel and PostgreSQL/MongoDB on the backend.",
      },
      {
        question: "Can you continue as our technical partner post-launch?",
        answer:
          "Yes. We support ongoing feature sprints, performance scaling, and maintenance.",
      },
    ],
  },

  "ecommerce-development": {
    slug: "ecommerce-development",
    name: "E-commerce Development",
    seoTitle: "E-commerce Development Company | Custom Online Stores",
    seoDescription:
      "Secure, fast, and conversion-focused e-commerce website development with payment gateways, inventory management, and mobile-first checkout.",
    keywords: [
      "E-commerce Development Company",
      "Custom E-commerce Website",
      "Online Store Development India",
      "E-commerce Web Application",
    ],
    h1Prefix: "Conversion-Focused",
    h1Highlight: "E-commerce Development",
    intro:
      "We build fast, secure online stores and custom commerce platforms designed to showcase products clearly, simplify checkout, and maximize customer conversions.",
    benefits: [
      {
        title: "Mobile-First Shopping UX",
        description:
          "Smooth product discovery, filtering, cart, and checkout optimized for mobile shoppers.",
      },
      {
        title: "Secure Payment Integration",
        description:
          "Reliable integration with Razorpay, Stripe, UPI, and card payment workflows.",
      },
      {
        title: "Inventory & Order Control",
        description:
          "Easy-to-use admin tools for managing products, variants, stock, and order statuses.",
      },
      {
        title: "SEO for Product Discovery",
        description:
          "Clean URLs, fast page loads, and structured product metadata for organic search traffic.",
      },
    ],
    features: [
      "Custom storefront & product catalog",
      "Search, filters & variant management",
      "Cart, wishlist & streamlined checkout",
      "Payment gateway & shipping integrations",
      "Order tracking & customer accounts",
      "Admin dashboard for sales & inventory",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "PHP",
      "Laravel",
      "MySQL",
      "MongoDB",
    ],
    process: [
      {
        step: "01",
        title: "Catalog & Checkout Planning",
        description:
          "Structure product categories, variants, shipping rules, and payment methods.",
      },
      {
        step: "02",
        title: "Storefront Design",
        description:
          "Design clean product cards, detail pages, and frictionless cart flows.",
      },
      {
        step: "03",
        title: "Commerce & Admin Build",
        description:
          "Implement storefront, payment webhooks, and order management dashboard.",
      },
      {
        step: "04",
        title: "Payment Testing & Launch",
        description:
          "Test end-to-end checkout, emails, and mobile performance before going live.",
      },
    ],
    deliverableExamples: [
      {
        title: "Direct-to-Consumer Brand Stores",
        scope:
          "High-speed storefronts with curated product pages, UPI/card checkout, and order tracking.",
        stack: ["Next.js", "Node.js", "MongoDB"],
      },
      {
        title: "Custom B2B / Multi-Vendor Portals",
        scope:
          "Role-based commerce platforms with bulk pricing, vendor dashboards, and invoicing.",
        stack: ["Laravel", "MySQL", "React.js"],
      },
    ],
    faqs: [
      {
        question: "Which payment gateways can you integrate?",
        answer:
          "We integrate Indian and international payment gateways including Razorpay, Stripe, PayU, and Cashfree, supporting UPI, cards, and netbanking.",
      },
      {
        question: "Will I be able to add and edit products myself?",
        answer:
          "Yes. Every store includes an intuitive admin dashboard to manage products, pricing, stock, and orders without touching code.",
      },
      {
        question: "Can you build a custom e-commerce platform instead of a generic template?",
        answer:
          "Yes. Custom builds give you faster performance, tailored checkout flows, and full flexibility over features and integrations.",
      },
      {
        question: "Do you handle mobile optimization for e-commerce?",
        answer:
          "Yes. Since most shoppers browse on mobile, we design and test every storefront mobile-first.",
      },
    ],
  },
};
