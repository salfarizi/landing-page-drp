import { motion } from "framer-motion";
import Container, { SectionWrapper, SectionTitle } from "./ui/Container";
import { whyChooseUs } from "../data";

export default function WhyChooseUs() {
  return (
    <SectionWrapper id="why-choose-us" bg="bg-white">
      <Container>
        <SectionTitle
          label="Mengapa Kami"
          title="Mengapa Memilih Kami"
          description="Kami membedakan diri melalui komitmen terhadap kualitas, integritas, dan hasil yang terukur."
        />

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <span className="font-heading text-8xl font-bold leading-none text-secondary/30 select-none" aria-hidden="true">
                {item.number}
              </span>
              <div className="mt-4 h-px w-10 bg-secondary/40" aria-hidden="true" />
              <h3 className="font-heading mt-6 text-xl font-semibold text-primary">
                {item.title}
              </h3>
              <p className="font-body mt-3 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
