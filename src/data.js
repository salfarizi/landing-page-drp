import {
  Scale,
  Gavel,
  Shield,
  Heart,
  Building,
  Briefcase,
  Lightbulb,
  Landmark,
} from "lucide-react";

export const navLinks = [
  { label: "Beranda", href: "#hero" },
  { label: "Tentang", href: "#about" },
  { label: "Bidang Hukum", href: "#practice-areas" },
  { label: "Tim Kami", href: "#attorneys" },
  { label: "Testimonial", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const practiceAreas = [
  {
    icon: Building,
    title: "Hukum Perusahaan",
    description:
      "Pendirian badan usaha, merger & akuisisi, kontrak dagang, dan kepatuhan regulasi perusahaan.",
  },
  {
    icon: Scale,
    title: "Litigasi Perdata",
    description:
      "Sengketa kontrak, wanprestasi, gugatan perdata, dan penyelesaian sengketa bisnis.",
  },
  {
    icon: Shield,
    title: "Hukum Pidana",
    description:
      "Pembelaan pidana, konsultasi kasus pidana, dan pendampingan hukum di seluruh tahap peradilan.",
  },
  {
    icon: Heart,
    title: "Hukum Keluarga",
    description:
      "Perceraian, hak asuh anak, pembagian harta gono-gini, dan waris.",
  },
  {
    icon: Landmark,
    title: "Hukum Properti",
    description:
      "Transaksi jual-beli properti, sertifikasi tanah, sengketa kepemilikan, dan kontrak sewa.",
  },
  {
    icon: Briefcase,
    title: "Hukum Ketenagakerjaan",
    description:
      "Hubungan industrial, PHK, pesangon, perjanjian kerja, dan penyelesaian perselisihan tenaga kerja.",
  },
  {
    icon: Lightbulb,
    title: "Hukum Kekayaan Intelektual",
    description:
      "Pendaftaran merek, hak cipta, paten, dan perlindungan kekayaan intelektual.",
  },
  {
    icon: Gavel,
    title: "Hukum Pajak",
    description:
      "Konsultasi perpajakan, sengketa pajak, perencanaan pajak badan usaha.",
  },
];

export const whyChooseUs = [
  {
    number: "01",
    title: "Pengacara Berpengalaman",
    description:
      "Tim kami terdiri dari para ahli hukum dengan pengalaman lebih dari 35 tahun di berbagai bidang praktik.",
  },
  {
    number: "02",
    title: "Komunikasi Transparan",
    description:
      "Kami percaya pada komunikasi yang terbuka dan jujur dengan setiap klien di setiap tahap proses hukum.",
  },
  {
    number: "03",
    title: "Solusi Strategis",
    description:
      "Setiap kasus didekati dengan strategi yang disesuaikan untuk mencapai hasil terbaik bagi klien.",
  },
  {
    number: "04",
    title: "Layanan Berorientasi Klien",
    description:
      "Kepentingan dan kebutuhan klien adalah prioritas utama kami dalam setiap layanan hukum.",
  },
];

export const attorneys = [
  {
    name: "Dr. Alexander Wirawan, S.H., M.H.",
    position: "Mitra Pengelola",
    expertise: "Hukum Perusahaan & Litigasi",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80",
  },
  {
    name: "Sarah Lim, S.H., LL.M.",
    position: "Mitra Senior",
    expertise: "Hukum Pidana & Keluarga",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
  },
  {
    name: "Michael Hartono, S.H., M.Kn.",
    position: "Mitra",
    expertise: "Hukum Properti & Notaris",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
  {
    name: "Dr. Isabella Kusuma, S.H., M.H.",
    position: "Asosiasi Senior",
    expertise: "Kekayaan Intelektual & Pajak",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80",
  },
];

export const testimonials = [
  {
    text: "Kantor hukum ini memberikan pelayanan yang luar biasa. Mereka menangani kasus perusahaan saya dengan profesionalisme tinggi dan hasil yang melebihi ekspektasi.",
    name: "Budi Santoso",
    title: "CEO, PT Maju Bersama",
    rating: 5,
  },
  {
    text: "Saya sangat merekomendasikan firma hukum ini. Komunikasi yang jelas, strategi yang tepat, dan dedikasi penuh terhadap klien. Pengalaman yang benar-benar premium.",
    name: "Ratna Dewi",
    title: "Direktur Utama, CV Karya Mandiri",
    rating: 5,
  },
  {
    text: "Tim pengacara yang sangat kompeten dan responsif. Mereka berhasil menyelesaikan sengketa properti saya dengan hasil yang sangat memuaskan.",
    name: "Hendra Wijaya",
    title: "Pengusaha",
    rating: 5,
  },
];

export const faqs = [
  {
    question: "Bagaimana cara memulai konsultasi hukum?",
    answer:
      "Anda dapat menghubungi kami melalui telepon, email, atau WhatsApp untuk menjadwalkan konsultasi awal. Tim kami akan merespons dalam waktu 1x24 jam untuk mengatur pertemuan dengan pengacara yang sesuai dengan kebutuhan Anda.",
  },
  {
    question: "Berapa biaya konsultasi hukum di firma Anda?",
    answer:
      "Kami menawarkan konsultasi awal selama 30 menit secara gratis untuk mengevaluasi kasus Anda. Untuk penanganan kasus selanjutnya, biaya akan disesuaikan dengan kompleksitas dan lingkup pekerjaan hukum yang diperlukan.",
  },
  {
    question: "Bagaimana proses penanganan kasus di firma Anda?",
    answer:
      "Proses dimulai dengan konsultasi awal, diikuti dengan analisis kasus secara mendalam, penyusunan strategi hukum, dan pelaksanaan tindakan hukum yang diperlukan. Kami memberikan laporan perkembangan secara berkala kepada klien.",
  },
  {
    question: "Apakah firma Anda menangani kasus di seluruh Indonesia?",
    answer:
      "Ya, kami memiliki jaringan mitra hukum di berbagai kota besar di Indonesia sehingga dapat menangani kasus di seluruh wilayah hukum Indonesia.",
  },
  {
    question: "Berapa lama waktu yang dibutuhkan untuk menyelesaikan kasus?",
    answer:
      "Waktu penyelesaian kasus bervariasi tergantung pada kompleksitas dan jenis kasus. Tim kami akan memberikan estimasi waktu yang realistis setelah melakukan analisis awal terhadap kasus Anda.",
  },
];

export const stats = [
  { value: 35, suffix: "+", label: "Tahun Pengalaman" },
  { value: 500, suffix: "+", label: "Kasus Dimenangkan" },
  { value: 98, suffix: "%", label: "Kepuasan Klien" },
  { value: 2300, suffix: "+", label: "Konsultasi Hukum" },
];

export const highlights = [
  { value: 3500, suffix: "+", label: "Kasus Berhasil" },
  { value: 150, suffix: "+", label: "Industri Dilayani" },
  { value: 45, suffix: "", label: "Penghargaan" },
  { value: 35, suffix: "+", label: "Tahun Pengalaman" },
];
