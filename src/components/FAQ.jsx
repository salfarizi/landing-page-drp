import { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Container, { SectionWrapper, SectionTitle } from "./ui/Container";
import { faqs } from "../data";

function AccordionItem({ question, answer, isOpen, toggle, id }) {
  const panelId = `faq-panel-${id}`;
  const buttonId = `faq-button-${id}`;

  return (
    <div className="group border-b border-white/10 transition-colors hover:border-secondary/30">
      <button
        id={buttonId}
        onClick={toggle}
        className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer md:py-8"
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <span className="font-heading text-lg font-medium text-white transition-colors group-hover:text-secondary md:text-xl">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-secondary/20"
        >
          <ChevronDown size={16} className="text-secondary" aria-hidden="true" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="font-body pb-8 leading-relaxed text-white/60 md:pr-16">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const baseId = useId();

  return (
    <SectionWrapper id="faq" bg="bg-primary">
      <Container>
        <SectionTitle
          label="FAQ"
          title="Pertanyaan Umum"
          description="Jawaban atas pertanyaan yang sering diajukan tentang layanan hukum kami."
          dark
        />

        <div className="mx-auto max-w-3xl">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              id={`${baseId}-${i}`}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
