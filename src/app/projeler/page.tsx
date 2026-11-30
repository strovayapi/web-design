import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projeler",
  description:
    "Strova İnşaat'ın Bağcılar Güneşli Bağlar Mahallesi'ndeki kentsel dönüşüm projesi ve İstanbul'daki konut projeleri.",
  alternates: {
    canonical: "/projeler",
  },
};

const projects = [
  {
    id: 1,
    title: "Güneşli Bağlar Mahallesi Projesi",
    category: "Kentsel Dönüşüm",
    status: "Başlıyor / Yakında",
    location: "48. Sokak No:48",
    href: "/projeler/gunesli-baglar",
    description:
      "Strova İnşaat güvencesiyle hayata geçirilecek projemize ait tüm detaylar çok yakında burada paylaşılacaktır.",
    tags: ["Kentsel Dönüşüm", "Modern Yapı", "Güvenilir Çözümler"],
  },
];

export default function ProjelerPage() {
  return (
    <div className="pt-[59px]">
      {/* Hero */}
      <section className="py-[80px] md:py-[120px] bg-black border-b border-[#292d30]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="inline-flex items-center gap-2 border border-[#292d30] rounded-[10px] px-3 py-1.5 mb-8">
            <span className="text-[#a1a4a5] text-[13px] tracking-[0.05em]">PROJELERİMİZ</span>
          </div>
          <h1
            className="text-[36px] md:text-[56px] font-[400] leading-[1.1] tracking-[-0.05em] text-white mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Mevcut
            <br />
            <span className="text-[#a1a4a5]">Projelerimiz</span>
          </h1>
          <p className="text-[#a1a4a5] text-[18px] leading-[1.6] max-w-[550px] font-light">
            Strova İnşaat olarak, modern mimariyi güvenilir yapı anlayışıyla buluşturuyor; yaşam kalitesini artıran yatırım değeri yüksek projeler geliştiriyoruz.
          </p>
        </div>
      </section>

      {/* Projects grid */}
      <section className="py-[64px] bg-black">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-[#0b0e14] border border-[#292d30] rounded-[16px] overflow-hidden hover:border-[#464a4d] transition-colors duration-150"
              >
                {/* Image placeholder */}
                <div className="h-[200px] bg-[#1b1b1b] border-b border-[#292d30] flex items-center justify-center">
                  <span className="text-[#464a4d] text-[13px]">Görsel Çalışma Hazırlanıyor</span>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="border border-[#292d30] rounded-[6px] px-2 py-0.5 text-[11px] text-[#a1a4a5]">
                      {project.category}
                    </span>
                    <span className="text-[#3b9eff] text-[12px] font-medium">{project.status}</span>
                  </div>
                  <h2 className="text-white font-medium text-[20px] leading-[1.35] mb-2 group-hover:text-[#f0f0f0]">
                    {project.title}
                  </h2>
                  <p className="text-[#a1a4a5] text-[14px] leading-[1.6] mb-4">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6c6c6c] text-[13px]">📍 {project.location}</span>
                    <Link
                      href={project.href}
                      className="text-[#a1a4a5] text-[13px] group-hover:text-[#f0f0f0] hover:text-white transition-colors"
                    >
                      Detaylar →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-[80px] bg-black border-t border-[#292d30]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-[28px] md:text-[36px] leading-[1.25] font-[400] text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>
            Projelerimiz Hakkında Bilgi Alın
          </h2>
          <p className="text-[#a1a4a5] text-[16px] mb-8">Geliştirdiğimiz kentsel dönüşüm süreçleri hakkında detaylı bilgi almak için bizimle iletişime geçebilirsiniz.</p>
          <Link
            href="/iletisim"
            className="inline-flex items-center gap-2 border border-[#3b9eff] rounded-[6px] px-8 py-3 text-[15px] font-medium text-white hover:bg-[#3b9eff]/10 transition-colors"
          >
            Bize Ulaşın
          </Link>
        </div>
      </section>
    </div>
  );
}
