import React from "react";
import { motion } from "framer-motion";
import { MapPin, ChevronDown } from "lucide-react";

// Animated gradient ring for profile photo
const GradientRing: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative">
      {/* Outer glow */}
      <div className="absolute -inset-8 bg-gradient-radial from-neon-purple/20 via-transparent to-transparent blur-2xl opacity-60" />

      {/* Rotating gradient border */}
      <div className="relative rounded-2xl p-[3px] overflow-hidden">
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: 'conic-gradient(from 0deg, #3b82f6, #8b5cf6, #ec4899, #f59e0b, #10b981, #06b6d4, #3b82f6)',
            animation: 'gradient-rotate 4s linear infinite',
          }}
        />
        <div className="relative rounded-[13px] overflow-hidden bg-space-900">
          {children}
        </div>
      </div>
    </div>
  );
};

const Hero: React.FC = () => {
  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Animation variants with refined timing
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const scaleVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  // Highlight cards with visual interest
  const highlightCards = [
    {
      emoji: "🚀",
      title: "YC Unicorn Impact",
      titleColor: "text-purple-400",
      description: "Scaled YC S17 Startup to Unicorn",
    },
    {
      emoji: "💰",
      title: "Transaction Volume",
      titleColor: "text-amber-400",
      description: "Systems processing ₹1B+ transactions",
    },
    {
      emoji: "📉",
      title: "Cost Optimization",
      titleColor: "text-emerald-400",
      description: "Saved $75K+/year in infra costs",
    },
    {
      emoji: "⚡",
      title: "Speed Optimization",
      titleColor: "text-cyan-400",
      description: "70% faster CI/CD pipelines",
    },
    {
      emoji: "🐳",
      title: "Container Optimization",
      titleColor: "text-blue-400",
      description: "70% smaller Docker images",
    },
    {
      emoji: "🏗️",
      title: "Terraform Modules",
      titleColor: "text-orange-400",
      description: "Published reusable IaC modules",
    },
    {
      emoji: "📦",
      title: "npm Package",
      titleColor: "text-red-400",
      description: "Published MCP server on npm",
    },
    {
      emoji: "🐍",
      title: "PyPI Package",
      titleColor: "text-yellow-400",
      description: "Published MCP server on PyPI",
    },
  ];


  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full flex flex-col items-center gap-16 lg:gap-12"
        >
          {/* Hero Header Section */}
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-16 w-full lg:w-3/4">
            {/* Profile Image with Gradient Ring */}
            <motion.div variants={scaleVariants} className="shrink-0">
              <GradientRing>
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-60 lg:h-60 group">
                  <img
                    src="/assets/images/profile.jpg"
                    alt="Zarrar Shaikh"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-space-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </GradientRing>
            </motion.div>

            {/* Intro Content */}
            <div className="flex-1 text-center lg:text-left space-y-6 lg:-mt-0">
              {/* Name */}
              <motion.div variants={itemVariants}>
                <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]">
                  <span className="gradient-text">Zarrar Shaikh</span>
                </h1>
              </motion.div>

              {/* Title */}
              <motion.div variants={itemVariants}>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium text-gray-300 tracking-tight">
                  Sr. DevOps, Backend & GenAI Engineer
                </h2>
              </motion.div>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0"
              >
                Building reliable cloud platforms, CI/CD automation, and infrastructure-as-code for fast-moving startups — with a focus on cost optimization, developer experience, and GenAI integrations.
              </motion.p>
            </div>
          </div>

          {/* Highlight Cards */}
          <motion.div variants={itemVariants} className="w-full">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3">
              {highlightCards.map((card) => (
                <motion.div
                  key={card.title}
                  className="glass-card hover-glow p-4 text-center group cursor-default"
                  whileHover={{ y: -3, scale: 1.02 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <div className="text-xl mb-2">{card.emoji}</div>
                  <div className={`font-semibold text-sm ${card.titleColor} mb-1`}>{card.title}</div>
                  <div className="text-xs text-gray-300 leading-snug">{card.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>


          {/* Status Badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            {/* Open to opportunities */}
            <div className="group flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 transition-all duration-300 hover:border-emerald-500/40 hover:bg-emerald-500/15">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
              </span>
              <span className="text-sm font-medium text-emerald-400">Open to opportunities</span>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400 transition-all duration-300 hover:border-white/20 hover:bg-white/8">
              <MapPin size={16} className="text-purple-400" />
              <span className="text-sm font-medium">Toronto · Remote</span>
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div variants={itemVariants}>
            <motion.button
              onClick={scrollToAbout}
              className="group relative px-8 py-4 rounded-2xl font-semibold text-white overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
                border: '1px solid rgba(139, 92, 246, 0.3)',
              }}
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 40px rgba(139, 92, 246, 0.3), 0 0 80px rgba(59, 130, 246, 0.2)',
              }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Shimmer effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 2s linear infinite',
                }}
              />
              <span className="relative flex items-center gap-3">
                <span>Explore My Work</span>
                <ChevronDown
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-y-1"
                />
              </span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-white/60"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
