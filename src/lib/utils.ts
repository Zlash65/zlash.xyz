import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Project, type MediaType } from "./types";

export const PROJECT_PLACEHOLDER = "/assets/images/placeholder.svg";

const PROJECT_CARD_IMAGE_ROOT = "/assets/images/project-cards";

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

export const getYouTubeId = (url: string): string => {
  const match = url.match(/(?:youtube\.com.*[?&]v=|youtu\.be\/)([\w-]{11})/);
  return match ? match[1] : "";
};

const getYouTubeThumbnail = (p: Project): string | null => {
  const id = getYouTubeId(p.link);
  return id ? `https://img.youtube.com/vi/${id}/mqdefault.jpg` : null;
};

const getGeneratedThumbnail = (p: Project): string | null =>
  p.mediaType === "video" && p.mediaFormat === "youtube"
    ? getYouTubeThumbnail(p)
    : null;

export const getThumbnail = (p: Project): string => {
  if (p.thumbnail) return p.thumbnail;
  return getGeneratedThumbnail(p) ?? PROJECT_PLACEHOLDER;
};

export const getProjectCardThumbnail = (p: Project) => {
  if (!p.cardThumbnail) {
    return { src: getThumbnail(p) };
  }

  const base = `${PROJECT_CARD_IMAGE_ROOT}/${p.cardThumbnail}`;
  return {
    src: `${base}-1200.png`,
    avifSrcSet: `${base}-640.avif 640w, ${base}-1200.avif 1200w`,
  };
};

export const scrollToSection = (id: string) => {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const inlineMediaFormats: Partial<Record<MediaType, Set<string>>> = {
  video: new Set(["youtube", "local"]),
  gif: new Set(["local"]),
  image: new Set(["local"]),
};

export const isInlineMedia = ({ mediaType, mediaFormat }: Project): boolean => {
  return inlineMediaFormats[mediaType]?.has(mediaFormat) ?? false;
};
