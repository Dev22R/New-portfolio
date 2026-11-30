import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectGalleryLightbox({
  isOpen,
  slides,
  activeIndex,
  projectTitle,
  onClose,
  onSelectIndex,
  returnFocusRef
}) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [zoomed, setZoomed] = useState(false);
  const pointerStartX = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    const returnTarget = returnFocusRef?.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setZoomed(false);
        onClose();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setZoomed(false);
        onSelectIndex((activeIndex - 1 + slides.length) % slides.length);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setZoomed(false);
        onSelectIndex((activeIndex + 1) % slides.length);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      returnTarget?.focus();
    };
  }, [isOpen, activeIndex, slides.length, onClose, onSelectIndex, returnFocusRef]);

  if (!isOpen || !slides.length) return null;

  const current = slides[activeIndex] || slides[0];

  const handlePointerDown = (e) => {
    if (zoomed) return;
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (zoomed || pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) > 48 && slides.length > 1) {
      if (delta < 0) {
        onSelectIndex((activeIndex + 1) % slides.length);
      } else {
        onSelectIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} fullscreen screenshot viewer`}
      className="fixed inset-0 z-[60] flex flex-col bg-black/92 backdrop-blur-md text-white pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
        <div className="min-w-0">
          <p className="text-sm font-semibold truncate">{projectTitle}</p>
          <p className="text-xs text-white/70 truncate">
            {activeIndex + 1} / {slides.length} — {current.alt}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? "Zoom out screenshot" : "Zoom in screenshot"}
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {zoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
          </button>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close fullscreen viewer"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div
        className="relative flex-1 flex items-center justify-center overflow-auto p-3 sm:p-6 select-none"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {slides.length > 1 && (
          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex - 1 + slides.length) % slides.length)}
            aria-label="Previous screenshot"
            className="absolute left-3 sm:left-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/60 border border-white/20 hover:bg-black/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setZoomed((z) => !z)}
          aria-label={zoomed ? "Reset zoom" : "Tap to zoom screenshot"}
          className={`relative flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg ${
            zoomed ? "cursor-zoom-out" : "cursor-zoom-in max-h-full max-w-full"
          }`}
        >
          <picture>
            {current.avifSrcSet && (
              <source type="image/avif" srcSet={current.avifSrcSet} sizes="95vw" />
            )}
            {current.srcSet && (
              <source type="image/webp" srcSet={current.srcSet} sizes="95vw" />
            )}
            <img
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              decoding="async"
              className={`rounded-lg shadow-2xl transition-transform duration-300 motion-reduce:transition-none ${
                zoomed
                  ? "scale-150 origin-center max-w-none max-h-[82vh]"
                  : "max-h-[78vh] max-w-[92vw] w-auto h-auto object-contain"
              }`}
            />
          </picture>
        </button>

        {slides.length > 1 && (
          <button
            type="button"
            onClick={() => onSelectIndex((activeIndex + 1) % slides.length)}
            aria-label="Next screenshot"
            className="absolute right-3 sm:right-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/60 border border-white/20 hover:bg-black/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
