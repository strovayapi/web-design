"use client";

import { useState } from "react";

export default function IletisimPage() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (event: any) => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    
    const response = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { "Accept": "application/json" },
    });

    if (response.ok) {
      setStatus("SUCCESS");
      form.reset();
    } else {
      setStatus("ERROR");
    }
  };

  return (
    <div className="pt-[59px]">
      <section className="py-[80px] md:py-[120px] bg-black border-b border-[#292d30]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="inline-flex items-center gap-2 border border-[#292d30] rounded-[10px] px-3 py-1.5 mb-8">
            <span className="text-[#a1a4a5] text-[13px] tracking-[0.05em]">İLETİŞİM</span>
          </div>
          <h1
            className="text-[36px] md:text-[56px] font-[400] leading-[1.1] tracking-[-0.05em] text-white mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Hayallerinizi<br />
            <span className="text-[#a1a4a5]">konuşalım</span>
          </h1>
          <p className="text-[#a1a4a5] text-[18px] leading-[1.6] max-w-[500px] font-light">
            Projeniz hakkında bilgi almak, teklif istemek veya sadece merhaba demek için bize ulaşın.
          </p>
        </div>
      </section>

      <section className="py-[80px] bg-black">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Form Kısmı */}
            <div>
              <h2 className="text-white font-semibold text-[20px] mb-8">Mesaj Gönderin</h2>
              <form 
                action="https://formspree.io/f/xjgqaayv" 
                method="POST"
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" name="ad" required placeholder="Adınız" className="w-full bg-[#0b0e14] border border-[#292d30] rounded-[6px] px-4 py-2.5 text-[14px] text-[#f0f0f0] focus:outline-none" />
                  <input type="text" name="soyad" required placeholder="Soyadınız" className="w-full bg-[#0b0e14] border border-[#292d30] rounded-[6px] px-4 py-2.5 text-[14px] text-[#f0f0f0] focus:outline-none" />
                </div>
                <input type="email" name="email" required placeholder="E-posta" className="w-full bg-[#0b0e14] border border-[#292d30] rounded-[6px] px-4 py-2.5 text-[14px] text-[#f0f0f0] focus:outline-none" />
                <input type="tel" name="telefon" placeholder="Telefon" className="w-full bg-[#0b0e14] border border-[#292d30] rounded-[6px] px-4 py-2.5 text-[14px] text-[#f0f0f0] focus:outline-none" />
                <select name="hizmet" className="w-full bg-[#0b0e14] border border-[#292d30] rounded-[6px] px-4 py-2.5 text-[14px] text-[#f0f0f0] focus:outline-none">
                  <option value="Secilmedi">Hizmet Türü Seçiniz</option>
                  <option value="Kentsel Donusum - Kat Karsiligi">Kentsel Dönüşüm – Kat Karşılığı</option>
                  <option value="Kentsel Donusum - Ucret Karsiligi">Kentsel Dönüşüm – Ücret Karşılığı</option>
                  <option value="Mevcut Yapilarda Insaat Isleri">Mevcut Yapılarda İnşaat İşleri (İç ve Dış Cephe)</option>
                  <option value="Diger">Diğer</option>
                </select>
                <textarea name="mesaj" required rows={4} placeholder="Mesajınız..." className="w-full bg-[#0b0e14] border border-[#292d30] rounded-[6px] px-4 py-2.5 text-[14px] text-[#f0f0f0] focus:outline-none resize-none"></textarea>
                
                <button type="submit" className="border border-[#3b9eff] rounded-[6px] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#3b9eff]/10 transition-colors">
                  {status === "SUCCESS" ? "Mesajınız İletildi!" : "Mesaj Gönder →"}
                </button>
                {status === "ERROR" && <p className="text-red-500 text-[12px]">Bir hata oluştu, tekrar deneyin.</p>}
              </form>
            </div>

            {/* İletişim ve Sosyal Medya Kısmı */}
            <div>
              <h2 className="text-white font-semibold text-[20px] mb-8">İletişim Bilgileri</h2>
              <div className="flex flex-col gap-4 mb-12">
                <div className="border border-[#292d30] rounded-[12px] p-5 bg-[#0b0e14]">
                  <div className="text-[#6c6c6c] text-[12px] uppercase tracking-wider">Telefon</div>
                  <a href="tel:+905346300059" className="text-[#f0f0f0] hover:text-[#3b9eff]">+90 (534) 630 00 59</a>
                </div>
                <div className="border border-[#292d30] rounded-[12px] p-5 bg-[#0b0e14]">
                  <div className="text-[#6c6c6c] text-[12px] uppercase tracking-wider">E-posta</div>
                  <a href="mailto:info@strovainsaat.com" className="text-[#f0f0f0] hover:text-[#3b9eff]">info@strovainsaat.com</a>
                </div>
              </div>

              {/* Sosyal Medya */}
              <h2 className="text-white font-semibold text-[20px] mb-8">Bizi Takip Edin</h2>
              <div className="flex gap-4">
                {/* Instagram */}
                <a href="https://instagram.com/strovainsaat" target="_blank" rel="noopener noreferrer" className="p-4 bg-[#0b0e14] border border-[#292d30] rounded-[12px] hover:border-[#3b9eff] transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                {/* Facebook */}
                <a href="https://facebook.com/strovainsaat" target="_blank" rel="noopener noreferrer" className="p-4 bg-[#0b0e14] border border-[#292d30] rounded-[12px] hover:border-[#3b9eff] transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                {/* LinkedIn */}
                <a href="https://www.linkedin.com/company/135265238" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-4 bg-[#0b0e14] border border-[#292d30] rounded-[12px] hover:border-[#3b9eff] transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
                {/* TikTok */}
                <a href="https://tiktok.com/@strovainsaat" target="_blank" rel="noopener noreferrer" className="p-4 bg-[#0b0e14] border border-[#292d30] rounded-[12px] hover:border-[#3b9eff] transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
                </a>
                {/* X (Twitter) */}
                <a href="https://x.com/strovainsaat" target="_blank" rel="noopener noreferrer" className="p-4 bg-[#0b0e14] border border-[#292d30] rounded-[12px] hover:border-[#3b9eff] transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-white" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"></path></svg>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
