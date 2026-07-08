import { motion } from "framer-motion";

export default function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-[1344px] px-6 md:px-12 lg:px-16 ${className}`}>
      {children}
    </div>
  );
}

export function SectionWrapper({ children, className = "", id, bg = "" }) {
  return (
    <section id={id} className={`relative py-24 md:py-32 lg:py-40 ${bg} ${className}`}>
      {children}
    </section>
  );
}

export function SectionTitle({ label, title, description, align = "center", dark = false, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className={`mb-16 md:mb-20 lg:mb-24 ${align === "center" ? "mx-auto max-w-3xl text-center" : "text-left"} ${className}`}
    >
      <span className="font-body inline-block text-xs font-medium uppercase tracking-[0.2em] text-secondary">
        {label}
      </span>
      <h2 className={`font-heading mt-4 text-4xl font-semibold leading-tight tracking-tight text-balance md:text-5xl lg:text-6xl ${
        dark ? "text-white" : "text-primary"
      }`}>
        {title}
      </h2>
      {description && (
        <p className={`font-body mt-6 text-base leading-relaxed md:text-lg ${
          dark ? "text-white/60" : "text-muted"
        }`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
