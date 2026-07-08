import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <motion.a
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      href="https://wa.me/6281234567890"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-white shadow-lg shadow-secondary/25 transition-all hover:bg-secondary/90 hover:shadow-xl hover:shadow-secondary/30"
      aria-label="Hubungi via WhatsApp"
    >
      <FaWhatsapp size={24} aria-hidden="true" />
    </motion.a>
  );
}
