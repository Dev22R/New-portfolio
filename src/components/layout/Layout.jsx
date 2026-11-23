import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ResumeModal from "../ui/ResumeModal";
import ScrollToTop from "../common/ScrollToTop";

export default function Layout() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col selection:bg-[var(--selection-bg)] selection:text-[var(--selection-text)] relative overflow-x-hidden font-sans">
      {/* Scroll restoration to top on every route change */}
      <ScrollToTop />

      {/* Shared Persistent Sticky Navbar */}
      <Navbar onOpenResume={() => setResumeModalOpen(true)} />

      {/* Smooth Page Transition Outlet */}
      <main className="flex-1 w-full overflow-x-hidden bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="w-full"
          >
            <Outlet context={{ onOpenResume: () => setResumeModalOpen(true) }} />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Shared Persistent Footer */}
      <Footer />

      {/* Shared Resume Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
