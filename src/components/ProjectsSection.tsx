import { useCallback, useMemo, useState } from "react";
import { ExternalLink, Github, PackageCheck } from "lucide-react";
import { SiNpm, SiPypi } from "react-icons/si";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";
import Modal from "./Modal";
import TechBadge from "./TechBadge";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { projects } from "../lib/data";
import { publishedPackages } from "../lib/portfolio";
import { Project } from "../lib/types";
import { isInlineMedia } from "../lib/utils";

const PackageCard = ({ pkg }: { pkg: (typeof publishedPackages)[number] }) => {
  const PackageIcon = pkg.type === "npm" ? SiNpm : SiPypi;

  return (
    <Card className="glass-card flex h-full flex-col overflow-hidden transition-colors duration-200 hover:border-primary/35 motion-reduce:transition-none">
      <CardHeader className="pb-4">
        <div className="mb-4 flex items-start justify-between gap-3">
          <Badge variant="muted" className="gap-2 uppercase">
            <PackageIcon className="h-4 w-4" />
            {pkg.type}
          </Badge>
          <Badge variant="outline" className="bg-primary/[0.08] text-primary">
            {pkg.proof}
          </Badge>
        </div>
        <CardTitle className="text-xl">{pkg.displayName}</CardTitle>
        <code className="mt-2 block break-words rounded-md bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
          {pkg.name}
        </code>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <p className="text-sm leading-6 text-muted-foreground">
          {pkg.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {pkg.tech.map((tech) => (
            <TechBadge key={tech} name={tech} compact />
          ))}
        </div>

        <div className="mt-5 grid gap-2">
          {pkg.docs.map((doc) => (
            <Button
              key={doc.href}
              asChild
              variant="outline"
              size="sm"
              className="justify-start"
            >
              <a href={doc.href} target="_blank" rel="noopener noreferrer">
                <ExternalLink />
                {doc.label}
              </a>
            </Button>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Button asChild size="sm">
            <a href={pkg.packageUrl} target="_blank" rel="noopener noreferrer">
              <PackageCheck />
              Package
            </a>
          </Button>
          <Button asChild size="sm" variant="outline">
            <a href={pkg.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github />
              GitHub
            </a>
          </Button>
          {pkg.blogUrl && (
            <Button asChild size="sm" variant="outline">
              <a href={pkg.blogUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink />
                Blog
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

const ProjectsSection = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  const groupedProjects = useMemo(() => {
    const visible = projects.filter(
      (project) => !project.isPackage && !project.hidden,
    );
    const nonBlog = visible.filter((project) => project.mediaType !== "blog");
    return {
      ai: nonBlog.filter((project) => project.categories.includes("AI | ML")),
      web: nonBlog.filter((project) =>
        project.categories.includes("Web Development"),
      ),
      integrations: nonBlog.filter((project) =>
        project.categories.includes("Integration"),
      ),
      hackathons: nonBlog.filter((project) =>
        project.categories.includes("Hackathon"),
      ),
      motion: nonBlog.filter((project) =>
        project.categories.includes("Motion Design"),
      ),
      writing: visible.filter((project) => project.mediaType === "blog"),
    };
  }, []);

  const handleProjectClick = (project: Project) => {
    if (isInlineMedia(project)) {
      setSelected(project);
      return;
    }
    window.open(project.link, "_blank", "noopener,noreferrer");
  };

  const handleClose = useCallback(() => setSelected(null), []);

  const projectTabs = [
    { value: "ai", label: "AI / ML", items: groupedProjects.ai },
    { value: "web", label: "Web", items: groupedProjects.web },
    {
      value: "integrations",
      label: "Integrations",
      items: groupedProjects.integrations,
    },
    {
      value: "hackathons",
      label: "Hackathons",
      items: groupedProjects.hackathons,
    },
    { value: "motion", label: "Motion Design", items: groupedProjects.motion },
    { value: "writing", label: "Writing", items: groupedProjects.writing },
  ] as const;

  return (
    <section id="projects" className="section-shell">
      <SectionHeader title="Projects" align="center" />

      <Tabs defaultValue="packages" className="mx-auto max-w-7xl">
        <div className="flex justify-center overflow-x-auto pb-2">
          <TabsList
            aria-label="Project categories"
            className="h-auto flex-wrap gap-1"
          >
            <TabsTrigger value="packages">Packages</TabsTrigger>
            {projectTabs.map(({ value, label }) => (
              <TabsTrigger key={value} value={value}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="packages" className="mt-8">
          <div className="flex flex-wrap justify-center gap-6">
            {publishedPackages.map((pkg) => (
              <div key={pkg.name} className="w-full lg:w-[calc(50%-0.75rem)]">
                <PackageCard pkg={pkg} />
              </div>
            ))}
          </div>
        </TabsContent>

        {projectTabs.map(({ value, items }) => (
          <TabsContent key={value} value={value} className="mt-8">
            <div className="flex flex-wrap justify-center gap-6">
              {items.map((project) => (
                <div
                  key={`${project.title}-${project.link}`}
                  className="w-full md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1rem)]"
                >
                  <ProjectCard
                    project={project}
                    onClick={() => handleProjectClick(project)}
                  />
                </div>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <Modal selected={selected} onClose={handleClose} />
    </section>
  );
};

export default ProjectsSection;
