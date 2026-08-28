import { useEffect, useState } from "react";
import { Github, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./ui/button";
import { profile, socialIconFor, type SocialKind } from "../lib/portfolio";
import { cn, scrollToSection } from "../lib/utils";

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

const trackedSectionIds = [
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "contact",
];

const socialLinks = profile.links.map((link) => ({
  ...link,
  icon: socialIconFor[link.kind as SocialKind] ?? Github,
}));

const SocialLinks = ({ className }: { className?: string }) => (
  <div className={className}>
    {socialLinks.map((social) => (
      <Button
        key={social.label}
        asChild
        variant="ghost"
        size="icon"
        className="h-9 w-9"
      >
        <a
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
        >
          <social.icon />
        </a>
      </Button>
    ))}
  </div>
);

const ThemeToggle = ({ darkMode, toggleDarkMode }: HeaderProps) => (
  <Button
    type="button"
    variant="outline"
    size="icon"
    className="h-9 w-9 bg-background/70"
    onClick={toggleDarkMode}
    aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
  >
    {darkMode ? <Sun /> : <Moon />}
  </Button>
);

const isScrollAtPageEnd = () =>
  window.innerHeight + window.scrollY >=
  document.documentElement.scrollHeight - 80;

const containsScrollPosition = (
  section: HTMLElement,
  scrollPosition: number,
) => {
  const start = section.offsetTop;
  const end = start + section.offsetHeight;
  return scrollPosition >= start && scrollPosition < end;
};

const getSectionAtScrollPosition = (scrollPosition: number) =>
  trackedSectionIds.find((id) => {
    const section = document.getElementById(id);
    return section ? containsScrollPosition(section, scrollPosition) : false;
  });

const getActiveSectionId = () =>
  isScrollAtPageEnd()
    ? "contact"
    : getSectionAtScrollPosition(window.scrollY + window.innerHeight / 3);

const Header = ({ darkMode, toggleDarkMode }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;

    const compute = () => {
      rafId = null;
      setScrolled(window.scrollY > 16);

      const nextActiveSection = getActiveSectionId();
      setActiveSection(nextActiveSection ?? "");
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="pointer-events-auto fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-4"
    >
      <div
        className={cn(
          "mx-auto flex h-14 max-w-7xl items-center justify-between rounded-lg border px-3 backdrop-blur-xl transition-colors duration-200 motion-reduce:transition-none sm:px-4",
          scrolled
            ? "border-border bg-background/88 shadow-sm"
            : "border-border/60 bg-background/62",
        )}
      >
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-mono text-sm font-semibold tracking-normal text-foreground sm:text-base"
          aria-label="Scroll to top"
        >
          <span className="text-muted-foreground">(</span>
          <span>zlash</span>
          <span className="text-primary">.space</span>
          <span className="text-muted-foreground">)</span>
        </button>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={cn(
                "relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                activeSection === item.id
                  ? "text-primary"
                  : "text-muted-foreground",
              )}
            >
              {item.label}
              <span
                className={cn(
                  "absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary transition-opacity duration-200 motion-reduce:transition-none",
                  activeSection === item.id ? "opacity-100" : "opacity-0",
                )}
              />
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-1 lg:flex">
          <SocialLinks className="flex items-center gap-1" />
          <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-9 w-9 bg-background/70"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-7xl rounded-lg border border-border bg-background/96 p-3 shadow-lg backdrop-blur-xl lg:hidden"
          >
            <nav className="grid gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    "rounded-md px-3 py-2 text-left text-sm font-medium transition-colors duration-200 hover:bg-accent hover:text-accent-foreground motion-reduce:transition-none",
                    activeSection === item.id
                      ? "bg-accent text-primary"
                      : "text-muted-foreground",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <SocialLinks className="mt-3 flex items-center gap-1 border-t border-border pt-3" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
