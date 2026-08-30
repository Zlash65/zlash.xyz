import { useState } from "react";
import { Calendar, ChevronDown, ExternalLink, MapPin } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { Card, CardContent } from "./ui/card";
import { experiences } from "../lib/portfolio";
import { cn } from "../lib/utils";

const Experience = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);

  return (
    <section id="experience" className="section-shell">
      <SectionHeader title="Experience" align="center" />

      <div className="relative mx-auto max-w-5xl">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-border to-transparent md:block" />

        <div className="space-y-4">
          {experiences.map((experience, index) => {
            const expanded = expandedIndex === index;
            const buttonId = `experience-trigger-${index}`;
            const panelId = `experience-panel-${index}`;
            return (
              <Card
                key={`${experience.company}-${experience.period}`}
                className="glass-card md:ml-10"
              >
                <CardContent className="p-0">
                  <div className="relative flex w-full flex-col gap-4 p-5 text-left transition-colors duration-200 hover:bg-accent/50 motion-reduce:transition-none sm:p-6">
                    <button
                      type="button"
                      onClick={() => setExpandedIndex(expanded ? -1 : index)}
                      className="absolute inset-0 z-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      aria-label={`${expanded ? "Collapse" : "Expand"} ${experience.company} experience`}
                      id={buttonId}
                    />

                    <div className="pointer-events-none relative z-10 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {experience.location}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {experience.period}
                          </span>
                        </div>
                        {experience.logoSrc && experience.website ? (
                          <a
                            href={experience.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group pointer-events-auto inline-flex max-w-full items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                          >
                            <img
                              src={experience.logoSrc}
                              alt=""
                              aria-hidden="true"
                              className="h-11 w-11 shrink-0"
                            />
                            <div className="min-w-0">
                              <h3 className="flex items-center gap-1.5 font-display text-xl font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary motion-reduce:transition-none">
                                {experience.company}
                                <ExternalLink
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                              </h3>
                              <span className="mt-1 block text-sm font-semibold text-primary sm:text-base">
                                {experience.role}
                              </span>
                            </div>
                            <span className="sr-only">
                              {" "}
                              (opens in a new tab)
                            </span>
                          </a>
                        ) : (
                          <>
                            <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                              {experience.company}
                            </h3>
                            <p className="mt-1 text-sm font-semibold text-primary sm:text-base">
                              {experience.role}
                            </p>
                          </>
                        )}
                      </div>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none",
                          expanded && "rotate-180 text-primary",
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="pointer-events-none relative z-10 max-w-4xl text-sm leading-6 text-muted-foreground sm:text-base">
                      {experience.summary}
                    </p>
                  </div>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!expanded}
                    className={cn(
                      "grid transition-all duration-300 ease-out motion-reduce:transition-none",
                      expanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-border p-5 sm:p-6">
                        <ul className="grid gap-3">
                          {experience.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex gap-3 text-sm leading-6 text-muted-foreground"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
