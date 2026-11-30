import React from "react";
import { motion } from "framer-motion";

/**
 * Page Section wrapper with consistent vertical spacing and subtle scroll-reveal.
 */
export default function Section({
  children,
  className = "",
  id,
  animate = true,
  ...props
}) {
  if (!animate) {
    return (
      <section id={id} className={`py-12 sm:py-16 lg:py-20 ${className}`} {...props}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={`py-12 sm:py-16 lg:py-20 ${className}`}
      {...props}
    >
      {children}
    </motion.section>
  );
}
