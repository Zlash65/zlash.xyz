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
  title: "Senior Platform / DevOps / SRE Engineer",
  summary:
    "9+ years building and scaling cloud infrastructure, CI/CD, backend systems, production automation, and AI infrastructure for startups across healthcare, fintech, and SaaS.",
  location: "Toronto, ON",
  availability: "Open to work",
  email: "zarrar65@gmail.com",
  phones: ["+1 647-526-2462", "+91 798-466-8662"],
  links,
};

export const heroMetrics = [
  { value: "9+", label: "Years shipping production systems" },
  { value: "1K+", label: "Open-source MCP downloads" },
  { value: "<15 min", label: "Deployments reduced from 50+ minutes" },
  { value: "$5K/mo", label: "AWS spend reduction" },
];

export const journey = [
  "Over the last 9+ years, I've built and maintained production-grade systems for fast-growing startups - from designing payroll infra that processed ₹1B+ in transactions to migrating entire infrastructure to AWS, and most recently shipping production LLM and MCP infrastructure.",
  "I care about cost efficiency, developer experience, and real-world reliability. I pick up new tools quickly and constantly look for ways to improve systems, reduce costs, and boost team velocity.",
];

interface Achievement {
  title: string;
  description: string;
}

export const keyAchievements: ReadonlyArray<Achievement> = [
  {
    title: "YC unicorn infrastructure",
    description:
      "Led the Heroku-to-AWS migration at Clipboard Health (YC W17 unicorn) as the first DevOps hire - Terraform foundation across 20+ services.",
  },
  {
    title: "₹1B+ transactions",
    description:
      "Built Django payroll and ICICI-powered virtual-banking infrastructure at Kredily that processed over 1 billion INR.",
  },
  {
    title: "Performance optimization",
    description:
      "Cut ECS deploys from 50+ to <15 minutes and API latency from ~500 to <100 ms with read replicas and async FastAPI.",
  },
  {
    title: "Cost optimization",
    description:
      "Saved $75K+/year across roles - $5K/mo at Stealth Startup and $2K → <$500 of Terraform-managed infra at Clipboard Health.",
  },
  {
    title: "Production AI platform",
    description:
      "Built Stealth Startup's internal RAG on Bedrock Knowledge Base + OpenSearch Serverless, ingesting Zoom, OpenPhone, and email data and exposing it via MCP with Auth0 + streamable HTTP for Claude/ChatGPT access.",
  },
  {
    title: "Open-source MCP servers",
    description:
      "Published PostgreSQL SSH MCP on npm and Bedrock KB MCP on PyPI - 1K+ combined downloads, full Auth0 + Streamable HTTP guides.",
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
    description: "Valorant & Elder Scrolls Online",
    icon: Gamepad2,
  },
  {
    title: "Watching",
    description: "Anime, K-dramas, sci-fi & superhero",
    icon: Tv,
  },
  {
    title: "Reading",
    description: "Manga, manhwa & light novels",
    icon: BookOpen,
  },
  {
    title: "Traveling",
    description: "Exploring new places with my wife",
    icon: Plane,
  },
];

export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    company: "Stealth Startup",
    role: "Senior DevOps | Platform | SRE | AI Automation Engineer",
    location: "Remote",
    period: "September 2024 - March 2026",
    summary:
      "Owned cloud infrastructure, CI/CD, backend performance, reliability, security, data services, and internal AI automation.",
    highlights: [
      "Converted manually provisioned production, staging, and demo AWS infrastructure to Terraform, moved production from us-east-1 to us-west-2 with minimal downtime, and published 5+ reusable modules for ECS, ECR, RDS, VPC, and ElastiCache to a private registry, including RDS support for separate read/write instance classes, non-Postgres engines, and optional PostGIS.",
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
      "First DevOps hire, building CI/CD, AWS migration foundations, Terraform modules, mobile delivery automation, observability, and on-call support.",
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
      "Built Django backend systems, payroll and wallet infrastructure, AWS deployment workflows, and self-hosted communication integrations.",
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
      "Worked on chatbot intelligence, hospital integrations, serverless APIs, spellcheck improvements, and Dialogflow conversation flows.",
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
      "Built ERPNext and Frappe Framework features, websites, internal tools, and open-source support workflows across production modules.",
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
    proof: "500+ npm downloads",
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
    proof: "500+ PyPI downloads",
    tech: ["Python", "FastAPI", "AWS Bedrock", "FastMCP", "MCP", "Auth0"],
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
    title: "Cloud / IaC / Delivery",
    skills: [
      "AWS",
      "GCP",
      "Terraform",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Jenkins",
      "Bitrise",
      "Linux",
      "Bash",
      "nginx",
      "systemd",
    ],
  },
  {
    title: "Backend / Platform / Data",
    skills: [
      "Python",
      "FastAPI",
      "Django",
      "Frappe",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "RabbitMQ",
      "MariaDB",
      "DynamoDB",
      "SQLite",
    ],
  },
  {
    title: "AI / Automation",
    skills: [
      "OpenAI",
      "Anthropic",
      "AWS Bedrock",
      "Hugging Face",
      "LangChain",
      "LangGraph",
      "Gemini",
      "Groq",
      "RAG",
      "MCP",
      "Qdrant",
      "ChromaDB",
      "FAISS",
      "Dagster",
      "Streamlit",
      "N8N",
      "Zapier",
      "Relay.app",
    ],
  },
  {
    title: "Reliability / Security / Tools",
    skills: [
      "Datadog",
      "CloudWatch",
      "Grafana",
      "Kibana",
      "Prometheus",
      "Metabase",
      "PostHog",
      "Auth0",
      "OAuth",
      "Retool",
      "Clay",
      "Notion",
      "Jira",
      "Confluence",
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
      "Shadcn",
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
