import { AlertCircle, PlayCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { MediaVideo } from "@/types/business";

type VideoPlayerProps = {
  video?: MediaVideo;
  className?: string;
  videoClassName?: string;
  autoLoad?: boolean;
  showLoadButton?: boolean;
};

type NetworkConnection = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: "change", listener: () => void) => void;
  removeEventListener?: (type: "change", listener: () => void) => void;
};

export function VideoPlayer({
  video,
  className,
  videoClassName,
  autoLoad = true,
  showLoadButton = false,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [shouldAvoidAutoplay, setShouldAvoidAutoplay] = useState(false);
  const shouldAutoplay =
    Boolean(video?.autoplay) && !prefersReducedMotion && !shouldAvoidAutoplay;
  const [canLoad, setCanLoad] = useState(autoLoad || shouldAutoplay);
  const [hasError, setHasError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () =>
      setPrefersReducedMotion(mediaQuery.matches);
    updateMotionPreference();

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", updateMotionPreference);
      return () =>
        mediaQuery.removeEventListener("change", updateMotionPreference);
    }

    return undefined;
  }, []);

  useEffect(() => {
    const connection = (
      navigator as Navigator & { connection?: NetworkConnection }
    ).connection;
    if (!connection) {
      setShouldAvoidAutoplay(false);
      return;
    }

    const updateConnectionPreference = () => {
      const saveData = Boolean(connection.saveData);
      const slowConnection =
        connection.effectiveType === "slow-2g" ||
        connection.effectiveType === "2g";
      setShouldAvoidAutoplay(saveData || slowConnection);
    };

    updateConnectionPreference();

    if (typeof connection.addEventListener === "function") {
      connection.addEventListener("change", updateConnectionPreference);
      return () =>
        connection.removeEventListener?.("change", updateConnectionPreference);
    }

    return undefined;
  }, []);

  useEffect(() => {
    setCanLoad(autoLoad || shouldAutoplay);
    setHasError(false);
  }, [autoLoad, shouldAutoplay, video?.url]);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          setIsVisible(false);
          element.pause();
          return;
        }

        setIsVisible(true);

        if (shouldAutoplay && canLoad) {
          element.muted = true;
          void element.play().catch(() => undefined);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [canLoad, shouldAutoplay]);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || !shouldAutoplay || !canLoad || !isVisible) {
      return;
    }

    element.muted = true;
    void element.play().catch(() => undefined);
  }, [canLoad, isVisible, shouldAutoplay, video?.url]);

  if (!video?.url) {
    return (
      <div
        className={cn(
          "flex aspect-[4/5] items-center justify-center rounded-card border border-dashed border-border bg-surface/70 p-6 text-center",
          className,
        )}
      >
        <div>
          <AlertCircle
            className="mx-auto h-6 w-6 text-muted-foreground"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-medium text-foreground">
            Video unavailable
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-card border border-border bg-surface",
        className,
      )}
    >
      {!canLoad &&
      (showLoadButton ||
        Boolean(video.posterImage) ||
        Boolean(video.autoplay)) ? (
        <button
          type="button"
          onClick={() => setCanLoad(true)}
          className="group relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-placeholder"
          aria-label={`Play ${video.title || video.accessibilityLabel}`}
        >
          {video.posterImage ? (
            <img
              src={video.posterImage}
              alt={video.posterAlt || video.accessibilityLabel}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : null}
          <div
            className="absolute inset-0 bg-foreground/16"
            aria-hidden="true"
          />
          <span className="relative inline-flex items-center gap-2 rounded-none bg-surface/94 px-4 py-2 text-sm font-semibold text-foreground shadow-card">
            <PlayCircle className="h-4 w-4" aria-hidden="true" />
            Play video
          </span>
        </button>
      ) : (
        <video
          ref={videoRef}
          autoPlay={shouldAutoplay}
          controls
          playsInline
          muted={shouldAutoplay}
          loop={Boolean(video.loop)}
          preload={shouldAutoplay ? "metadata" : "none"}
          poster={video.posterImage}
          aria-label={video.accessibilityLabel}
          className={cn(
            "aspect-[4/5] w-full bg-foreground object-cover",
            videoClassName,
          )}
          onCanPlay={() => {
            if (!shouldAutoplay || !isVisible) {
              return;
            }

            const element = videoRef.current;
            if (!element) {
              return;
            }

            element.muted = true;
            void element.play().catch(() => undefined);
          }}
          onError={() => setHasError(true)}
        >
          {canLoad ? (
            <source src={video.url} type={video.mimeType || "video/mp4"} />
          ) : null}
        </video>
      )}

      {hasError ? (
        <div className="absolute inset-0 flex items-center justify-center bg-surface/92 p-6 text-center">
          <div>
            <AlertCircle
              className="mx-auto h-6 w-6 text-muted-foreground"
              aria-hidden="true"
            />
            <p className="mt-3 text-sm font-medium text-foreground">
              This video could not be loaded.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
