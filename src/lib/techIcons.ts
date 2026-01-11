import {
  SiPython,
  SiFastapi,
  SiDjango,
  SiFlask,
  SiNodedotjs,
  SiExpress,
  SiTypescript,
  SiJavascript,
  SiReact,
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
  SiRedis,
  SiRabbitmq,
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
  SiNginx,
  SiGit,
  SiGithubactions,
  SiJenkins,
  SiDatadog,
  SiGrafana,
  SiPrometheus,
  SiOpenai,
  SiLangchain,
  SiStreamlit,
  SiN8N,
  SiZapier,
  SiAndroidstudio,
  SiXcode,
  SiJira,
  SiConfluence,
} from "react-icons/si";
import { IconType } from "react-icons";

// Map of tech names to react-icons components
export const techIconComponents: Record<string, IconType> = {
  // Backend & APIs
  Python: SiPython,
  FastAPI: SiFastapi,
  Django: SiDjango,
  Flask: SiFlask,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,

  // Frontend & UI
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  React: SiReact,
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
  Redis: SiRedis,
  RabbitMQ: SiRabbitmq,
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
  nginx: SiNginx,
  Git: SiGit,
  "GitHub Actions": SiGithubactions,
  Jenkins: SiJenkins,

  // Monitoring & Analytics
  Datadog: SiDatadog,
  Grafana: SiGrafana,
  Prometheus: SiPrometheus,

  // AI & ML
  OpenAI: SiOpenai,
  LangChain: SiLangchain,
  Streamlit: SiStreamlit,

  // Workflow Automation
  N8N: SiN8N,
  Zapier: SiZapier,

  // Development Tools
  "Android Studio": SiAndroidstudio,
  Xcode: SiXcode,
  Jira: SiJira,
  Confluence: SiConfluence,
};

// Map of tech names to SVG icon paths (for techs not in react-icons)
export const techIconSvgPaths: Record<string, string> = {
  // AI & ML (using local SVGs)
  Anthropic: "/assets/skill-icons/anthropic-dark.svg",
  "AWS Bedrock": "/assets/skill-icons/bedrock-dark.svg",
  "Hugging Face": "/assets/skill-icons/huggingface-dark.svg",
  Gemini: "/assets/skill-icons/gemini-dark.svg",
  Groq: "/assets/skill-icons/groq-dark.svg",
  RAG: "/assets/skill-icons/rag-dark.svg",
  MCP: "/assets/skill-icons/modelcontextprotocol-dark.svg",
  ChromaDB: "/assets/skill-icons/chromadb-dark.svg",
  FAISS: "/assets/skill-icons/faiss-dark.svg",

  // DevOps
  "AWS ECS": "/assets/skill-icons/ecs.svg",
  "AWS Lambda": "/assets/skill-icons/lambda.svg",
  systemd: "/assets/skill-icons/systemd-dark.svg",

  // Others without react-icons
  Frappe: "/assets/skill-icons/frappe.svg",
  Qdrant: "/assets/skill-icons/qdrant-dark.svg",
  Dagster: "/assets/skill-icons/dagster-dark.svg",

  // Fallbacks for common ones
  "AWS Cognito": "/assets/skill-icons/aws-dark.svg",
  "AWS EFS": "/assets/skill-icons/aws-dark.svg",
  "AWS ALB": "/assets/skill-icons/aws-dark.svg",
};

// Brand colors for each technology
export const techBrandColors: Record<string, string> = {
  // Backend & APIs
  Python: "#3776AB",
  FastAPI: "#009688",
  Django: "#092E20",
  Flask: "#000000",
  Frappe: "#0089FF",
  "Node.js": "#339933",
  "Express.js": "#000000",

  // Frontend & UI
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  React: "#61DAFB",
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
  Redis: "#DC382D",
  RabbitMQ: "#FF6600",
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
  "AWS ECS": "#FF9900",
  "AWS Lambda": "#FF9900",
  "AWS Cognito": "#DD344C",
  "AWS EFS": "#FF9900",
  "AWS ALB": "#8C4FFF",
  nginx: "#009639",
  systemd: "#30D475",
  Git: "#F05032",
  "GitHub Actions": "#2088FF",
  Jenkins: "#D24939",

  // Monitoring & Analytics
  Datadog: "#632CA6",
  Metabase: "#509EE3",
  Grafana: "#F46800",
  Kibana: "#E8488B",
  Prometheus: "#E6522C",
  PostHog: "#1D4AFF",

  // AI & ML Infrastructure
  OpenAI: "#412991",
  Anthropic: "#D4A27F",
  "AWS Bedrock": "#FF9900",
  "Hugging Face": "#FFD21E",
  LangChain: "#1C3C3C",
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
  N8N: "#EA4B71",
  Zapier: "#FF4A00",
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

// Helper to check if a tech has a react-icon component
export const hasTechIcon = (tech: string): boolean => {
  return tech in techIconComponents;
};

// Helper to check if a tech has an SVG icon
export const hasTechSvg = (tech: string): boolean => {
  return tech in techIconSvgPaths;
};

// Get icon for tech (returns component or null)
export const getTechIcon = (tech: string): IconType | null => {
  return techIconComponents[tech] || null;
};

// Get SVG path for tech
export const getTechSvgPath = (tech: string): string | null => {
  return techIconSvgPaths[tech] || null;
};

// Get brand color for tech
export const getTechColor = (tech: string): string => {
  return techBrandColors[tech] || "#6B7280";
};
