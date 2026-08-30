import {
  SiPython,
  SiFastapi,
  SiDjango,
  SiCelery,
  SiFlask,
  SiFrappe,
  SiNodedotjs,
  SiExpress,
  SiAuth0,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiShadcnui,
  SiNextdotjs,
  SiVuedotjs,
  SiVite,
  SiTailwindcss,
  SiSass,
  SiBootstrap,
  SiHtml5,
  SiCss3,
  SiGraphql,
  SiPostgresql,
  SiSqlalchemy,
  SiSupabase,
  SiMysql,
  SiRedis,
  SiRabbitmq,
  SiAmazonsqs,
  SiMongodb,
  SiMariadb,
  SiAmazondynamodb,
  SiSqlite,
  SiLinux,
  SiGnubash,
  SiTerraform,
  SiDocker,
  SiKubernetes,
  SiAmazonwebservices,
  SiGooglecloud,
  SiCloudflareworkers,
  SiRailway,
  SiNginx,
  SiGit,
  SiGithubactions,
  SiJenkins,
  SiDatadog,
  SiAmazoncloudwatch,
  SiFirebase,
  SiKibana,
  SiMetabase,
  SiGrafana,
  SiPrometheus,
  SiPosthog,
  SiOpensearch,
  SiOpenai,
  SiLangchain,
  SiStreamlit,
  SiN8N,
  SiZapier,
  SiStripe,
  SiNotion,
  SiAndroidstudio,
  SiXcode,
  SiBitrise,
  SiJira,
  SiConfluence,
  SiRetool,
} from "react-icons/si";
import { TbBrandOauth, TbDatabase, TbDatabaseCog, TbKey } from "react-icons/tb";
import { IconType } from "react-icons";

const techIconComponents: Record<string, IconType> = {
  // Backend & APIs
  Python: SiPython,
  FastAPI: SiFastapi,
  Django: SiDjango,
  Flask: SiFlask,
  Frappe: SiFrappe,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  Auth0: SiAuth0,
  OAuth: TbBrandOauth,
  Celery: SiCelery,

  // Frontend & UI
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  React: SiReact,
  "shadcn/ui": SiShadcnui,
  "Next.js": SiNextdotjs,
  "Vue.js": SiVuedotjs,
  Vite: SiVite,
  "Tailwind CSS": SiTailwindcss,
  Sass: SiSass,
  Bootstrap: SiBootstrap,
  HTML: SiHtml5,
  CSS: SiCss3,
  GraphQL: SiGraphql,

  // Databases & Message Queues
  PostgreSQL: SiPostgresql,
  SQLAlchemy: SiSqlalchemy,
  Alembic: TbDatabaseCog,
  Supabase: SiSupabase,
  Neon: TbDatabase,
  MySQL: SiMysql,
  Redis: SiRedis,
  RabbitMQ: SiRabbitmq,
  "Amazon SQS": SiAmazonsqs,
  MongoDB: SiMongodb,
  MariaDB: SiMariadb,
  DynamoDB: SiAmazondynamodb,
  SQLite: SiSqlite,

  // DevOps & Cloud
  Linux: SiLinux,
  Bash: SiGnubash,
  Terraform: SiTerraform,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  AWS: SiAmazonwebservices,
  GCP: SiGooglecloud,
  "Cloudflare Workers": SiCloudflareworkers,
  Railway: SiRailway,
  nginx: SiNginx,
  Git: SiGit,
  "GitHub Actions": SiGithubactions,
  Jenkins: SiJenkins,

  // Security
  "AWS KMS": TbKey,

  // Monitoring & Analytics
  Datadog: SiDatadog,
  "Amazon CloudWatch": SiAmazoncloudwatch,
  Firebase: SiFirebase,
  Kibana: SiKibana,
  Metabase: SiMetabase,
  Grafana: SiGrafana,
  Prometheus: SiPrometheus,
  PostHog: SiPosthog,
  OpenSearch: SiOpensearch,

  // AI & ML
  OpenAI: SiOpenai,
  LangChain: SiLangchain,
  Streamlit: SiStreamlit,

  // Workflow Automation
  n8n: SiN8N,
  Zapier: SiZapier,
  Stripe: SiStripe,
  Notion: SiNotion,

  // Development Tools
  "Android Studio": SiAndroidstudio,
  Xcode: SiXcode,
  Bitrise: SiBitrise,
  Jira: SiJira,
  Confluence: SiConfluence,
  Retool: SiRetool,
};

const techIconSvgPaths: Record<string, string> = {
  // AI & ML (using local SVGs)
  Anthropic: "/assets/skill-icons/anthropic-dark.svg",
  "Amazon Bedrock": "/assets/skill-icons/bedrock-dark.svg",
  "Hugging Face": "/assets/skill-icons/huggingface-dark.svg",
  Gemini: "/assets/skill-icons/gemini-dark.svg",
  Groq: "/assets/skill-icons/groq-dark.svg",
  RAG: "/assets/skill-icons/rag-dark.svg",
  MCP: "/assets/skill-icons/modelcontextprotocol-dark.svg",
  ChromaDB: "/assets/skill-icons/chromadb-dark.svg",
  FAISS: "/assets/skill-icons/faiss-dark.svg",

  // DevOps
  "Amazon ECS": "/assets/skill-icons/ecs.svg",
  "AWS Lambda": "/assets/skill-icons/lambda.svg",
  systemd: "/assets/skill-icons/systemd-dark.svg",

  // Others without react-icons
  // Fallbacks for common ones
  "AWS Cognito": "/assets/skill-icons/aws-dark.svg",
  "AWS EFS": "/assets/skill-icons/aws-dark.svg",
  "AWS ALB": "/assets/skill-icons/aws-dark.svg",
};

const techBrandColors: Record<string, string> = {
  // Backend & APIs
  Python: "#3776AB",
  FastAPI: "#009688",
  Django: "#092E20",
  Flask: "#000000",
  Frappe: "#0089FF",
  "Node.js": "#339933",
  "Express.js": "#000000",
  Auth0: "#EB5424",
  OAuth: "#000000",
  Celery: "#37814A",

  // Frontend & UI
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  React: "#61DAFB",
  "shadcn/ui": "#000000",
  "Next.js": "#000000",
  "Vue.js": "#4FC08D",
  Vite: "#646CFF",
  "Tailwind CSS": "#06B6D4",
  Sass: "#CC6699",
  Bootstrap: "#7952B3",
  HTML: "#E34F26",
  CSS: "#1572B6",
  GraphQL: "#E10098",

  // Databases & Message Queues
  PostgreSQL: "#336791",
  SQLAlchemy: "#D71F00",
  Alembic: "#6BA81E",
  Supabase: "#3ECF8E",
  Neon: "#00E599",
  MySQL: "#4479A1",
  Redis: "#DC382D",
  RabbitMQ: "#FF6600",
  "Amazon SQS": "#FF4F8B",
  MongoDB: "#47A248",
  MariaDB: "#003545",
  DynamoDB: "#4053D6",
  SQLite: "#003B57",

  // DevOps & Cloud
  Linux: "#FCC624",
  Bash: "#4EAA25",
  Terraform: "#7B42BC",
  Docker: "#2496ED",
  Kubernetes: "#326CE5",
  AWS: "#FF9900",
  GCP: "#4285F4",
  "Cloudflare Workers": "#F38020",
  Railway: "#0B0D0E",
  "Amazon ECS": "#FF9900",
  "AWS Lambda": "#FF9900",
  "AWS Cognito": "#DD344C",
  "AWS EFS": "#FF9900",
  "AWS ALB": "#8C4FFF",
  nginx: "#009639",
  systemd: "#30D475",
  Git: "#F05032",
  "GitHub Actions": "#2088FF",
  Jenkins: "#D24939",

  // Security
  "AWS KMS": "#DD344C",

  // Monitoring & Analytics
  Datadog: "#632CA6",
  "Amazon CloudWatch": "#FF4F8B",
  Firebase: "#FFCA28",
  Metabase: "#509EE3",
  Grafana: "#F46800",
  Kibana: "#E8488B",
  Prometheus: "#E6522C",
  PostHog: "#1D4AFF",
  OpenSearch: "#005EB8",

  // AI & ML Infrastructure
  OpenAI: "#412991",
  Anthropic: "#D4A27F",
  "Amazon Bedrock": "#FF9900",
  "Hugging Face": "#FFD21E",
  LangChain: "#1C3C3C",
  LangGraph: "#1C3C3C",
  Gemini: "#8E75B2",
  Groq: "#F55036",
  RAG: "#667eea",
  MCP: "#764ba2",
  Qdrant: "#DC244C",
  ChromaDB: "#FF6B6B",
  FAISS: "#0467DF",
  Dagster: "#6B48FF",
  Streamlit: "#FF4B4B",
  Deepgram: "#13EF93",
  AssemblyAI: "#1C1C1C",

  // Workflow Automation
  n8n: "#EA4B71",
  Zapier: "#FF4A00",
  Stripe: "#635BFF",
  Clay: "#F76B15",
  Notion: "#000000",
  "Relay.app": "#5B47FB",

  // Development Tools
  "Android Studio": "#3DDC84",
  Xcode: "#147EFB",
  Bitrise: "#683D87",
  Jira: "#0052CC",
  Confluence: "#172B4D",
  Appsmith: "#000000",
  Retool: "#0086FF",
};

const lightModeContrastFallbackTechs = new Set([
  "Firebase",
  "JavaScript",
  "Linux",
  "Neon",
  "React",
  "Supabase",
]);

const darkModeContrastFallbackTechs = new Set([
  "Express.js",
  "OAuth",
  "Notion",
  "Next.js",
  "shadcn/ui",
  "Django",
  "Confluence",
  "MariaDB",
  "LangChain",
  "SQLite",
  "OpenAI",
  "Railway",
  "Datadog",
  "Bitrise",
  "Jira",
]);

const contrastFallback = "#6B7280";

const getTechBrandColor = (tech: string): string => {
  return techBrandColors[tech] || contrastFallback;
};

export const getTechIcon = (tech: string): IconType | null => {
  return techIconComponents[tech] || null;
};

export const getTechSvgPath = (tech: string): string | null => {
  return techIconSvgPaths[tech] || null;
};

export const getTechColor = (tech: string): string => {
  return lightModeContrastFallbackTechs.has(tech)
    ? contrastFallback
    : getTechBrandColor(tech);
};

export const getTechDarkColor = (tech: string): string => {
  return darkModeContrastFallbackTechs.has(tech)
    ? contrastFallback
    : getTechBrandColor(tech);
};
