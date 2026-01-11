import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import {
  SiNpm,
  SiPypi,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiFastapi,
} from "react-icons/si";

interface DocLink {
  name: string;
  url: string;
}

interface PackageInfo {
  name: string;
  displayName: string;
  description: string;
  type: "npm" | "pypi";
  packageUrl: string;
  githubUrl: string;
  blogUrl?: string;
  techStack: { name: string; icon: React.ReactNode; color: string }[];
  features: string[];
  docs: DocLink[];
}

const PublishedPackages: React.FC = () => {
  const packages: PackageInfo[] = [
    {
      name: "@zlash65/postgresql-ssh-mcp",
      displayName: "PostgreSQL SSH MCP Server",
      description:
        "Secure PostgreSQL access with built-in SSH tunneling, plus a remote-friendly Streamable HTTP transport. Production-ready with full deployment docs.",
      type: "npm",
      packageUrl: "https://www.npmjs.com/package/@zlash65/postgresql-ssh-mcp",
      githubUrl: "https://github.com/Zlash65/postgresql-ssh-mcp",
      blogUrl:
        "https://dev.to/zlash65/postgresql-mcp-server-with-built-in-ssh-tunneling-2geb",
      techStack: [
        {
          name: "TypeScript",
          icon: <SiTypescript className="w-4 h-4" />,
          color: "#3178C6",
        },
        {
          name: "Node.js",
          icon: <SiNodedotjs className="w-4 h-4" />,
          color: "#339933",
        },
        {
          name: "PostgreSQL",
          icon: <SiPostgresql className="w-4 h-4" />,
          color: "#336791",
        },
      ],
      features: [
        "PostgreSQL",
        "SSH Tunnel",
        "MCP",
        "Auth0",
        "Execute Query",
        "Query Tools",
        "Schema Tools",
        "Admin Tools",
        "Claude",
        "ChatGPT",
      ],
      docs: [
        { name: "Linux + systemd + nginx + SSL", url: "https://github.com/Zlash65/postgresql-ssh-mcp/blob/main/docs/server-setup.md" },
        { name: "Streamable HTTP Transport", url: "https://github.com/Zlash65/postgresql-ssh-mcp/blob/main/docs/streamable-http.md" },
        { name: "STDIO Transport", url: "https://github.com/Zlash65/postgresql-ssh-mcp/blob/main/docs/stdio-setup.md" },
        { name: "ChatGPT Setup", url: "https://github.com/Zlash65/postgresql-ssh-mcp/blob/main/docs/chatgpt-setup.md" },
      ],
    },
    {
      name: "amazon-bedrock-knowledge-base-mcp",
      displayName: "Amazon Bedrock KB MCP",
      description:
        "Query Amazon Bedrock Knowledge Bases with filtering, schema discovery, and reranking support. Built with FastMCP for optimal performance.",
      type: "pypi",
      packageUrl:
        "https://pypi.org/project/amazon-bedrock-knowledge-base-mcp/",
      githubUrl: "https://github.com/Zlash65/amazon-bedrock-knowledge-base-mcp",
      techStack: [
        {
          name: "Python",
          icon: <SiPython className="w-4 h-4" />,
          color: "#3776AB",
        },
        {
          name: "FastAPI",
          icon: <SiFastapi className="w-4 h-4" />,
          color: "#009688",
        },
        {
          name: "AWS Bedrock",
          icon: (
            <img
              src="/assets/skill-icons/bedrock-dark.svg"
              alt="AWS Bedrock"
              className="w-4 h-4"
            />
          ),
          color: "#FF9900",
        },
      ],
      features: [
        "Bedrock KB",
        "FastMCP",
        "Auth0",
        "Claude",
        "ChatGPT",
        "Schema Discovery",
        "Implicit Filtering",
        "Explicit Filtering",
        "Reranking",
      ],
      docs: [
        { name: "Linux + systemd + nginx + SSL", url: "https://github.com/Zlash65/amazon-bedrock-knowledge-base-mcp/blob/main/docs/server-setup.md" },
        { name: "Streamable HTTP Transport", url: "https://github.com/Zlash65/amazon-bedrock-knowledge-base-mcp/blob/main/docs/streamable-http.md" },
        { name: "STDIO Transport", url: "https://github.com/Zlash65/amazon-bedrock-knowledge-base-mcp/blob/main/docs/stdio-setup.md" },
        { name: "ChatGPT Setup", url: "https://github.com/Zlash65/amazon-bedrock-knowledge-base-mcp/blob/main/docs/chatgpt-setup.md" },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="packages" className="py-20 px-4 bg-black/20 dark:bg-black/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                Published Packages
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              Production-ready MCP servers published on npm and PyPI with
              comprehensive deployment documentation
            </p>
          </motion.div>

          {/* Package Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {packages.map((pkg) => (
              <motion.div
                key={pkg.name}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div
                  className="h-full p-6 rounded-2xl bg-white/5 dark:bg-white/5 backdrop-blur-md
                             border border-white/10 hover:border-white/20 transition-all duration-300"
                >
                  {/* Package Type Badge & Dynamic Version Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {pkg.type === "npm" ? (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#CB3837]/10 border border-[#CB3837]/30">
                          <SiNpm className="w-5 h-5 text-[#CB3837]" />
                          <span className="text-xs font-semibold text-[#CB3837]">
                            npm
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#3775A9]/10 border border-[#3775A9]/30">
                          <SiPypi className="w-5 h-5 text-[#3775A9]" />
                          <span className="text-xs font-semibold text-[#3775A9]">
                            PyPI
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Dynamic shields.io badges */}
                    <div className="flex items-center gap-2">
                      {pkg.type === "npm" ? (
                        <>
                          <img
                            src={`https://img.shields.io/npm/v/${encodeURIComponent(pkg.name)}?color=667eea&label=&logo=npm&logoColor=white&style=flat-square`}
                            alt="npm version"
                            className="h-5"
                          />
                          <img
                            src={`https://img.shields.io/npm/dm/${encodeURIComponent(pkg.name)}?color=764ba2&label=&style=flat-square`}
                            alt="npm downloads"
                            className="h-5"
                          />
                        </>
                      ) : (
                        <>
                          <img
                            src={`https://img.shields.io/pypi/v/${pkg.name}?color=667eea&label=&logo=pypi&logoColor=white&style=flat-square`}
                            alt="PyPI version"
                            className="h-5"
                          />
                          <img
                            src={`https://img.shields.io/pypi/dm/${pkg.name}?color=764ba2&label=&style=flat-square`}
                            alt="PyPI downloads"
                            className="h-5"
                          />
                        </>
                      )}
                    </div>
                  </div>

                  {/* Package Name */}
                  <h3 className="text-xl font-bold text-white mb-2">
                    {pkg.displayName}
                  </h3>

                  {/* Package ID */}
                  <code className="text-xs text-neon-cyan font-mono bg-neon-cyan/10 px-2 py-1 rounded">
                    {pkg.name}
                  </code>

                  {/* Description */}
                  <p className="text-gray-300 text-sm mt-4 leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {pkg.techStack.map((tech) => (
                      <div
                        key={tech.name}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium"
                        style={{
                          backgroundColor: `${tech.color}15`,
                          color: tech.color,
                          border: `1px solid ${tech.color}30`,
                        }}
                      >
                        {tech.icon}
                        {tech.name}
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {pkg.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-0.5 text-xs rounded-full bg-white/10 text-gray-200 border border-white/20"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Documentation Links */}
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-xs text-gray-400 mb-2">Documentation</p>
                    <div className="flex flex-wrap gap-2">
                      {pkg.docs.map((doc) => (
                        <a
                          key={doc.name}
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md
                                   bg-neon-purple/40 text-gray-200 border border-neon-purple/30
                                   hover:bg-neon-purple/50 transition-colors"
                        >
                          {doc.name}
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Action Links */}
                  <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/10">
                    <a
                      href={pkg.packageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg
                               bg-gradient-to-r from-neon-purple to-neon-pink
                               text-white text-sm font-medium
                               hover:opacity-90 transition-opacity"
                    >
                      {pkg.type === "npm" ? (
                        <SiNpm className="w-4 h-4" />
                      ) : (
                        <SiPypi className="w-4 h-4" />
                      )}
                      View Package
                    </a>
                    <a
                      href={pkg.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg
                               bg-white/10 border border-white/20
                               text-white text-sm font-medium
                               hover:bg-white/20 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                    {pkg.blogUrl && (
                      <a
                        href={pkg.blogUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg
                                 bg-white/10 border border-white/20
                                 text-white text-sm font-medium
                                 hover:bg-white/20 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Blog
                      </a>
                    )}
                  </div>

                  {/* Hover glow effect */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                               transition-opacity duration-500 -z-10 blur-2xl"
                    style={{
                      background:
                        pkg.type === "npm"
                          ? "radial-gradient(circle at center, rgba(203, 56, 55, 0.15), transparent 70%)"
                          : "radial-gradient(circle at center, rgba(55, 117, 169, 0.15), transparent 70%)",
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PublishedPackages;
