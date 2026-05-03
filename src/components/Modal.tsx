import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { Project } from "../lib/types";
import { getYouTubeId } from "../lib/utils";

interface ModalProps {
  selected: Project | null;
  onClose: () => void;
}

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "iframe",
  "video[controls]",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

const getFocusableElements = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>(focusableSelector)).filter(
    (element) =>
      !element.hasAttribute("disabled") && !element.getAttribute("aria-hidden"),
  );

const getFocusBoundaryElements = (container: HTMLElement) => {
  const focusableElements = getFocusableElements(container);
  const firstElement = focusableElements[0];
  const lastElement = focusableElements.at(-1);

  return firstElement && lastElement ? { firstElement, lastElement } : null;
};

const getFocusWrapTarget = (
  event: KeyboardEvent,
  firstElement: HTMLElement,
  lastElement: HTMLElement,
) => {
  const activeElement = document.activeElement;
  return event.shiftKey
    ? activeElement === firstElement
      ? lastElement
      : null
    : activeElement === lastElement
      ? firstElement
      : null;
};

const handleDialogTab = (event: KeyboardEvent, container: HTMLElement) => {
  const boundaryElements = getFocusBoundaryElements(container);

  if (!boundaryElements) {
    event.preventDefault();
    return;
  }

  const wrapTarget = getFocusWrapTarget(
    event,
    boundaryElements.firstElement,
    boundaryElements.lastElement,
  );
  if (!wrapTarget) return;

  event.preventDefault();
  wrapTarget.focus();
};

const LocalVideo = ({ project }: { project: Project }) => (
  <video
    src={project.link}
    controls
    autoPlay
    className="max-h-[82vh] w-full bg-black"
  />
);

const YouTubeVideo = ({ project }: { project: Project }) => (
  <iframe
    src={`https://www.youtube.com/embed/${getYouTubeId(project.link)}?autoplay=1`}
    title={project.title}
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
    className="aspect-video max-h-[82vh] w-full"
  />
);

const ImagePreview = ({ project }: { project: Project }) => (
  <img
    src={project.link}
    alt={project.title}
    className="max-h-[82vh] w-full object-contain"
  />
);

const videoRenderers = {
  local: LocalVideo,
  youtube: YouTubeVideo,
} as const;

const renderVideo = (project: Project) => {
  const VideoRenderer =
    videoRenderers[project.mediaFormat as keyof typeof videoRenderers];
  return VideoRenderer ? <VideoRenderer project={project} /> : null;
};

const mediaRenderers: Partial<
  Record<Project["mediaType"], (project: Project) => JSX.Element | null>
> = {
  video: renderVideo,
  gif: (project: Project) => <ImagePreview project={project} />,
  image: (project: Project) => <ImagePreview project={project} />,
};

const ModalMedia = ({ project }: { project: Project }) => {
  const renderMedia = mediaRenderers[project.mediaType];
  return renderMedia ? renderMedia(project) : null;
};

const Modal = ({ selected, onClose }: ModalProps) => {
  const backdropRef = useRef<HTMLDivElement>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "Tab") {
        const modalContent = modalContentRef.current;
        if (modalContent) handleDialogTab(event, modalContent);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
      previousFocus?.focus();
    };
  }, [selected, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {selected && (
        <motion.div
          ref={backdropRef}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-background/90 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(event) => {
            if (event.target === backdropRef.current) onClose();
          }}
        >
          <motion.div
            ref={modalContentRef}
            className="relative w-full max-w-5xl overflow-hidden rounded-lg border border-border bg-card shadow-2xl"
            initial={{ scale: 0.96, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 16 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Button
              ref={closeButtonRef}
              type="button"
              variant="outline"
              size="icon"
              className="absolute right-3 top-3 z-10 bg-background/80 backdrop-blur"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X />
            </Button>

            <ModalMedia project={selected} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default Modal;
