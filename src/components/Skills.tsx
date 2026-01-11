import React from "react";
import { motion } from "framer-motion";
import {
  techIconComponents,
  techIconSvgPaths,
  techBrandColors,
} from "../lib/techIcons";

interface TechSkill {
  name: string;
  color: string;
}

const Skills: React.FC = () => {
  const categories: {
    title: string;
    skills: TechSkill[];
    gradient: string;
  }[] = [
    {
      title: "Backend & APIs",
      gradient: "from-neon-blue to-neon-cyan",
      skills: [
        { name: "Python", color: techBrandColors["Python"] },
        { name: "FastAPI", color: techBrandColors["FastAPI"] },
        { name: "Django", color: techBrandColors["Django"] },
        { name: "Flask", color: techBrandColors["Flask"] },
        { name: "Frappe", color: techBrandColors["Frappe"] },
        { name: "Node.js", color: techBrandColors["Node.js"] },
        { name: "Express.js", color: techBrandColors["Express.js"] },
      ],
    },
    {
      title: "DevOps & Cloud",
      gradient: "from-neon-blue to-neon-purple",
      skills: [
        { name: "Linux", color: techBrandColors["Linux"] },
        { name: "Bash", color: techBrandColors["Bash"] },
        { name: "Terraform", color: techBrandColors["Terraform"] },
        { name: "Docker", color: techBrandColors["Docker"] },
        { name: "Kubernetes", color: techBrandColors["Kubernetes"] },
        { name: "AWS", color: techBrandColors["AWS"] },
        { name: "AWS ECS", color: techBrandColors["AWS ECS"] },
        { name: "AWS Lambda", color: techBrandColors["AWS Lambda"] },
        { name: "nginx", color: techBrandColors["nginx"] },
        { name: "systemd", color: techBrandColors["systemd"] },
        { name: "Git", color: techBrandColors["Git"] },
        { name: "GitHub Actions", color: techBrandColors["GitHub Actions"] },
        { name: "Jenkins", color: techBrandColors["Jenkins"] },
      ],
    },
    {
      title: "AI & ML Infrastructure",
      gradient: "from-neon-cyan to-neon-blue",
      skills: [
        { name: "OpenAI", color: techBrandColors["OpenAI"] },
        { name: "Anthropic", color: techBrandColors["Anthropic"] },
        { name: "AWS Bedrock", color: techBrandColors["AWS Bedrock"] },
        { name: "Hugging Face", color: techBrandColors["Hugging Face"] },
        { name: "LangChain", color: techBrandColors["LangChain"] },
        { name: "Gemini", color: techBrandColors["Gemini"] },
        { name: "Groq", color: techBrandColors["Groq"] },
        { name: "RAG", color: techBrandColors["RAG"] },
        { name: "MCP", color: techBrandColors["MCP"] },
        { name: "Qdrant", color: techBrandColors["Qdrant"] },
        { name: "ChromaDB", color: techBrandColors["ChromaDB"] },
        { name: "FAISS", color: techBrandColors["FAISS"] },
        { name: "Dagster", color: techBrandColors["Dagster"] },
        { name: "Streamlit", color: techBrandColors["Streamlit"] },
      ],
    },
    {
      title: "Frontend & UI",
      gradient: "from-neon-purple to-neon-pink",
      skills: [
        { name: "TypeScript", color: techBrandColors["TypeScript"] },
        { name: "JavaScript", color: techBrandColors["JavaScript"] },
        { name: "React", color: techBrandColors["React"] },
        { name: "Next.js", color: techBrandColors["Next.js"] },
        { name: "Vue.js", color: techBrandColors["Vue.js"] },
        { name: "Vite", color: techBrandColors["Vite"] },
        { name: "Tailwind CSS", color: techBrandColors["Tailwind CSS"] },
        { name: "HTML", color: techBrandColors["HTML"] },
        { name: "CSS", color: techBrandColors["CSS"] },
      ],
    },
    {
      title: "Databases & Message Queues",
      gradient: "from-neon-green to-neon-cyan",
      skills: [
        { name: "PostgreSQL", color: techBrandColors["PostgreSQL"] },
        { name: "Redis", color: techBrandColors["Redis"] },
        { name: "RabbitMQ", color: techBrandColors["RabbitMQ"] },
        { name: "MongoDB", color: techBrandColors["MongoDB"] },
        { name: "MariaDB", color: techBrandColors["MariaDB"] },
        { name: "DynamoDB", color: techBrandColors["DynamoDB"] },
        { name: "SQLite", color: techBrandColors["SQLite"] },
      ],
    },
    {
      title: "Monitoring & Analytics",
      gradient: "from-neon-pink to-neon-purple",
      skills: [
        { name: "Datadog", color: techBrandColors["Datadog"] },
        { name: "Metabase", color: techBrandColors["Metabase"] },
        { name: "Grafana", color: techBrandColors["Grafana"] },
        { name: "Kibana", color: techBrandColors["Kibana"] },
        { name: "Prometheus", color: techBrandColors["Prometheus"] },
        { name: "PostHog", color: techBrandColors["PostHog"] },
      ],
    },
    {
      title: "Workflow Automation",
      gradient: "from-neon-pink to-neon-cyan",
      skills: [
        { name: "N8N", color: techBrandColors["N8N"] },
        { name: "Zapier", color: techBrandColors["Zapier"] },
        { name: "Relay.app", color: techBrandColors["Relay.app"] },
      ],
    },
    {
      title: "Development Tools",
      gradient: "from-neon-green to-neon-blue",
      skills: [
        { name: "Android Studio", color: techBrandColors["Android Studio"] },
        { name: "Xcode", color: techBrandColors["Xcode"] },
        { name: "Bitrise", color: techBrandColors["Bitrise"] },
        { name: "Jira", color: techBrandColors["Jira"] },
        { name: "Confluence", color: techBrandColors["Confluence"] },
        { name: "Appsmith", color: techBrandColors["Appsmith"] },
        { name: "Retool", color: techBrandColors["Retool"] },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  // Render icon for a skill
  const renderIcon = (skill: TechSkill) => {
    const IconComponent = techIconComponents[skill.name];
    const svgPath = techIconSvgPaths[skill.name];

    if (IconComponent) {
      return (
        <IconComponent
          className="w-7 h-7 transition-transform group-hover:scale-110"
          style={{ color: skill.color }}
        />
      );
    }

    if (svgPath) {
      return (
        <img
          src={svgPath}
          alt={skill.name}
          className="w-7 h-7 transition-transform group-hover:scale-110"
          style={{ filter: "none" }}
        />
      );
    }

    // Fallback to initials
    return (
      <div
        className="w-7 h-7 rounded flex items-center justify-center text-white font-bold text-xs"
        style={{ backgroundColor: skill.color }}
      >
        {skill.name.slice(0, 2).toUpperCase()}
      </div>
    );
  };

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                Tech Stack
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Technologies and tools I use to build scalable systems
            </p>
          </motion.div>

          {/* Skills Categories */}
          <div className="space-y-12">
            {categories.map((category) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="space-y-6"
              >
                <h3
                  className={`text-2xl font-semibold bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}
                >
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      variants={skillVariants}
                      whileHover={{ scale: 1.05, y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      className="group relative"
                    >
                      <div
                        className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl
                                   bg-white/5 dark:bg-white/5 backdrop-blur-sm
                                   border border-white/10 hover:border-white/20
                                   transition-all duration-300 cursor-default"
                        style={{
                          boxShadow: `0 0 0 1px ${skill.color}15`,
                        }}
                      >
                        {renderIcon(skill)}
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-200 whitespace-nowrap">
                          {skill.name}
                        </span>

                        {/* Hover glow effect */}
                        <div
                          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100
                                     transition-opacity duration-300 -z-10 blur-xl"
                          style={{
                            background: `radial-gradient(circle at center, ${skill.color}30, transparent 70%)`,
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
