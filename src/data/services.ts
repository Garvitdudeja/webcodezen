export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceBenefit {
  number: string;
  title: string;
  desc: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  logo?: string;
  image: string;
  secondaryImages: [string, string];
  intro: string[];
  checklist: string[];
  benefitsHeading: string;
  benefits: ServiceBenefit[];
  faqs: ServiceFaq[];
  freeTrialUrl?: string;
}

export const services: ServiceData[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development for AI-First Enterprises",
    shortTitle: "Custom Software Development",
    icon: "tji-spark",
    image: "/assets/images/services/h7-service-1.webp",
    secondaryImages: [
      "/assets/images/services/h7-service-2.webp",
      "/assets/images/services/h7-service-3.webp",
    ],
    intro: [
      "WebCodeZen Solutions builds custom web and enterprise software designed around AI-native architecture and cloud-first engineering. We design systems that are intelligent by default — not monoliths with AI bolted on — so your platform can evolve as your data, users, and business change.",
      "From greenfield builds to modernizing legacy systems, we cover the full lifecycle: product discovery, architecture, UX, engineering, deployment, and iteration. Every system we ship is built to scale, integrate, and stay compliant in regulated environments.",
    ],
    checklist: [
      "AI-native architecture and system design",
      "Web, SaaS, and enterprise platform development",
      "Legacy modernization into self-evolving systems",
      "API design and third-party integrations",
      "Cloud-first deployment (AWS, Azure, GCP)",
      "Compliance-aware engineering (SOC 2, HIPAA, GDPR)",
      "Continuous delivery and post-launch iteration",
    ],
    benefitsHeading: "Why Teams Choose Us for Custom Software",
    benefits: [
      {
        number: "01.",
        title: "AI-Native,\nNot Retrofitted",
        desc: "We design data models, services, and interfaces with AI in mind from day one — so intelligence, automation, and agentic flows live at the core of the product, not as an afterthought.",
      },
      {
        number: "02.",
        title: "Outcome-Driven\nEngineering",
        desc: "We measure success by business impact — adoption, efficiency, and revenue — not lines of code. Every milestone maps to a measurable outcome you can defend to your board.",
      },
      {
        number: "03.",
        title: "Global Team,\nLocal Velocity",
        desc: "A distributed team of senior builders means we ship quickly without sacrificing quality — and we stay responsive across time zones for enterprises operating globally.",
      },
    ],
    faqs: [
      {
        question: "What kinds of custom software do you build?",
        answer: "Web platforms, SaaS products, internal enterprise tools, B2B portals, data platforms, and AI-integrated workflow systems. If it runs in the browser or the cloud, we can build it.",
      },
      {
        question: "How do you approach AI-native architecture?",
        answer: "We start by mapping the decisions, workflows, and data touchpoints where AI can drive real leverage — then design the system so models, agents, and retrieval layers are first-class citizens, not plugins.",
      },
      {
        question: "Can you modernize our legacy system instead of replacing it?",
        answer: "Yes. We frequently modernize in phases — adding an API layer, extracting services, introducing AI-native modules — so you get value quickly without a risky big-bang rewrite.",
      },
      {
        question: "How long does a typical build take?",
        answer: "MVPs land in 8–12 weeks, full platforms in 3–6 months. We scope every engagement around your outcomes, not arbitrary timelines.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development — Native, Cross-Platform, AI-Ready",
    shortTitle: "Mobile App Development",
    icon: "tji-spark",
    image: "/assets/images/services/h7-service-2.webp",
    secondaryImages: [
      "/assets/images/services/h7-service-3.webp",
      "/assets/images/services/h7-service-4.webp",
    ],
    intro: [
      "We design and ship mobile apps that feel native, perform fast, and plug directly into AI-powered backends. Whether you need a consumer app, a field operations tool, or a patient-facing healthcare experience, we build for performance, reliability, and compliance.",
      "Our team works across native iOS (Swift), native Android (Kotlin), and cross-platform (React Native, Flutter). We advise on the right choice for your product, then execute end-to-end from design through app-store launch and ongoing support.",
    ],
    checklist: [
      "Native iOS and Android development",
      "Cross-platform apps with React Native and Flutter",
      "AI-integrated mobile experiences (on-device + cloud)",
      "Offline-first and real-time sync architectures",
      "Compliance-ready builds (HIPAA, GDPR, SOC 2)",
      "App Store and Play Store submission and review support",
      "Post-launch monitoring, crash triage, and iteration",
    ],
    benefitsHeading: "Why Our Mobile Apps Win",
    benefits: [
      {
        number: "01.",
        title: "Performance\nFirst",
        desc: "We obsess over startup time, frame rate, and battery — because users uninstall slow apps. Our builds are profiled, measured, and tuned before launch.",
      },
      {
        number: "02.",
        title: "AI Integrated,\nNot Bolted On",
        desc: "From on-device inference to cloud LLM calls and agentic workflows, we embed intelligence directly into the user experience — not as a separate “AI tab.”",
      },
      {
        number: "03.",
        title: "Compliance\nby Design",
        desc: "For regulated industries, compliance isn't a final-week scramble. We design data flows, auth, and storage for HIPAA, GDPR, and SOC 2 from the start.",
      },
    ],
    faqs: [
      {
        question: "Native or cross-platform — which should we choose?",
        answer: "It depends on the product. For consumer apps with heavy platform-specific UX or performance demands, native usually wins. For most B2B and internal tools, React Native or Flutter ships faster and costs less to maintain. We advise per project.",
      },
      {
        question: "Can you integrate AI features into our mobile app?",
        answer: "Yes — we integrate LLMs, voice AI, vision models, and agentic workflows. We also handle on-device inference with Core ML and TensorFlow Lite where privacy or latency matters.",
      },
      {
        question: "Do you handle app store submissions?",
        answer: "Yes. We manage Apple App Store and Google Play submission end-to-end, including review responses, provisioning, signing, and release automation.",
      },
      {
        question: "What about post-launch support?",
        answer: "We offer retainer-based support covering crash monitoring, analytics, OS-version updates, and feature iteration — so your app stays healthy and improving.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing for AI-First Brands",
    shortTitle: "Digital Marketing",
    icon: "tji-spark",
    image: "/assets/images/services/h7-service-3.webp",
    secondaryImages: [
      "/assets/images/services/h7-service-4.webp",
      "/assets/images/services/h7-service-5.webp",
    ],
    intro: [
      "WebCodeZen Solutions runs performance-driven digital marketing for technology and AI-first companies. We connect your product story to the right audience through SEO, paid media, content, and marketing automation — then measure and optimize everything against business outcomes.",
      "Our approach pairs engineering with marketing: clean analytics, clean attribution, and data loops that actually close. You get a measurable pipeline, not just impressions.",
    ],
    checklist: [
      "SEO strategy and technical SEO audits",
      "Content strategy and editorial execution",
      "Paid media (Google, Meta, LinkedIn)",
      "Marketing automation and lifecycle campaigns",
      "Attribution, analytics, and conversion optimization",
      "Brand positioning and website conversion design",
      "AI-assisted creative and content production",
    ],
    benefitsHeading: "Why Marketing With Us Pays Back",
    benefits: [
      {
        number: "01.",
        title: "Engineering-Grade\nAttribution",
        desc: "We instrument your funnel properly — server-side events, clean UTM hygiene, multi-touch attribution — so you actually know what's working and what isn't.",
      },
      {
        number: "02.",
        title: "Content That\nRanks and Converts",
        desc: "We combine topical authority, search intent research, and product-led content to build organic traffic that turns into pipeline — not vanity clicks.",
      },
      {
        number: "03.",
        title: "AI-Assisted\nExecution",
        desc: "We use AI across creative, copy, and campaign ops to move faster — while keeping human editorial judgment on anything that touches your brand voice.",
      },
    ],
    faqs: [
      {
        question: "Do you work with early-stage startups or only enterprises?",
        answer: "Both. We scale engagements from founder-led brand work to multi-channel programs for growth-stage and enterprise teams. We're upfront about what each stage needs.",
      },
      {
        question: "Can you own our entire marketing function?",
        answer: "Yes. We can run as an embedded marketing team — strategy, content, paid, ops, and analytics — or plug into an existing team where you need support.",
      },
      {
        question: "How do you measure success?",
        answer: "Pipeline, qualified leads, revenue influence, and payback period. Impressions and rankings are leading indicators; business outcomes are the scoreboard.",
      },
      {
        question: "Do you handle website design too?",
        answer: "Yes — we design and build conversion-focused websites, and because we're also engineers, we can ship complex interactive experiences the typical agency can't.",
      },
    ],
  },
  {
    slug: "ai-development",
    title: "AI Development — Agentic Systems That Actually Ship",
    shortTitle: "AI Development",
    icon: "tji-spark",
    image: "/assets/images/services/h7-service-4.webp",
    secondaryImages: [
      "/assets/images/services/h7-service-5.webp",
      "/assets/images/services/h7-service-1.webp",
    ],
    intro: [
      "We build AI systems that do work — not demos. From agentic workflows to RAG-powered knowledge platforms and custom LLM integrations, WebCodeZen Solutions takes AI from prototype to production-grade, compliance-aware, scalable systems.",
      "We work across the modern AI stack: Claude, GPT, Gemini, open-source models, vector databases, orchestration frameworks, and evaluation pipelines. You get outcomes backed by measurement, not model hype.",
    ],
    checklist: [
      "Agentic AI system design and orchestration",
      "LLM integrations (Claude, GPT, Gemini, open-source)",
      "Retrieval-augmented generation (RAG) and knowledge systems",
      "AI workflow automation and autonomous platforms",
      "Model fine-tuning, evaluation, and guardrails",
      "Data pipeline, vector store, and infrastructure setup",
      "Compliance-aware AI (HIPAA, SOC 2, GDPR)",
    ],
    benefitsHeading: "Why Our AI Work Gets to Production",
    benefits: [
      {
        number: "01.",
        title: "Agents That\nTake Action",
        desc: "We design agents that don't just answer — they execute: updating records, calling APIs, routing work, and closing loops across your stack.",
      },
      {
        number: "02.",
        title: "Evaluation\nBuilt In",
        desc: "Every AI system we ship has an evaluation harness — so you can detect drift, compare models, and improve quality with data instead of vibes.",
      },
      {
        number: "03.",
        title: "Production-Grade,\nNot Prototype",
        desc: "Observability, cost controls, guardrails, failure modes, and security are designed in from the start — so your AI doesn't blow up on launch day.",
      },
    ],
    faqs: [
      {
        question: "What does “agentic AI” actually mean in practice?",
        answer: "Agents are AI systems that plan, call tools, and take actions toward a goal — not just generate text. In practice, that means systems that can update your CRM, process documents, triage tickets, or orchestrate multi-step workflows autonomously.",
      },
      {
        question: "Do you build on top of Claude, GPT, or open-source models?",
        answer: "All of the above. We pick the right model per use case based on quality, cost, latency, and compliance requirements — and we design systems to be model-portable where it matters.",
      },
      {
        question: "How do you handle hallucinations and reliability?",
        answer: "Retrieval grounding, evaluation suites, guardrails, structured outputs, and human-in-the-loop design where appropriate. Reliability is an engineering discipline, not a prompt trick.",
      },
      {
        question: "Can you work with sensitive or regulated data?",
        answer: "Yes. We design for HIPAA, SOC 2, and GDPR — including private model deployments, data residency, PII handling, and access controls.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAdjacentServices(slug: string): { prev: ServiceData | undefined; next: ServiceData | undefined } {
  const idx = services.findIndex((s) => s.slug === slug);
  if (idx === -1) return { prev: undefined, next: undefined };
  const prev = idx > 0 ? services[idx - 1] : services[services.length - 1];
  const next = idx < services.length - 1 ? services[idx + 1] : services[0];
  return { prev, next };
}
