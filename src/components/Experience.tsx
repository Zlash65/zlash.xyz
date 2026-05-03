import { useState } from "react";
import { Calendar, ChevronDown, MapPin } from "lucide-react";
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
                  <button
                    type="button"
                    onClick={() => setExpandedIndex(expanded ? -1 : index)}
                    className="flex w-full flex-col gap-4 p-5 text-left transition-colors duration-200 hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none sm:p-6"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    id={buttonId}
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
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
                        <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                          {experience.company}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-primary sm:text-base">
                          {experience.role}
                        </p>
                      </div>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none",
                          expanded && "rotate-180 text-primary",
                        )}
                      />
                    </div>
                    <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
                      {experience.summary}
                    </p>
                  </button>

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
