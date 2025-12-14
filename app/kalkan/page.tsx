import { Navbar } from "@/components/navbar"
import { Phone, MapPin, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Kalkan Mermer Granit - Kıvılcım Mermer | Mutfak, Banyo, Merdiven",
  description:
    "Kalkan'da mermer ve granit işleri. Mutfak tezgahı, banyo, merdiven kaplaması ve tüm doğal taş uygulamaları. Hızlı teslimat.",
  keywords: "Kalkan mermer, Kalkan granit, Kalkan mutfak tezgahı, Kalkan mermer ustası",
}

export default function KalkanPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="bg-gradient-to-br from-accent/10 via-background to-accent/5 py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full mb-6">
            <MapPin className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold text-accent">HİZMET BÖLGESİ</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Kalkan Mermer & Granit</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
            Kalkan ve çevresinde profesyonel mermer-granit hizmeti. Mutfak, banyo, merdiven ve tüm doğal taş
            uygulamaları için güvenilir çözüm ortağınız.
          </p>
          <a href="tel:+905379727648">
            <button className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-colors shadow-lg">
              <Phone className="w-5 h-5" />
              Hemen Arayın: +90 537 972 76 48
            </button>
          </a>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <h2 className="text-4xl font-serif font-bold mb-12 text-center">Kalkan'da Sunduğumuz Hizmetler</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Mutfak Tezgahları",
              description: "Özel ölçü mermer ve granit mutfak tezgahları. Kalkan'daki villanız için lüks çözümler.",
            },
            {
              title: "Banyo Uygulamaları",
              description: "Mermer lavabo, duvar kaplaması ve banyo tezgahı uygulamaları.",
            },
            {
              title: "Merdiven Kaplaması",
              description: "İç ve dış mekan merdiven kaplamaları. Kayma önleyici ve dayanıklı.",
            },
            {
              title: "Zemin Döşeme",
              description: "Salon, balkon ve teras zemin kaplamaları. Geniş alan uygulamaları.",
            },
            {
              title: "Duvar Kaplaması",
              description: "İç ve dış cephe duvar kaplamaları. Estetik ve koruyucu çözümler.",
            },
            {
              title: "Özel Projeler",
              description: "Villa ve otel projeleri için özel tasarım ve uygulama hizmetleri.",
            },
          ].map((service, idx) => (
            <div key={idx} className="bg-background rounded-xl p-6 border border-border hover:shadow-lg transition-all">
              <CheckCircle2 className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-muted py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-serif font-bold mb-12 text-center">Neden Bizi Tercih Etmelisiniz?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Kalkan'a Hızlı Teslimat</h3>
                  <p className="text-muted-foreground">Seydikemer merkezimizden Kalkan'a hızlı ve güvenli teslimat.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">30 Yıllık Tecrübe</h3>
                  <p className="text-muted-foreground">Bölgede 30 yıldır hizmet veren güvenilir firma.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Ücretsiz Keşif</h3>
                  <p className="text-muted-foreground">Kalkan'da ücretsiz ölçüm ve keşif hizmeti.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Garanti</h3>
                  <p className="text-muted-foreground">Tüm işlerimizde garanti ve sonrası destek.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-accent via-accent/90 to-accent text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Kalkan'da Projeleriniz İçin</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Villa, otel veya ev projeleriniz için ücretsiz keşif ve detaylı fiyat teklifi. Hemen arayın!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+905379727648">
              <button className="inline-flex items-center gap-2 bg-white text-accent px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-colors">
                <Phone className="w-5 h-5" />
                +90 537 972 76 48
              </button>
            </a>
            <Link href="/#projeler">
              <button className="inline-flex items-center gap-2 bg-white/10 text-white border-2 border-white/30 px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-colors">
                Projelerimizi İnceleyin
              </button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
