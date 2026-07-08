import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Container, { SectionWrapper, SectionTitle } from "./ui/Container";
import { testimonials } from "../data";

function Stars({ count }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} dari 5 bintang`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-secondary text-secondary" aria-hidden="true" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <SectionWrapper id="testimonials" bg="bg-white">
      <Container>
        <SectionTitle
          label="Testimonial"
          title="Kata Klien Kami"
          description="Kepercayaan dan kepuasan klien adalah tolak ukur keberhasilan kami."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-sm border border-border bg-background p-10 transition-all duration-300 hover:shadow-lg hover:border-secondary/20"
            >
              <span className="font-heading absolute right-8 top-6 text-7xl font-semibold leading-none text-secondary/10 select-none" aria-hidden="true">
                &ldquo;
              </span>
              <Stars count={t.rating} />
              <p className="font-body mt-6 leading-relaxed text-muted">
                &ldquo;{t.text}&rdquo;
              </p>
              <footer className="mt-8 border-t border-border pt-6">
                <cite className="not-italic">
                  <p className="font-heading text-base font-semibold text-primary">
                    {t.name}
                  </p>
                  <p className="font-body mt-1 text-sm text-muted">{t.title}</p>
                </cite>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
