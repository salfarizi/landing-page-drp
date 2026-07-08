import { motion } from "framer-motion";
import Container, { SectionWrapper } from "./ui/Container";
import { AnimatedCount } from "../hooks/useCountUp.jsx";
import { highlights } from "../data";

export default function Statistics() {
  return (
    <SectionWrapper id="highlights" bg="bg-primary">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-secondary">
            Capaian Kasus
          </p>
          <h2 className="font-heading mt-4 text-3xl font-semibold text-white md:text-4xl lg:text-5xl">
            Rekam Jejak Kami
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center"
            >
              <p className="font-heading text-5xl font-semibold text-secondary md:text-6xl">
                <AnimatedCount value={h.value} suffix={h.suffix} />
              </p>
              <p className="font-body mt-3 text-sm tracking-wide text-white/60">
                {h.label}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
