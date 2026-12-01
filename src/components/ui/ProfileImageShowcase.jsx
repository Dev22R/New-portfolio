import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BadgeCheck, Expand, IdCard, User } from "lucide-react";

const SLIDE_VARIANTS = {
  enter: (direction) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
    scale: 0.96
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1
  },
  exit: (direction) => ({
    x: direction > 0 ? -120 : 120,
    opacity: 0,
    scale: 0.96
  })
};

export default function ProfileImageShowcase({
  photoUrl,
  photoAlt,
  idCardUrl,
  idCardAlt,
  name,
  role
}) {
  const slides = [
    {
      id: "profile",
      src: photoUrl,
      alt: photoAlt || `${name} — Profile Photo`,
      label: "Profile Photo",
      subtitle: role || "Full Stack Developer",
      icon: User,
      objectClass: "object-cover object-top"
    },
    {
      id: "id-card",
      src: idCardUrl,
      alt: idCardAlt || `${name} — Company ID Card`,
      label: "Company ID Card",
      subtitle: "Verified Employee Identity",
      icon: IdCard,
      objectClass: "object-cover object-center"
    }
  ].filter((item) => Boolean(item.src));

  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalState, setModalState] = useState({ index: 0, direction: 1 });

  // Auto-cycle between profile photo and company ID card (2s hold + ~0.9s slow transition)
  useEffect(() => {
    if (slides.length < 2 || isModalOpen) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 2900);

    return () => clearInterval(timer);
  }, [slides.length, isModalOpen]);

  // Modal keyboard navigation & body scroll lock
  useEffect(() => {
    if (!isModalOpen || typeof document === "undefined") return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsModalOpen(false);
      } else if (e.key === "ArrowRight" && slides.length > 1) {
        e.preventDefault();
        setModalState((prev) => ({
          index: (prev.index + 1) % slides.length,
          direction: 1
        }));
      } else if (e.key === "ArrowLeft" && slides.length > 1) {
        e.preventDefault();
        setModalState((prev) => ({
          index: (prev.index - 1 + slides.length) % slides.length,
          direction: -1
        }));
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const currentSlide = slides[activeIndex] || slides[0];
  const modalSlide = slides[modalState.index] || slides[0];
  const nextModalIndex = (modalState.index + 1) % slides.length;
  const nextModalSlide = slides[nextModalIndex];

  const openModal = () => {
    setModalState({ index: activeIndex, direction: 1 });
    setIsModalOpen(true);
  };

  const handleSlideNext = () => {
    if (slides.length < 2) return;
    setModalState((prev) => ({
      index: (prev.index + 1) % slides.length,
      direction: 1
    }));
  };

  const handleSelectSlide = (targetIndex) => {
    if (targetIndex === modalState.index) return;
    setModalState((prev) => ({
      index: targetIndex,
      direction: targetIndex > prev.index ? 1 : -1
    }));
  };

  const ActiveIcon = currentSlide.icon;
  const ModalIcon = modalSlide.icon;

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        aria-label={`View ${currentSlide.label} in detail`}
        className="group relative w-full aspect-[4/5] rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] overflow-hidden mb-5 block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        style={{ perspective: "1200px" }}
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={currentSlide.id}
            src={currentSlide.src}
            alt={currentSlide.alt}
            initial={{ opacity: 0, scale: 1.08, filter: "blur(10px)", rotateY: 10 }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)", rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.92, filter: "blur(10px)", rotateY: -10 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 w-full h-full ${currentSlide.objectClass}`}
          />
        </AnimatePresence>

        {/* Subtle gradient overlay for readable badges */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25 opacity-85 group-hover:opacity-95 transition-opacity duration-300"
          aria-hidden="true"
        />

        {/* Top badge */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-black/55 backdrop-blur-md text-white border border-white/15">
            <ActiveIcon className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
            <span>{currentSlide.label}</span>
          </span>

          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/55 backdrop-blur-md text-white border border-white/15 opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all">
            <Expand className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </div>

        {/* Bottom indicator & click hint */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-1.5">
            {slides.map((slide, idx) => (
              <span
                key={slide.id}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  idx === activeIndex ? "w-6 bg-white" : "w-1.5 bg-white/45"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-white/85 bg-black/45 backdrop-blur-sm px-2 py-0.5 rounded-md border border-white/10">
            Click to view
          </span>
        </div>
      </button>

      {/* Image Detail Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Profile & ID Card Image Detail"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-[var(--radius-lg)] bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[var(--accent-subtle)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent)] shrink-0">
                    <ModalIcon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] truncate">
                      {modalSlide.label}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] truncate flex items-center gap-1">
                      <BadgeCheck className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
                      <span>{modalSlide.subtitle}</span>
                    </p>
                  </div>
                </div>

                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)] shrink-0">
                  {modalState.index + 1} / {slides.length}
                </span>
              </div>

              {/* Image Stage with Slide Animation */}
              <div className="relative flex-1 min-h-[300px] sm:min-h-[420px] bg-[var(--bg-subtle)] flex items-center justify-center overflow-hidden p-4">
                <AnimatePresence mode="wait" custom={modalState.direction}>
                  <motion.img
                    key={modalSlide.id}
                    src={modalSlide.src}
                    alt={modalSlide.alt}
                    custom={modalState.direction}
                    variants={SLIDE_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="max-h-[58vh] w-auto max-w-full object-contain rounded-[var(--radius-md)] shadow-lg"
                  />
                </AnimatePresence>
              </div>

              {/* Dots + Slide & Back Controls at Bottom */}
              <div className="px-5 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col sm:flex-row items-center justify-between gap-3">
                {/* Back Button */}
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-transparent text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] font-medium text-sm transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </button>

                {/* Indicator Dots */}
                {slides.length > 1 && (
                  <div className="flex items-center gap-2" role="tablist" aria-label="Select image">
                    {slides.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === modalState.index}
                        aria-label={`Show ${slide.label}`}
                        onClick={() => handleSelectSlide(idx)}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          idx === modalState.index
                            ? "w-7 bg-[var(--accent)]"
                            : "w-2.5 bg-[var(--border-strong)]/40 hover:bg-[var(--border-strong)]/70"
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* Slide Button to switch between Profile Photo & ID Card */}
                {slides.length > 1 && (
                  <button
                    type="button"
                    onClick={handleSlideNext}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--radius-md)] bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] font-medium text-sm transition-colors shadow-sm cursor-pointer"
                  >
                    <span>Slide to {nextModalSlide.label}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
