import { forwardRef } from "react";
import { motion } from "framer-motion";

const Tag = motion.create("span");

const variants = {
  primary:
    "bg-primary text-white hover:bg-primary/90 px-8 py-4",
  secondary:
    "border border-primary text-primary hover:bg-primary hover:text-white px-8 py-4",
  ghost:
    "text-primary hover:text-secondary px-0 py-0",
  "hero-secondary":
    "border border-white/30 text-white hover:bg-white/10 px-8 py-4",
};

const Button = forwardRef(function Button(
  { children, variant = "primary", href, className = "", ...props },
  ref
) {
  const base =
    "inline-flex items-center justify-center gap-2 font-body text-sm font-medium tracking-widest uppercase transition-all duration-300 cursor-pointer";

  const content = (
    <Tag
      ref={ref}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`${base} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );

  if (href) {
    return <a href={href}>{content}</a>;
  }

  return content;
});

export default Button;
