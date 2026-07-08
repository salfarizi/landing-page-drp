import { motion } from "framer-motion";
import { Scale, Award, Users, Building } from "lucide-react";
import Container, { SectionWrapper, SectionTitle } from "./ui/Container";

const values = [
  { icon: Scale, title: "Integritas", desc: "Komitmen pada kejujuran dan etika dalam setiap kasus" },
  { icon: Award, title: "Keunggulan", desc: "Standar tertinggi dalam pelayanan hukum" },
  { icon: Users, title: "Kolaborasi", desc: "Bekerja sama untuk hasil terbaik" },
  { icon: Building, title: "Profesionalisme", desc: "Dedikasi penuh pada profesi dan klien" },
];

export default function About() {
  return (
    <SectionWrapper id="about" bg="bg-white">
      <Container>
        <div className="grid items-start gap-16 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1447968954315-3f0c44f7313c?w=800&q=80"
                alt="Suasana kantor hukum dengan koleksi buku hukum"
                className="h-[520px] w-full object-cover md:h-[640px]"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-6"
          >
            <SectionTitle
              label="Tentang Kami"
              title="Tradisi Keunggulan Hukum"
              align="left"
              className="!mb-6 md:!mb-8"
            />
            <div className="max-w-xl">
              <p className="font-body text-base leading-relaxed text-muted md:text-lg">
                Didirikan pada tahun 1990, Kantor Hukum kami telah menjadi salah
                satu firma hukum terkemuka di Indonesia. Dengan pengalaman lebih
                dari tiga dekade, kami telah membantu ribuan klien — dari individu
                hingga perusahaan multinasional.
              </p>
              <p className="font-body mt-6 text-base leading-relaxed text-muted md:text-lg">
                Misi kami adalah memberikan solusi hukum yang strategis, efisien,
                dan berorientasi pada hasil. Visi kami adalah menjadi mitra hukum
                terpercaya yang mendukung pertumbuhan dan perlindungan hukum klien
                di era global.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-primary-50">
                      <Icon size={18} className="text-secondary" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-body text-sm font-semibold text-primary">
                        {v.title}
                      </p>
                      <p className="font-body mt-1 text-sm text-muted">{v.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-border pt-8">
              {[
                { label: "Tahun Berdiri", value: "1990" },
                { label: "Klien Ditangani", value: "5,000+" },
                { label: "Pengacara", value: "25+" },
              ].map((d) => (
                <div key={d.label}>
                  <p className="font-heading text-2xl font-semibold text-primary">
                    {d.value}
                  </p>
                  <p className="font-body mt-1 text-xs text-muted">{d.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
