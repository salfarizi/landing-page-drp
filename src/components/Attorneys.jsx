import { motion } from "framer-motion";
import { FaLinkedinIn } from "react-icons/fa";
import Container, { SectionWrapper, SectionTitle } from "./ui/Container";
import { attorneys } from "../data";

export default function Attorneys() {
  return (
    <SectionWrapper id="attorneys">
      <Container>
        <SectionTitle
          label="Tim Kami"
          title="Tim Pengacara"
          description="Tim pengacara berpengalaman yang berdedikasi memberikan solusi hukum terbaik."
        />

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {attorneys.map((attorney, i) => (
            <motion.article
              key={attorney.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-sm bg-primary">
                <img
                  src={attorney.image}
                  alt={`Potret ${attorney.name}, ${attorney.position}`}
                  className="h-[340px] w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-75"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 opacity-0 transition-all duration-500 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                  <a
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-secondary"
                    aria-label={`Profil LinkedIn ${attorney.name}`}
                    onClick={(e) => e.preventDefault()}
                  >
                    <FaLinkedinIn size={15} />
                  </a>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="font-heading text-xl font-semibold text-primary">
                  {attorney.name}
                </h3>
                <p className="font-body mt-1.5 text-sm font-medium text-secondary">
                  {attorney.position}
                </p>
                <p className="font-body mt-2 text-sm text-muted">
                  {attorney.expertise}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
