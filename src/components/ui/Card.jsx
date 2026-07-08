import { motion } from "framer-motion";

export default function Card({ children, className = "", hover = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={`group rounded-sm border border-border bg-white p-8 transition-all duration-300 ${hover ? "hover:shadow-lg hover:border-secondary/20" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
