import { motion } from "framer-motion";
import Container from "./ui/Container";
import Button from "./ui/Button";
import { AnimatedCount } from "../hooks/useCountUp.jsx";
import { stats } from "../data";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
        <img
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80"
          alt="Gedung pengadilan dengan arsitektur megah"
          className="h-full w-full scale-125 translate-x-[8%] object-cover"
          loading="eager"
        />
      </div>

      <Container className="relative z-20 w-full py-40 md:py-48">
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className=""
        >
          <h1 className="font-heading mt-5 text-4xl font-semibold leading-tight tracking-tight text-balance text-white md:text-6xl lg:text-7xl xl:text-8xl">
            Kantor Hukum Terpercaya{" "}
            <span className="text-secondary">untuk Individu & Bisnis</span>
          </h1>
          <p className="font-body mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            Memberikan solusi hukum strategis dengan integritas,
            profesionalisme, dan pengalaman puluhan tahun.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button
              variant="secondary"
              href="#contact"
              className="!border-secondary !text-secondary hover:!bg-secondary hover:!text-primary"
            >
              Konsultasi Gratis
            </Button>
            <Button variant="hero-secondary" href="#about">
              Pelajari Lebih Lanjut
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-24 grid grid-cols-2 gap-8 border-t border-white/10 pt-10 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-3xl font-semibold text-white md:text-4xl">
                <AnimatedCount value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="font-body mt-2 text-sm text-white/60">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
