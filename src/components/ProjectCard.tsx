import { useState } from "react";
import { ExternalLink, Github, Play } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Project } from "../lib/types";
import { getProjectCardThumbnail, PROJECT_PLACEHOLDER } from "../lib/utils";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

const ACTION_LABELS: Partial<Record<Project["mediaType"], string>> = {
  blog: "Read",
  website: "Open",
  video: "Watch",
  code: "Code",
};

const PROJECT_CARD_IMAGE_SIZES =
  "(min-width: 1280px) 400px, (min-width: 768px) calc(50vw - 3rem), calc(100vw - 2rem)";

const actionLabel = (project: Project) =>
  ACTION_LABELS[project.mediaType] ?? "View";

const ProjectActionIcon = ({ project }: { project: Project }) =>
  project.mediaType === "video" ? <Play /> : <ExternalLink />;

const ProjectTags = ({ tags }: { tags?: string[] }) => {
  const visibleTags = tags?.slice(0, 5) ?? [];
  if (visibleTags.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {visibleTags.map((tag) => (
        <Badge key={tag} variant="outline" className="bg-background/50">
          {tag}
        </Badge>
      ))}
    </div>
  );
};

const ProjectLinks = ({ project }: { project: Project }) => (
  <>
    {project.github && (
      <Button asChild size="sm" variant="outline">
        <a href={project.github} target="_blank" rel="noopener noreferrer">
          <Github />
          GitHub
        </a>
      </Button>
    )}

    {project.source && (
      <Button asChild size="sm" variant="outline">
        <a href={project.source} target="_blank" rel="noopener noreferrer">
          <ExternalLink />
          Source
        </a>
      </Button>
    )}
  </>
);

const ProjectCard = ({ project, onClick }: ProjectCardProps) => {
  const [thumbnailFailed, setThumbnailFailed] = useState(false);
  const thumbnail = thumbnailFailed
    ? { src: PROJECT_PLACEHOLDER }
    : getProjectCardThumbnail(project);

  return (
    <Card className="glass-card group relative h-full overflow-hidden transition-colors duration-200 hover:border-primary/35 motion-reduce:transition-none">
      <CardContent className="flex h-full flex-col p-0">
        <div className="relative aspect-[16/10] overflow-hidden bg-muted">
          <picture className="block h-full w-full">
            {thumbnail.avifSrcSet && (
              <source
                type="image/avif"
                srcSet={thumbnail.avifSrcSet}
                sizes={PROJECT_CARD_IMAGE_SIZES}
              />
            )}
            <img
              src={thumbnail.src}
              alt={project.title}
              width="1200"
              height="750"
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              onError={
                thumbnailFailed ? undefined : () => setThumbnailFailed(true)
              }
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent opacity-80" />
          <div className="absolute left-3 top-3">
            <Badge variant="muted" className="bg-background/85 backdrop-blur">
              {project.mediaType}
            </Badge>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-xl font-semibold leading-tight tracking-tight text-foreground">
            <button
              type="button"
              onClick={onClick}
              className="rounded-md text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {project.title}
            </button>
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
            {project.description}
          </p>

          <ProjectTags tags={project.tags} />

          <div className="relative z-10 mt-auto flex flex-wrap gap-2 pt-5">
            <Button type="button" size="sm" onClick={onClick}>
              <ProjectActionIcon project={project} />
              {actionLabel(project)}
            </Button>

            <ProjectLinks project={project} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
