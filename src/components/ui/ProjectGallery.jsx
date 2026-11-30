import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Lock,
  Maximize2,
  Monitor,
  Smartphone
} from "lucide-react";
import galleryManifest from "../../generated/gallery-manifest.json";
import ProjectGalleryLightbox from "./ProjectGalleryLightbox";

function DeviceFrame({ orientation, title, children }) {
  if (orientation === "mobile") {
    return (
      <div className="relative mx-auto h-full max-h-full aspect-[9/17] rounded-[1.4rem] border-[3px] border-[var(--border-strong)]/40 bg-[var(--bg-surface)] p-1.5 shadow-[var(--shadow-card)] flex flex-col overflow-hidden">
        <div className="mx-auto mb-1 h-1 w-10 rounded-full bg-[var(--border-strong)]/30 shrink-0" />
        <div className="relative flex-1 overflow-hidden rounded-[0.95rem] bg-[var(--bg-subtle)]">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] flex flex-col overflow-hidden">
      <div className="flex items-center gap-1.5 px-3 py-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 shrink-0">
        <span className="w-2 h-2 rounded-full bg-rose-400/80" aria-hidden="true" />
        <span className="w-2 h-2 rounded-full bg-amber-400/80" aria-hidden="true" />
        <span className="w-2 h-2 rounded-full bg-emerald-400/80" aria-hidden="true" />
        <span className="ml-2 text-[10px] font-mono text-[var(--text-muted)] truncate">
          {title}
        </span>
      </div>
      <div className="relative flex-1 overflow-hidden bg-[var(--bg-subtle)]/40">{children}</div>
    </div>
  );
}

function SlideImage({ slide, isFirst, isActive, onError }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Soft blurred backdrop */}
      {slide.blurDataUrl && (
        <img
          src={slide.blurDataUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-30 pointer-events-none select-none"
        />
      )}
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-[var(--bg-subtle)]/60"
        />
      )}
      <picture className="relative z-10 w-full h-full flex items-center justify-center">
        {slide.avifSrcSet && (
          <source
            type="image/avif"
            srcSet={slide.avifSrcSet}
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 70vw, 800px"
          />
        )}
        {slide.srcSet && (
          <source
            type="image/webp"
            srcSet={slide.srcSet}
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 70vw, 800px"
          />
        )}
        <img
          src={slide.src}
          alt={slide.alt}
          width={slide.width}
          height={slide.height}
          loading={isFirst ? "eager" : "lazy"}
          fetchPriority={isFirst ? "high" : undefined}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => onError(slide.id)}
          className={`w-full h-full object-contain transition-opacity duration-300 motion-reduce:transition-none ${
            loaded || isActive ? "opacity-100" : "opacity-0"
          }`}
        />
      </picture>
    </div>
  );
}

export default function ProjectGallery({
  project,
  compact = false,
  showThumbnails = true
}) {
  const manifestEntry = galleryManifest[project.id];
  const rawSlides = useMemo(() => {
    const all = manifestEntry?.slides || [];
    if (project.loginOnly) {
      const allowed = new Set(project.allowedImages || []);
      return all.filter((s) => allowed.has(s.fileName));
    }
    return all;
  }, [manifestEntry, project.loginOnly, project.allowedImages]);

  const [failedIds, setFailedIds] = useState(() => new Set());
  const availableSlides = useMemo(
    () => rawSlides.filter((s) => !failedIds.has(s.id)),
    [rawSlides, failedIds]
  );

  const desktopSlides = useMemo(
    () => availableSlides.filter((s) => s.orientation !== "mobile"),
    [availableSlides]
  );
  const mobileSlides = useMemo(
    () => availableSlides.filter((s) => s.orientation === "mobile"),
    [availableSlides]
  );

  const hasBothModes = desktopSlides.length > 0 && mobileSlides.length > 0;
  const [deviceMode, setDeviceMode] = useState(() =>
    desktopSlides.length > 0 ? "desktop" : "mobile"
  );

  const effectiveDeviceMode =
    deviceMode === "desktop" && desktopSlides.length === 0 && mobileSlides.length > 0
      ? "mobile"
      : deviceMode === "mobile" && mobileSlides.length === 0 && desktopSlides.length > 0
        ? "desktop"
        : deviceMode;

  const activeSlides = useMemo(() => {
    if (hasBothModes) {
      return effectiveDeviceMode === "mobile" ? mobileSlides : desktopSlides;
    }
    return availableSlides;
  }, [hasBothModes, effectiveDeviceMode, mobileSlides, desktopSlides, availableSlides]);

  const [rawActiveIndex, setActiveIndex] = useState(0);
  const activeIndex = activeSlides.length
    ? Math.min(rawActiveIndex, activeSlides.length - 1)
    : 0;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const triggerRef = useRef(null);
  const pointerStartX = useRef(null);

  const goTo = useCallback(
    (nextIdx) => {
      if (!activeSlides.length) return;
      const bounded = ((nextIdx % activeSlides.length) + activeSlides.length) % activeSlides.length;
      setActiveIndex(bounded);
      const target = activeSlides[bounded];
      if (target) {
        setAnnouncement(`Slide ${bounded + 1} of ${activeSlides.length}: ${target.alt}`);
      }
    },
    [activeSlides]
  );

  // Preload next slide when idle
  useEffect(() => {
    if (activeSlides.length <= 1 || typeof window === "undefined") return undefined;
    const nextSlide = activeSlides[(activeIndex + 1) % activeSlides.length];
    if (!nextSlide?.src) return undefined;

    const preload = () => {
      const img = new window.Image();
      img.src = nextSlide.src;
    };

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(preload);
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(preload, 250);
    return () => window.clearTimeout(timer);
  }, [activeIndex, activeSlides]);

  const handleImageError = useCallback((slideId) => {
    setFailedIds((prev) => {
      if (prev.has(slideId)) return prev;
      const next = new Set(prev);
      next.add(slideId);
      return next;
    });
  }, []);

  const handleKeyDown = (e) => {
    if (!activeSlides.length) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(activeIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(activeIndex + 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(activeSlides.length - 1);
    }
  };

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null || activeSlides.length <= 1) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 40) {
      goTo(delta < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  // Placeholder when project has 0 images or all images failed
  if (rawSlides.length === 0 || activeSlides.length === 0) {
    const allFailed = rawSlides.length > 0 && activeSlides.length === 0;
    return (
      <div
        className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 aspect-[16/10] flex flex-col items-center justify-center gap-3 p-5 text-center"
        aria-label={`${project.title} preview placeholder`}
      >
        <ImageOff className="w-7 h-7 text-[var(--text-muted)]" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-display text-base font-semibold text-[var(--text-primary)]">
            {project.title}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            {allFailed
              ? "Screenshots could not be loaded."
              : "Screenshots coming soon."}
          </p>
        </div>
        {Array.isArray(project.technologies) && project.technologies.length > 0 && (
          <div className="flex flex-wrap justify-center gap-1.5 max-w-md">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-full text-[11px] font-mono border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${project.title} screenshot gallery`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="group/gallery focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[var(--radius-lg)]"
    >
      {/* Top Toolbar: Login-only label + Desktop/Mobile toggle + Counter */}
      {(project.loginOnly || hasBothModes || activeSlides.length > 1) && (
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2 min-w-0">
            {project.loginOnly && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]">
                <Lock className="w-3 h-3 text-[var(--accent)] shrink-0" aria-hidden="true" />
                <span>Login screen only — dashboard hidden for client privacy</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {hasBothModes && (
              <div
                role="group"
                aria-label="Screenshot device view"
                className="inline-flex items-center p-0.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]"
              >
                <button
                  type="button"
                  onClick={() => {
                    setDeviceMode("desktop");
                    setActiveIndex(0);
                  }}
                  aria-pressed={effectiveDeviceMode === "desktop"}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    effectiveDeviceMode === "desktop"
                      ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeviceMode("mobile");
                    setActiveIndex(0);
                  }}
                  aria-pressed={effectiveDeviceMode === "mobile"}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    effectiveDeviceMode === "mobile"
                      ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Mobile</span>
                </button>
              </div>
            )}

            <span
              className="font-mono text-xs text-[var(--text-muted)] tabular-nums px-2 py-0.5 rounded-md bg-[var(--bg-subtle)]/70 border border-[var(--border-subtle)]"
              aria-hidden="true"
            >
              {activeIndex + 1} / {activeSlides.length}
            </span>
          </div>
        </div>
      )}

      {/* Main Viewport */}
      <div
        className={`relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-subtle)] via-[var(--bg-surface)] to-[var(--accent-subtle)] select-none ${
          compact ? "aspect-[16/10] p-2 sm:p-3" : "aspect-[16/10] p-3 sm:p-5"
        }`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <div
          className="flex h-full w-full transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {activeSlides.map((slide, idx) => (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${idx + 1} of ${activeSlides.length}`}
              aria-hidden={idx !== activeIndex}
              className="w-full h-full shrink-0 flex items-center justify-center"
            >
              <DeviceFrame orientation={slide.orientation} title={project.title}>
                <button
                  ref={idx === activeIndex ? triggerRef : undefined}
                  type="button"
                  tabIndex={idx === activeIndex ? 0 : -1}
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Open fullscreen preview: ${slide.alt}`}
                  className="relative w-full h-full block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <SlideImage
                    slide={slide}
                    isFirst={idx === 0}
                    isActive={idx === activeIndex}
                    onError={handleImageError}
                  />
                  <span className="absolute bottom-2 right-2 z-20 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-black/65 text-white opacity-90 sm:opacity-0 sm:group-hover/gallery:opacity-100 transition-opacity">
                    <Maximize2 className="w-3 h-3" aria-hidden="true" />
                    <span className="hidden sm:inline">Expand</span>
                  </span>
                </button>
              </DeviceFrame>
            </div>
          ))}
        </div>

        {/* Prev / Next Arrows */}
        {activeSlides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous slide"
              className="hidden sm:inline-flex items-center justify-center absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 text-[var(--text-primary)] shadow-md hover:bg-[var(--bg-surface)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next slide"
              className="hidden sm:inline-flex items-center justify-center absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 text-[var(--text-primary)] shadow-md hover:bg-[var(--bg-surface)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Dot Indicators + Mobile Arrow Controls */}
      {activeSlides.length > 1 && (
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous slide"
            className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <div
            className="flex items-center justify-center gap-1.5 flex-wrap mx-auto"
            role="tablist"
            aria-label="Choose a slide"
          >
            {activeSlides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Go to slide ${idx + 1} of ${activeSlides.length}`}
                  onClick={() => goTo(idx)}
                  className="inline-flex items-center justify-center min-w-[24px] min-h-[28px] px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                      isCurrent
                        ? "w-5 bg-[var(--accent)]"
                        : "w-2 bg-[var(--border-strong)]/35 hover:bg-[var(--border-strong)]/60"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next slide"
            className="sm:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Desktop Thumbnail Strip */}
      {showThumbnails && activeSlides.length > 1 && (
        <div
          className="hidden md:flex items-center gap-2 mt-3 overflow-x-auto pb-1"
          aria-label="Screenshot thumbnails"
        >
          {activeSlides.map((slide, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Select thumbnail ${idx + 1}: ${slide.alt}`}
                className={`relative shrink-0 w-20 h-12 rounded-md overflow-hidden border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  isCurrent
                    ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/35 opacity-100"
                    : "border-[var(--border-subtle)] opacity-65 hover:opacity-100"
                }`}
              >
                <img
                  src={slide.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Live region for screen readers */}
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <ProjectGalleryLightbox
        isOpen={lightboxOpen}
        slides={activeSlides}
        activeIndex={activeIndex}
        projectTitle={project.title}
        onClose={() => setLightboxOpen(false)}
        onSelectIndex={goTo}
        returnFocusRef={triggerRef}
      />
    </section>
  );
}
