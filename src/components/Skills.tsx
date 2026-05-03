import SectionHeader from "./SectionHeader";
import TechBadge from "./TechBadge";
import { Card, CardContent } from "./ui/card";
import { skillCategories } from "../lib/portfolio";

const Skills = () => {
  return (
    <section id="skills" className="section-shell">
      <SectionHeader title="Skills" align="center" />

      <div className="flex flex-wrap justify-center gap-5">
        {skillCategories.map((category) => (
          <Card
            key={category.title}
            className="glass-card w-full lg:w-[calc(50%-0.625rem)]"
          >
            <CardContent className="p-5">
              <h3 className="text-center font-display text-xl font-semibold tracking-tight text-foreground">
                {category.title}
              </h3>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {category.skills.map((skill) => (
                  <TechBadge key={skill} name={skill} />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Skills;
