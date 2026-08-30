import { Mail, MapPin, type LucideIcon } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { profile, socialIconFor, type SocialKind } from "../lib/portfolio";
import { cn } from "../lib/utils";

interface ContactItem {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

const contactTileClass = (isInteractive: boolean) =>
  cn(
    "group flex min-h-16 items-center gap-3 rounded-md border border-border bg-background/70 px-3 py-3",
    isInteractive &&
      "transition-colors hover:border-primary/40 hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  );

const ContactTile = ({
  icon: Icon,
  label,
  value,
  href,
  external = false,
}: ContactItem) => {
  const content = (
    <>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-primary/15 bg-primary/[0.08] text-primary transition-colors group-hover:border-primary/30 group-hover:bg-primary/15">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold leading-5 text-foreground [overflow-wrap:anywhere]">
          {value}
        </span>
      </span>
    </>
  );

  if (!href) {
    return (
      <div className={contactTileClass(false)} title={value}>
        {content}
      </div>
    );
  }

  return (
    <a
      aria-label={`${label}: ${value}${external ? " (opens in a new tab)" : ""}`}
      className={contactTileClass(true)}
      href={href}
      rel={external ? "noopener noreferrer" : undefined}
      target={external ? "_blank" : undefined}
      title={value}
    >
      {content}
    </a>
  );
};

const SocialLinks = () => (
  <div className="flex flex-wrap justify-center gap-2 border-t border-border/70 pt-4">
    {profile.links
      .filter((link) => link.kind !== "linkedin")
      .map((link) => {
        const Icon = socialIconFor[link.kind as SocialKind];

        return (
          <Button
            key={link.label}
            asChild
            size="icon"
            variant="outline"
            className="size-9 rounded-md bg-background/70"
          >
            <a
              aria-label={`${link.label} (opens in a new tab)`}
              href={link.href}
              rel="noopener noreferrer"
              target="_blank"
              title={link.label}
            >
              <Icon />
            </a>
          </Button>
        );
      })}
  </div>
);

const Contact = () => {
  const linkedin = profile.links.find((link) => link.kind === "linkedin");
  const tiles: ContactItem[] = [
    { icon: MapPin, label: "Location", value: profile.location },
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    ...(linkedin
      ? [
          {
            icon: socialIconFor.linkedin,
            label: linkedin.label,
            value: linkedin.href
              .replace(/^https?:\/\/(?:www\.)?/, "")
              .replace(/\/$/, ""),
            href: linkedin.href,
            external: true,
          },
        ]
      : []),
  ];

  return (
    <section id="contact" className="section-shell pb-12 sm:pb-16">
      <SectionHeader title="Get in touch" align="center" />

      <Card className="glass-card overflow-hidden">
        <CardContent className="space-y-4 p-4 sm:p-5 lg:p-6">
          <div className="grid gap-3 md:grid-cols-3">
            {tiles.map((tile) => (
              <ContactTile key={`${tile.label}-${tile.value}`} {...tile} />
            ))}
          </div>
          <SocialLinks />
        </CardContent>
      </Card>
    </section>
  );
};

export default Contact;
