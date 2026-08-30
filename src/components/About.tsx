import SectionHeader from "./SectionHeader";
import IconTile from "./IconTile";
import { Card, CardContent } from "./ui/card";
import { journey, keyAchievements, outsideOfWork } from "../lib/portfolio";

const About = () => {
  return (
    <section id="about" className="section-shell">
      <SectionHeader title="About Me" align="center" />

      <div className="space-y-5">
        <div className="grid gap-5 lg:grid-cols-2">
          <Card className="glass-card">
            <CardContent className="flex h-full flex-col p-5 sm:p-6">
              <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                My Journey
              </h3>
              <div className="mt-3 space-y-3 text-sm leading-6 text-muted-foreground">
                {journey.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-5 sm:p-6">
              <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                Key Achievements
              </h3>
              <ul className="mt-3 space-y-3">
                {keyAchievements.map((item) => (
                  <li
                    key={item.title}
                    className="flex gap-2.5 text-sm leading-6 text-muted-foreground"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <p className="min-w-0">
                      <span className="font-semibold text-foreground">
                        {item.title}:
                      </span>{" "}
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card className="glass-card">
          <CardContent className="p-5 sm:p-6">
            <div className="grid gap-4 xl:grid-cols-[13rem_minmax(0,1fr)] xl:items-center">
              <div>
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                  Outside of Work
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  When I'm not coding, I'm usually:
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {outsideOfWork.map((hobby) => (
                  <div
                    key={hobby.title}
                    className="flex gap-3 rounded-md border border-border bg-background/70 p-3"
                  >
                    <IconTile
                      icon={hobby.icon}
                      className="h-9 w-9"
                      iconClassName="h-4 w-4"
                    />
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {hobby.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                        {hobby.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default About;
