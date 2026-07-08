import { useState, useId } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Container, { SectionWrapper, SectionTitle } from "./ui/Container";

const contactInfo = [
  { icon: MapPin, label: "Kantor Pusat", value: "Jl. Sudirman No. 123, Jakarta Pusat 10220" },
  { icon: Phone, label: "Telepon", value: "+62 21 1234 5678" },
  { icon: Mail, label: "Email", value: "info@kantorhukum.com" },
  { icon: Clock, label: "Jam Operasional", value: "Senin - Jumat, 09:00 - 18:00 WIB" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const formId = useId();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Halo, saya ${form.name} (${form.email} - ${form.phone}). ${form.message}`
    );
    window.open(`https://wa.me/6281234567890?text=${msg}`, "_blank");
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <SectionWrapper id="contact" bg="bg-background">
      <Container>
        <SectionTitle
          label="Kontak"
          title="Hubungi Kami"
          description="Hubungi kami untuk konsultasi hukum gratis. Tim kami siap membantu Anda."
        />

        <div className="grid gap-16 lg:grid-cols-2">
          <motion.form
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6"
            aria-label="Formulir kontak"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor={`${formId}-name`} className="font-body block text-sm font-medium text-primary">
                  Nama Lengkap <span className="text-secondary" aria-hidden="true">*</span>
                </label>
                <input
                  id={`${formId}-name`}
                  name="name"
                  type="text"
                  required
                  aria-required="true"
                  value={form.name}
                  onChange={handleChange}
                  className="font-body mt-2 w-full border border-border bg-white px-5 py-3.5 text-sm text-primary outline-none transition-all focus:border-secondary focus:shadow-sm placeholder:text-muted/50"
                  placeholder="Nama Lengkap"
                />
              </div>
              <div>
                <label htmlFor={`${formId}-email`} className="font-body block text-sm font-medium text-primary">
                  Email <span className="text-secondary" aria-hidden="true">*</span>
                </label>
                <input
                  id={`${formId}-email`}
                  name="email"
                  type="email"
                  required
                  aria-required="true"
                  value={form.email}
                  onChange={handleChange}
                  className="font-body mt-2 w-full border border-border bg-white px-5 py-3.5 text-sm text-primary outline-none transition-all focus:border-secondary focus:shadow-sm placeholder:text-muted/50"
                  placeholder="email@anda.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor={`${formId}-phone`} className="font-body block text-sm font-medium text-primary">
                No. Telepon <span className="text-secondary" aria-hidden="true">*</span>
              </label>
              <input
                id={`${formId}-phone`}
                name="phone"
                type="tel"
                required
                aria-required="true"
                value={form.phone}
                onChange={handleChange}
                className="font-body mt-2 w-full border border-border bg-white px-5 py-3.5 text-sm text-primary outline-none transition-all focus:border-secondary focus:shadow-sm placeholder:text-muted/50"
                placeholder="+62 812 3456 7890"
              />
            </div>
            <div>
              <label htmlFor={`${formId}-message`} className="font-body block text-sm font-medium text-primary">
                Pesan <span className="text-secondary" aria-hidden="true">*</span>
              </label>
              <textarea
                id={`${formId}-message`}
                name="message"
                required
                aria-required="true"
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="font-body mt-2 w-full resize-none border border-border bg-white px-5 py-3.5 text-sm text-primary outline-none transition-all focus:border-secondary focus:shadow-sm placeholder:text-muted/50"
                placeholder="Deskripsikan kebutuhan hukum Anda..."
              />
            </div>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-3 bg-primary px-10 py-4 font-body text-sm font-medium uppercase tracking-widest text-white transition-all hover:bg-primary/90"
            >
              <Send size={16} aria-hidden="true" />
              Kirim Pesan
            </button>
            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-body text-sm text-primary"
              >
                Terima kasih! Pesan Anda akan dikirim melalui WhatsApp.
              </motion.p>
            )}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div className="space-y-6">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-primary-50">
                      <Icon size={19} className="text-secondary" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-body text-sm font-medium text-primary">
                        {item.label}
                      </p>
                      <p className="font-body mt-1 text-sm text-muted">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-3 border border-secondary px-8 py-4 text-sm font-medium uppercase tracking-widest text-primary transition-all hover:bg-secondary hover:text-white"
            >
              <FaWhatsapp size={20} aria-hidden="true" />
              Hubungi via WhatsApp
            </a>

            <div className="overflow-hidden rounded-sm border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0!2d106.8!3d-6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMDAuMCJTIDEwNsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sid!4v1"
                width="100%"
                height="260"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Kantor Hukum di Jakarta Pusat"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
