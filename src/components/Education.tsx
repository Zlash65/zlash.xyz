import { Award, GraduationCap } from "lucide-react";
import SectionHeader from "./SectionHeader";
import IconTile from "./IconTile";
import { Card, CardContent } from "./ui/card";
import { achievements, education } from "../lib/portfolio";

const Education = () => {
  return (
    <section id="education" className="section-shell">
      <SectionHeader title="Education" align="center" />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <div className="grid gap-4">
          {education.map((item) => (
            <Card key={item.degree} className="glass-card">
              <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-3">
                  <IconTile icon={GraduationCap} />
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-primary">
                      {item.institution}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {item.credential}
                    </p>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-mono text-sm font-semibold text-foreground">
                    {item.year}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="glass-card">
          <CardContent className="p-5">
            <div className="mb-5 flex items-center gap-3">
              <IconTile icon={Award} />
              <h3 className="font-display text-xl font-semibold tracking-tight">
                Achievements
              </h3>
            </div>
            <ul className="space-y-3">
              {achievements.map((achievement) => (
                <li
                  key={achievement}
                  className="flex gap-3 text-sm leading-6 text-muted-foreground"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Education;
