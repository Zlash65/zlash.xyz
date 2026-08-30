import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import MetricCard from "./MetricCard";
import { heroMetrics, profile } from "../lib/portfolio";
import { scrollToSection } from "../lib/utils";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-auto container relative z-10 mx-auto max-w-7xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <motion.div
              variants={itemVariants}
              className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-lg border border-white/10 bg-neutral-950 shadow-2xl lg:mx-0 lg:max-w-none"
            >
              <picture className="block h-full w-full">
                <source
                  type="image/avif"
                  srcSet="/assets/images/profile-512.avif 512w, /assets/images/profile-1024.avif 1024w"
                  sizes="(min-width: 1344px) 477px, (min-width: 1024px) calc(40vw - 61px), (min-width: 448px) 384px, calc(100vw - 64px)"
                />
                <img
                  src="/assets/images/profile.jpg"
                  srcSet="/assets/images/profile-512.jpg 512w, /assets/images/profile.jpg 1024w"
                  sizes="(min-width: 1344px) 477px, (min-width: 1024px) calc(40vw - 61px), (min-width: 448px) 384px, calc(100vw - 64px)"
                  width={1024}
                  height={1024}
                  loading="eager"
                  fetchPriority="high"
                  alt={profile.name}
                  className="block h-full w-full object-cover brightness-90 saturate-50"
                />
              </picture>
            </motion.div>

            <div>
              <motion.div variants={itemVariants}>
                <Badge
                  variant="muted"
                  className="mb-6 gap-2 border-primary/20 bg-primary/[0.08] px-3 py-1.5 text-primary"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  {profile.availability}
                </Badge>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-5">
                <div className="space-y-3">
                  <h1 className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                    {profile.name}
                  </h1>
                  <h2 className="max-w-3xl text-2xl font-semibold leading-tight text-primary sm:text-3xl">
                    {profile.titlePrefix}{" "}
                    <a
                      href={profile.company.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${profile.company.name} (opens in a new tab)`}
                      className="rounded-sm underline decoration-primary/50 decoration-2 underline-offset-4 transition-colors duration-200 hover:text-primary/80 hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
                    >
                      {profile.company.name}
                    </a>
                  </h2>
                  <p className="text-lg font-medium leading-snug text-primary sm:text-xl">
                    {profile.secondaryTitle}
                  </p>
                </div>

                <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                  {profile.summary}
                </p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <Button size="lg" onClick={() => scrollToSection("experience")}>
                  View experience
                  <ArrowRight />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection("contact")}
                >
                  Get in touch
                </Button>
              </motion.div>
            </div>
          </div>

          <motion.div
            variants={itemVariants}
            className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {heroMetrics.map((metric) => (
              <MetricCard key={metric.label} {...metric} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
