import {
  BookOpen,
  Gamepad2,
  Github,
  Instagram,
  Linkedin,
  Plane,
  Tv,
  Twitter,
  type LucideIcon,
} from "lucide-react";

export type SocialKind = "github" | "linkedin" | "twitter" | "instagram";

interface ProfileLink {
  label: string;
  href: string;
  kind: SocialKind;
}

export const socialIconFor: Record<SocialKind, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
};

const links: ReadonlyArray<ProfileLink> = [
  { label: "GitHub", href: "https://github.com/Zlash65", kind: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zlash65",
    kind: "linkedin",
  },
  { label: "X", href: "https://x.com/zlash65", kind: "twitter" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/krkroxx",
    kind: "instagram",
  },
];

export const profile = {
  name: "Zarrar Shaikh",
  titlePrefix: "Founder of",
  company: {
    name: "Reyndex",
    href: "https://www.reyndex.com",
  },
  secondaryTitle: "Senior Platform / Backend / DevOps Engineer",
  summary:
    "I've spent 9+ years working across platform, backend, DevOps, full-stack, and product engineering, with hands-on experience in cloud infrastructure, SRE, CI/CD, and production AI automation. I also founded Reyndex, a candidate email index I'm building for small startup teams and independent recruiters.",
  location: "Toronto, ON",
  availability: "Open to work",
  email: "zarrar65@gmail.com",
  links,
};

export const heroMetrics = [
  { value: "9+", label: "Years building production systems" },
  { value: "5K+", label: "MCP downloads across npm and PyPI" },
  { value: "50+ → <15 min", label: "CI/CD deployment time" },
  { value: "$75K+/yr", label: "Infrastructure savings across roles" },
];

export const journey = [
  "For the past 9+ years, I've worked across platform, backend, DevOps, full-stack, and product engineering. I've built APIs, infrastructure, deployment systems, and the parts that keep products reliable as they grow. That work has included building a payroll wallet that handled ₹1B+ in payments, moving 20+ services across clouds and regions, improving performance and deployment times, and reducing cloud costs.",
  "A lot of what I know has come from solving real problems alongside different teams: scaling systems, dealing with production issues, moving services, reducing costs, and improving how software gets shipped. Each role has taught me something different about trade-offs, ownership, and what reliable systems look like in practice.",
  "I've carried those lessons into Reyndex. Building it from the ground up has let me apply what I learned about backend systems, infrastructure, reliability, and product engineering, while also giving me experience with subscription models, Stripe, data sourcing, and the day-to-day work involved in running a SaaS product.",
];

interface Achievement {
  title: string;
  description: string;
}

export const keyAchievements: ReadonlyArray<Achievement> = [
  {
    title: "Heroku → AWS migration",
    description:
      "Led Clipboard Health's (YC W17) migration as its first DevOps hire, building Terraform foundations for 20+ services.",
  },
  {
    title: "₹1B+ payment volume",
    description:
      "Built Kredily's Django payroll wallet with ICICI virtual accounts, instant payouts, and auditable reconciliation.",
  },
  {
    title: "Faster APIs and deployments",
    description:
      "Cut ECS deployments from 50+ to under 15 minutes and API latency from ~500 to under 100 ms using read replicas and async FastAPI.",
  },
  {
    title: "$75K+/year saved",
    description:
      "Saved $5K/month at a stealth startup and cut Clipboard Health infrastructure costs from $2K to under $500/month.",
  },
  {
    title: "Production RAG and MCP",
    description:
      "Built a Bedrock and OpenSearch RAG platform that connected Zoom, OpenPhone, and email data to Claude and ChatGPT through Auth0-protected MCP.",
  },
  {
    title: "5K+ MCP downloads",
    description:
      "Published PostgreSQL SSH and Bedrock Knowledge Base MCP servers on npm and PyPI.",
  },
];

interface Hobby {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const outsideOfWork: ReadonlyArray<Hobby> = [
  {
    title: "Gaming",
    description: "Valorant & ESO",
    icon: Gamepad2,
  },
  {
    title: "Watching",
    description: "Anime, K-dramas, sci-fi",
    icon: Tv,
  },
  {
    title: "Reading",
    description: "Manga, manhwa, webtoons",
    icon: BookOpen,
  },
  {
    title: "Traveling",
    description: "Exploring new places",
    icon: Plane,
  },
];

export interface ExperienceEntry {
  company: string;
  website?: string;
  logoSrc?: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    company: "Reyndex",
    website: "https://www.reyndex.com",
    logoSrc: "/assets/images/reyndex-logo-tile.svg",
    role: "Solo Founder & Engineer",
    location: "Toronto, ON · Remote",
    period: "March 2026 - Present",
    summary:
      "Building Reyndex end to end: a candidate email index for small startup teams and independent recruiters, spanning product development, backend architecture, AI workflows, billing, security, infrastructure, and operations.",
    highlights: [
      "Built the Next.js product and Gmail-connected candidate index, extracting structured profiles from PDF and DOCX resumes into searchable views with filters, custom columns, formulas, direct editing, and AI enrichment.",
      "Owned product direction, UX, subscriptions, and day-to-day SaaS operations; built Stripe billing and a workspace credit ledger for allocations, usage debits, and expirations, with idempotent metering and scheduled expiry reconciliation.",
      "Designed a multi-tenant FastAPI and PostgreSQL backend with workspace roles and permissions, integrations, rate limiting, audit records, and account and workspace lifecycle workflows.",
      "Built durable background processing with workload-specific Celery queues on Amazon SQS, PostgreSQL transactional outboxes, idempotent handlers, retry policies, and scheduled reconciliation.",
      "Designed AI enrichment with PostgreSQL leases, per-workspace concurrency limits, provider capacity controls, managed and BYOK routing, per-run credential handoffs protected by AWS KMS, and backend-controlled result validation.",
      "Implemented OAuth-protected read-only MCP access for ChatGPT and Claude with scoped JWTs, permission and entitlement checks, minimized responses, and audit logs.",
      "Defined Terraform-managed infrastructure across AWS, GCP, Railway, Upstash, Cloudflare, Firebase, and Stripe, including Amazon SQS, Cloud SQL connectivity, CI/CD, observability, and worker autoscaling.",
    ],
  },
  {
    company: "Stealth Startup",
    role: "Senior DevOps | Platform | SRE | AI Automation Engineer",
    location: "Remote",
    period: "September 2024 - March 2026",
    summary:
      "Owned cloud infrastructure, CI/CD, backend performance, reliability, security, data services, and internal AI automation.",
    highlights: [
      "Converted manually provisioned production, staging, and demo AWS infrastructure to Terraform, moved production from us-east-1 to us-west-2 with minimal downtime, and published 5+ reusable modules for ECS, ECR, RDS, VPC, and ElastiCache to a private registry, including RDS support for separate read/write instance classes, non-PostgreSQL engines, and optional PostGIS.",
      "Cut AWS spend by approximately $5,000/month by right-sizing compute, improving autoscaling, reducing network and storage usage, and removing unused resources.",
      "Cut typical API latency from approximately 500 ms to under 100 ms and 10+ second endpoints to under 4 seconds using an RDS read replica, read/write splitting, async FastAPI rewrites, and N+1 query fixes; added Redis for auth-token handling, rate limiting, and caching.",
      "Built reusable GitHub Actions for backend and microservice deployments, moved frontend hosting from Vercel to S3 + CloudFront, deployed Dockerized services on ECS Fargate, and reduced Docker image size by approximately 70%, reducing intermittent failures and speeding deployments and ECS task startup during autoscaling.",
      "Added full-stack Datadog monitoring, Metabase KPI dashboards, and Terraform modules for monitors, SLOs, and synthetic checks tied to uptime and latency SLIs; wired alerts into CI/CD and handled monthly on-call rotations and day-to-day incidents.",
      "Led security hardening toward SOC 2 readiness with least-privilege IAM, stronger secrets handling, audit logs and alerts, Gitleaks, critical-severity vulnerability reporting, and verified backup and recovery paths.",
      "Built FastAPI analytics, third-party data ingestion, and business intelligence services, and shipped Terraform-managed AWS services including Lambda + RDS analytics, self-hosted Qdrant, and self-hosted Dagster + Streamlit on ECS with EFS, S3, RDS, and Cognito.",
      "Owned an internal CRM end to end across frontend, backend, data, and infrastructure, syncing product data with email, Granola notes, OpenPhone calls, Zoom meetings, calendar data, and PostHog session replays; added voice-note capture, Deepgram and AssemblyAI transcription, OpenAI enhancement, partner and referral workflows, brand-overlap views, SLA-aware lead and deal tracking, and next-best-action prompts.",
      "Built internal RAG with Amazon Bedrock Knowledge Bases and OpenSearch Serverless, chunking and indexing Zoom recordings, OpenPhone transcripts, and emails from multiple mailboxes with metadata; exposed it to Claude Desktop and ChatGPT through an MCP layer using streamable HTTP and Auth0 OAuth, and built a second OAuth-secured MCP for analytics and production PostgreSQL with native SSH tunneling.",
      "Built U.S. market expansion and operations automations with Python, Clay, ChatGPT, Gemini, n8n, Zapier, and Relay.app for scraping, enrichment, prospect pre-population, email-to-Slack summaries, Slack-to-Notion tasks, CI/CD failure alerts, a look-back email responder, and Zoom webhooks that stored recordings in S3 and generated enhanced meeting notes.",
    ],
  },
  {
    company: "Clipboard Health",
    role: "Senior DevOps Engineer | Platform | Backend",
    location: "Remote",
    period: "January 2021 - November 2023",
    summary:
      "First DevOps hire, building CI/CD, AWS infrastructure, Terraform modules, mobile delivery automation, and observability.",
    highlights: [
      "First DevOps hire. Built an automated Jenkins + Docker testing pipeline that cut SDLC time by 50%+ and made deployments faster and less fragile during company scaling.",
      "Built a Jenkins setup that could spin up isolated but connected test environments on demand, letting multiple teams test changes in parallel without collisions.",
      "Helped migrate 20+ services off Heroku and Jenkins onto AWS with Terraform across ECS, RDS, S3, ALB, and IAM without downtime.",
      "Wrote reusable Terraform modules and custom GitHub Actions so SDLC and production deployments followed a consistent, automated path.",
      "Cut ECS deployment time from 50+ minutes to under 15 minutes via Docker image shrinking (~50% smaller), parallel build steps, and caching.",
      "Brought Terraform-related infrastructure cost from $2,000+ to under $500 and reduced infrastructure drift by 75%+ through tighter Terraform workflows and multi-environment guardrails.",
      "Consolidated older Jenkins delivery flows into cloud-native AWS pipelines with better visibility and rollback reliability, and automated mobile app CI/CD with GitHub Actions, Bitrise, and Runway.",
      "Built internal Python tooling for CI workflows, infra diagnostics, and environment health checks, plus a reusable Datadog observability module with monitor and SLO templates used across microservices - and handled monthly on-call (1 week/month) for incident response, alert triage, and SLA support.",
    ],
  },
  {
    company: "Kredily",
    role: "Senior Software Engineer",
    location: "Bangalore, India",
    period: "April 2019 - December 2020",
    summary:
      "Built Django backend, payroll and virtual wallet, AWS infrastructure, and self-hosted communication integrations.",
    highlights: [
      "Built and maintained a Django backend for the core HR and payroll product - login, session management, OTP auth, payroll flows, employee management, in-app chat, and video calls.",
      "Integrated ICICI Bank APIs and built a virtual wallet / banking system that processed ₹1B+ INR in a few months for in-platform disbursement and fund movement.",
      "Built an in-app marketplace for financial product discovery and added backend features that pushed more user workflows into the product itself.",
      "Forked and customized Mattermost (deployed as a dedicated chat service) and Jitsi (deployed on its own video server), and integrated both into the app for in-product chat, video meetings, scheduling, and invites.",
      "Managed AWS deployment using EC2, Elastic Load Balancers, and Lambda, and supported a high-availability production setup.",
      "Led release cycles, deployment automation, versioning, and Android Play Store submissions, plus after-hours production support pairing with users to resolve issues and keep the system stable.",
    ],
  },
  {
    company: "Praktice.ai",
    role: "Software Engineer",
    location: "Bangalore, India",
    period: "February 2019 - April 2019",
    summary:
      "Worked on chatbot intelligence, hospital integrations, serverless APIs, spellcheck algorithm, and Dialogflow conversation flows.",
    highlights: [
      "Created Fluttr to make bots use the webpage context a user came from and jump into more relevant healthcare conversations.",
      "Improved spellcheck handling for medical terms and poorly spelled symptoms.",
      "Built and maintained AWS Lambda functions for hospital data fetching, normalization, and API workflows.",
      "Designed structured JSON conversation flows for 100+ Dialogflow intents.",
    ],
  },
  {
    company: "Frappe Technologies",
    role: "Software Engineer",
    location: "Mumbai, India",
    period: "July 2017 - February 2019",
    summary:
      "Built ERPNext and Frappe Framework features, websites, internal tools, and open-source support workflows across modules.",
    highlights: [
      "Built core modules and new features for ERPNext and the Frappe Framework using Python, JavaScript, and MySQL across HR, Payroll, Inventory, and Manufacturing.",
      "Worked on customer-facing websites, internal tools, and core product flows, turning feature asks into production-ready changes for both the framework and the product.",
      "Collaborated with cross-functional teams - designers, QA engineers, and product managers - and the broader open-source community via public forums to translate feature requests and business needs into scalable, production-ready solutions.",
      "Worked with Git-based repos, deployment workflows, code reviews, debugging, and unit testing - keeping changes stable and reducing production bugs.",
      "Handled user-reported issues through GitHub and forums for early exposure to on-call-style support, issue triage, and production ownership; brought a keen eye for design and UX to customer-facing work.",
    ],
  },
];

export const publishedPackages = [
  {
    name: "@zlash65/postgresql-ssh-mcp",
    displayName: "PostgreSQL SSH MCP Server",
    type: "npm",
    packageUrl: "https://www.npmjs.com/package/@zlash65/postgresql-ssh-mcp",
    githubUrl: "https://github.com/Zlash65/postgresql-ssh-mcp",
    blogUrl:
      "https://dev.to/zlash65/postgresql-mcp-server-with-built-in-ssh-tunneling-2geb",
    description:
      "Secure PostgreSQL access with built-in SSH tunneling, streamable HTTP transport, Auth0 OAuth, and production deployment docs.",
    proof: "2.5K+ npm downloads",
    tech: ["TypeScript", "Node.js", "PostgreSQL", "SSH", "MCP", "Auth0"],
    docs: [
      {
        label: "Server setup",
        href: "https://github.com/Zlash65/postgresql-ssh-mcp/blob/main/docs/server-setup.md",
      },
      {
        label: "Streamable HTTP",
        href: "https://github.com/Zlash65/postgresql-ssh-mcp/blob/main/docs/streamable-http.md",
      },
      {
        label: "ChatGPT setup",
        href: "https://github.com/Zlash65/postgresql-ssh-mcp/blob/main/docs/chatgpt-setup.md",
      },
    ],
  },
  {
    name: "amazon-bedrock-knowledge-base-mcp",
    displayName: "Amazon Bedrock KB MCP",
    type: "pypi",
    packageUrl: "https://pypi.org/project/amazon-bedrock-knowledge-base-mcp/",
    githubUrl: "https://github.com/Zlash65/amazon-bedrock-knowledge-base-mcp",
    description:
      "MCP server for querying Amazon Bedrock Knowledge Bases with schema discovery, metadata filtering, reranking, and deployment docs.",
    proof: "2.5K+ PyPI downloads",
    tech: ["Python", "FastAPI", "Amazon Bedrock", "FastMCP", "MCP", "Auth0"],
    docs: [
      {
        label: "Server setup",
        href: "https://github.com/Zlash65/amazon-bedrock-knowledge-base-mcp/blob/main/docs/server-setup.md",
      },
      {
        label: "Streamable HTTP",
        href: "https://github.com/Zlash65/amazon-bedrock-knowledge-base-mcp/blob/main/docs/streamable-http.md",
      },
      {
        label: "ChatGPT setup",
        href: "https://github.com/Zlash65/amazon-bedrock-knowledge-base-mcp/blob/main/docs/chatgpt-setup.md",
      },
    ],
  },
];

export const skillCategories = [
  {
    title: "Backend / Data",
    skills: [
      "Python",
      "FastAPI",
      "Django",
      "SQLAlchemy",
      "Alembic",
      "Frappe",
      "Node.js",
      "Express.js",
      "Dagster",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "MariaDB",
      "DynamoDB",
      "SQLite",
    ],
  },
  {
    title: "Platform / Reliability / Security",
    skills: [
      "Celery",
      "Amazon SQS",
      "RabbitMQ",
      "Linux",
      "Bash",
      "nginx",
      "systemd",
      "Datadog",
      "Amazon CloudWatch",
      "Grafana",
      "Kibana",
      "Prometheus",
      "Auth0",
      "OAuth",
      "Firebase",
      "AWS KMS",
    ],
  },
  {
    title: "Cloud / IaC / Delivery",
    skills: [
      "AWS",
      "Amazon ECS",
      "AWS Lambda",
      "GCP",
      "Cloudflare Workers",
      "Railway",
      "Terraform",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Jenkins",
      "Bitrise",
    ],
  },
  {
    title: "AI / Automation",
    skills: [
      "OpenAI",
      "Anthropic",
      "Amazon Bedrock",
      "Hugging Face",
      "LangChain",
      "LangGraph",
      "Gemini",
      "Groq",
      "RAG",
      "MCP",
      "OpenSearch",
      "Qdrant",
      "ChromaDB",
      "FAISS",
    ],
  },
  {
    title: "SaaS Platforms / Product Tools",
    skills: [
      "Supabase",
      "Neon",
      "Stripe",
      "Metabase",
      "PostHog",
      "Retool",
      "Clay",
      "Streamlit",
      "n8n",
      "Zapier",
    ],
  },
  {
    title: "Frontend",
    skills: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Vue.js",
      "Vite",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "shadcn/ui",
    ],
  },
];

export const education = [
  {
    degree: "Web Design and Development",
    institution: "Humber College, ON",
    credential: "Certificate of Achievement",
    year: "2022",
    detail: "GPA: 9.27",
  },
  {
    degree: "Computer Science and Engineering",
    institution: "Gujarat Technological University, India",
    credential: "Bachelor of Engineering",
    year: "2013 - 2017",
    detail: "GPA: 8.87",
  },
];

export const achievements = [
  "2nd position - Cyber Hunt - Aahvan'14",
  "6th position in Code-Hack-2b on HackerEarth",
  "2nd position in Exhibits'17 for final-year college project",
  "Participated in Smart India Hackathon 2017",
];
